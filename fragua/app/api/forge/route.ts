import { NextRequest, NextResponse } from "next/server";

export const runtime = "nodejs";

const GROQ_URL = "https://api.groq.com/openai/v1/chat/completions";
const MODEL = "llama-3.3-70b-versatile";

type ForgeBody = {
  idea?: string;
  plataforma?: string;
  tono?: string;
  formato?: string;
};

const SYSTEM_PROMPT = `Eres "El Herrero", un asistente experto en ingeniería de prompts.
Tu trabajo es tomar una idea en bruto escrita por un usuario y "forjarla" en uno o más
prompts de alta calidad, listos para usar con un modelo de IA concreto.

Reglas:
- Responde EXCLUSIVAMENTE con un objeto JSON válido, sin texto antes ni después, sin markdown, sin backticks.
- No inventes datos personales ni contenido dañino, ilegal o inseguro.
- Adapta el prompt principal a la plataforma indicada (por ejemplo, si es un generador de imágenes,
  usa lenguaje visual y descriptivo; si es un modelo de texto/código, usa estructura clara con rol,
  contexto, tarea y formato de salida esperado).
- El prompt principal debe ser específico, accionable y estar redactado en el mismo idioma que la idea original.

El JSON de salida debe tener EXACTAMENTE esta forma:
{
  "prompt_principal": "string: el prompt forjado, lista para copiar y pegar",
  "prompt_alternativo": "string: una variante más breve o con un enfoque distinto",
  "mejoras": ["string", "string", "string"],
  "preguntas_seguimiento": ["string", "string"]
}

"mejoras" es una lista de 3 a 5 frases cortas explicando qué se añadió o clarificó respecto a la idea original
(por ejemplo: rol asignado, contexto añadido, formato de salida especificado, restricciones de longitud, tono ajustado).
"preguntas_seguimiento" son 2 o 3 preguntas que el usuario podría responder para refinar aún más el prompt.`;

export async function POST(req: NextRequest) {
  const apiKey = req.headers.get("x-groq-api-key");

  if (!apiKey) {
    return NextResponse.json(
      { error: "Falta la clave de API de Groq. Pégala en la barra superior antes de forjar." },
      { status: 401 }
    );
  }

  let body: ForgeBody;
  try {
    body = await req.json();
  } catch {
    return NextResponse.json({ error: "Cuerpo de la solicitud inválido." }, { status: 400 });
  }

  const idea = (body.idea || "").trim();
  if (!idea) {
    return NextResponse.json(
      { error: "Cuéntale al herrero qué idea quieres forjar antes de continuar." },
      { status: 400 }
    );
  }
  if (idea.length > 4000) {
    return NextResponse.json(
      { error: "La idea es demasiado larga. Intenta resumirla en menos de 4000 caracteres." },
      { status: 400 }
    );
  }

  const plataforma = body.plataforma || "ChatGPT";
  const tono = body.tono || "Profesional";
  const formato = body.formato || "Texto";

  const userMessage = `Idea en bruto del usuario:
"""
${idea}
"""

Plataforma de destino: ${plataforma}
Tono deseado: ${tono}
Tipo de salida esperada: ${formato}

Forja el prompt siguiendo exactamente el esquema JSON indicado en las instrucciones del sistema.`;

  try {
    const groqRes = await fetch(GROQ_URL, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        Authorization: `Bearer ${apiKey}`,
      },
      body: JSON.stringify({
        model: MODEL,
        temperature: 0.6,
        max_tokens: 1500,
        response_format: { type: "json_object" },
        messages: [
          { role: "system", content: SYSTEM_PROMPT },
          { role: "user", content: userMessage },
        ],
      }),
    });

    if (!groqRes.ok) {
      const errText = await groqRes.text();
      let mensaje = "El herrero no pudo contactar con Groq. Revisa tu clave de API.";
      if (groqRes.status === 401) {
        mensaje = "Tu clave de API de Groq parece inválida o ha caducado.";
      } else if (groqRes.status === 429) {
        mensaje = "Se alcanzó el límite de peticiones de Groq. Espera un momento e inténtalo de nuevo.";
      }
      console.error("Groq error:", groqRes.status, errText);
      return NextResponse.json({ error: mensaje }, { status: groqRes.status });
    }

    const data = await groqRes.json();
    const raw = data?.choices?.[0]?.message?.content;

    if (!raw) {
      return NextResponse.json(
        { error: "Groq no devolvió contenido. Inténtalo de nuevo." },
        { status: 502 }
      );
    }

    let parsed;
    try {
      parsed = JSON.parse(raw);
    } catch {
      return NextResponse.json(
        { error: "El herrero devolvió una pieza mal forjada (JSON inválido). Inténtalo de nuevo." },
        { status: 502 }
      );
    }

    return NextResponse.json({ result: parsed });
  } catch (err) {
    console.error(err);
    return NextResponse.json(
      { error: "Error de red al hablar con Groq. Comprueba tu conexión e inténtalo de nuevo." },
      { status: 500 }
    );
  }
}
