# Fragua — Forjador de prompts con IA

Convierte una idea escrita con tus propias palabras en un prompt afilado, listo para usar
en ChatGPT, Claude, Gemini o generadores de imagen como Midjourney o DALL·E.

Aplicación funcionalmente equivalente a un generador de prompts por IA, con marca, diseño
de "fragua/herrero" y contenido propios, construida con Next.js 14 (App Router) y Tailwind CSS.

## Qué hace la app (paso a paso)

1. La persona pega su propia clave de API de Groq en la barra superior (se guarda solo en su navegador).
2. Escribe una idea en bruto en el campo "Mineral en bruto" (ej. *"quiero un correo para reclamar una factura sin sonar agresivo"*).
3. Elige tres opciones: la plataforma de destino (ChatGPT, Claude, Gemini, Midjourney/DALL·E, otro), el tono deseado y el tipo de salida esperada (texto, código, imagen, investigación, copy de marketing).
4. Pulsa **"Forjar prompt"**.
5. La app llama a la API de Groq y recibe una respuesta en JSON estructurado con:
   - **Prompt principal**: el prompt final, listo para copiar y pegar.
   - **Variante alternativa**: una segunda versión con otro enfoque o más breve.
   - **Mejoras aplicadas**: lista de lo que se añadió o clarificó respecto a la idea original.
   - **Preguntas para seguir puliendo**: 2-3 preguntas para refinar aún más el resultado.
6. Puede copiar cualquiera de los dos prompts, exportar el resultado completo como `.txt`, y consultar sus últimas 20 "piezas forjadas" guardadas en el historial (también local, en su navegador).

## Entradas del usuario

- Idea en texto libre (obligatoria).
- Plataforma de destino (selector).
- Tono (selector).
- Formato de salida esperado (selector).
- Clave de API de Groq (se guarda en `localStorage`, nunca en el servidor).

## Salida de la IA

La IA (vía API de Groq, modelo `llama-3.3-70b-versatile`) responde siempre en **JSON estructurado**
con este esquema:

```json
{
  "prompt_principal": "string",
  "prompt_alternativo": "string",
  "mejoras": ["string", "string", "string"],
  "preguntas_seguimiento": ["string", "string"]
}
```

## Cómo obtener una clave de API de Groq

1. Entra en [console.groq.com](https://console.groq.com) y crea una cuenta gratuita (o inicia sesión).
2. En el menú lateral, ve a **API Keys**.
3. Pulsa **Create API Key**, ponle un nombre y cópiala (empieza por `gsk_...`).
4. Guárdala en un lugar seguro: Groq solo la muestra una vez.

En esta app, esa clave se pega directamente en la barra superior de la interfaz web.
Se guarda únicamente en el navegador de cada persona (en `localStorage`) y se envía en cada
petición para hablar con Groq; el servidor de la app no la almacena ni la registra en ningún
sitio, lo que la hace apta para compartir públicamente sin exponer una clave propia.

## Cómo ejecutar el proyecto en local

Requisitos: Node.js 18.18 o superior.

```bash
npm install
npm run dev
```

Abre [http://localhost:3000](http://localhost:3000), pega tu clave de Groq en la barra superior
y empieza a forjar prompts.

## Cómo desplegar en Vercel

1. Sube este proyecto a un repositorio de GitHub (o similar).
2. Entra en [vercel.com](https://vercel.com), inicia sesión y pulsa **Add New → Project**.
3. Importa el repositorio. Vercel detecta automáticamente que es un proyecto Next.js: no hace
   falta configurar nada más (no se necesita ninguna variable de entorno, porque cada persona
   usa su propia clave de Groq desde el navegador).
4. Pulsa **Deploy**. En un par de minutos tendrás una URL pública para compartir.

## Estructura del proyecto

```
app/
  api/forge/route.ts     → Ruta API que reenvía la petición a Groq (sin guardar la clave)
  components/            → ApiKeyBar, ForgeForm, ResultPanel, HistoryPanel, AnvilMark (logo)
  lib/types.ts           → Tipos y listas de opciones (plataformas, tonos, formatos)
  layout.tsx / page.tsx  → Layout raíz y página principal
  globals.css            → Estilos globales y animaciones
tailwind.config.ts       → Paleta y tipografías de la marca "Fragua"
```

## Notas de seguridad

- La clave de Groq nunca se persiste en ningún servidor ni base de datos: vive solo en el
  `localStorage` del navegador de cada usuario.
- La ruta `/api/forge` actúa como intermediaria para evitar problemas de CORS y para poder
  aplicar validaciones (longitud de la idea, manejo de errores), pero no registra ni guarda
  la clave recibida.
- Si compartes la URL pública de esta app, cada persona que la use deberá pegar su propia
  clave de Groq; nadie usará tu cuota ni tu clave.
