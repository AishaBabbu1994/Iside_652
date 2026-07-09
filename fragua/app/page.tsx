"use client";

import { useEffect, useState } from "react";
import { AnvilMark } from "@/app/components/AnvilMark";
import { ApiKeyBar } from "@/app/components/ApiKeyBar";
import { ForgeForm } from "@/app/components/ForgeForm";
import { ResultPanel } from "@/app/components/ResultPanel";
import { HistoryPanel } from "@/app/components/HistoryPanel";
import { ForgeResult, HistoryItem } from "@/app/lib/types";

const LS_KEY_API = "fragua:groq-api-key";
const LS_KEY_HISTORY = "fragua:historial";

export default function Home() {
  const [apiKey, setApiKey] = useState("");
  const [idea, setIdea] = useState("");
  const [plataforma, setPlataforma] = useState("ChatGPT");
  const [tono, setTono] = useState("Profesional");
  const [formato, setFormato] = useState("Texto o explicación");

  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [result, setResult] = useState<ForgeResult | null>(null);
  const [history, setHistory] = useState<HistoryItem[]>([]);

  useEffect(() => {
    setApiKey(localStorage.getItem(LS_KEY_API) || "");
    const raw = localStorage.getItem(LS_KEY_HISTORY);
    if (raw) {
      try {
        setHistory(JSON.parse(raw));
      } catch {
        // historial corrupto: se ignora
      }
    }
  }, []);

  function handleApiKeyChange(key: string) {
    setApiKey(key);
    localStorage.setItem(LS_KEY_API, key);
  }

  function saveToHistory(item: HistoryItem) {
    const next = [item, ...history].slice(0, 20);
    setHistory(next);
    localStorage.setItem(LS_KEY_HISTORY, JSON.stringify(next));
  }

  function clearHistory() {
    setHistory([]);
    localStorage.removeItem(LS_KEY_HISTORY);
  }

  function loadFromHistory(item: HistoryItem) {
    setIdea(item.idea);
    setPlataforma(item.plataforma);
    setTono(item.tono);
    setFormato(item.formato);
    setResult(item.resultado);
    setError(null);
  }

  async function handleSubmit() {
    if (!apiKey) {
      setError("Pega tu clave de API de Groq en la barra superior antes de forjar.");
      return;
    }
    if (!idea.trim()) {
      setError("Cuéntale al herrero qué idea quieres forjar.");
      return;
    }

    setLoading(true);
    setError(null);
    setResult(null);

    try {
      const res = await fetch("/api/forge", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          "x-groq-api-key": apiKey,
        },
        body: JSON.stringify({ idea, plataforma, tono, formato }),
      });
      const data = await res.json();

      if (!res.ok) {
        setError(data.error || "Algo se torció en la fragua. Inténtalo de nuevo.");
        return;
      }

      setResult(data.result);
      saveToHistory({
        id: crypto.randomUUID(),
        fecha: new Date().toLocaleString("es-ES", { dateStyle: "short", timeStyle: "short" }),
        idea,
        plataforma,
        tono,
        formato,
        resultado: data.result,
      });
    } catch {
      setError("No se pudo conectar con el servidor. Comprueba tu conexión e inténtalo de nuevo.");
    } finally {
      setLoading(false);
    }
  }

  function exportTxt() {
    if (!result) return;
    const contenido = `FRAGUA — PIEZA FORJADA
Fecha: ${new Date().toLocaleString("es-ES")}
Plataforma: ${plataforma} · Tono: ${tono} · Formato: ${formato}

--- IDEA ORIGINAL ---
${idea}

--- PROMPT PRINCIPAL ---
${result.prompt_principal}

--- VARIANTE ALTERNATIVA ---
${result.prompt_alternativo}

--- MEJORAS APLICADAS ---
${result.mejoras.map((m) => `- ${m}`).join("\n")}

--- PREGUNTAS PARA SEGUIR PULIENDO ---
${result.preguntas_seguimiento.map((q) => `- ${q}`).join("\n")}
`;
    const blob = new Blob([contenido], { type: "text/plain;charset=utf-8" });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = "prompt-forjado.txt";
    a.click();
    URL.revokeObjectURL(url);
  }

  return (
    <main className="min-h-screen flex flex-col">
      <ApiKeyBar apiKey={apiKey} onChange={handleApiKeyChange} />

      <header className="border-b border-forja-700/60">
        <div className="mx-auto max-w-6xl px-4 py-8 sm:py-10 flex items-center gap-4">
          <AnvilMark className="w-11 h-11 shrink-0" />
          <div>
            <h1 className="font-display font-black text-2xl sm:text-3xl tracking-tight text-forja-ivory">
              Fragua
            </h1>
            <p className="text-sm text-forja-muted mt-0.5">
              Trae una idea en bruto. Sal con un prompt afilado, listo para ChatGPT, Claude, Gemini o tu
              generador de imágenes favorito.
            </p>
          </div>
        </div>
      </header>

      <section className="flex-1 mx-auto max-w-6xl w-full px-4 py-8 sm:py-10">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          <ForgeForm
            idea={idea}
            setIdea={setIdea}
            plataforma={plataforma}
            setPlataforma={setPlataforma}
            tono={tono}
            setTono={setTono}
            formato={formato}
            setFormato={setFormato}
            onSubmit={handleSubmit}
            loading={loading}
          />
          <div className="flex flex-col gap-3">
            <ResultPanel result={result} loading={loading} error={error} />
            {result && !loading && (
              <button
                onClick={exportTxt}
                className="self-start text-xs px-3 py-2 rounded-lg border border-forja-700 text-forja-muted hover:text-forja-ivory hover:border-forja-600 transition-colors"
              >
                Exportar como .txt
              </button>
            )}
          </div>
        </div>

        <HistoryPanel items={history} onSelect={loadFromHistory} onClear={clearHistory} />
      </section>

      <footer className="border-t border-forja-700/60 py-6">
        <div className="mx-auto max-w-6xl px-4 text-[11px] text-forja-muted/70">
          Fragua funciona con tu propia clave de Groq. No creamos ni almacenamos cuentas: todo vive en tu
          navegador.
        </div>
      </footer>
    </main>
  );
}
