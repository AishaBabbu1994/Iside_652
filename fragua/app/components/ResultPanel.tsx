"use client";

import { useState } from "react";
import { ForgeResult } from "@/app/lib/types";
import { AnvilMark } from "./AnvilMark";

export function ResultPanel({
  result,
  loading,
  error,
}: {
  result: ForgeResult | null;
  loading: boolean;
  error: string | null;
}) {
  return (
    <div className="bg-forja-800/60 border border-forja-700 rounded-2xl p-5 sm:p-6 flex flex-col gap-5 min-h-[320px]">
      <p className="text-xs uppercase tracking-[0.18em] text-laton">Pieza forjada</p>

      {loading && <LoadingState />}

      {!loading && error && (
        <div className="flex-1 flex items-center">
          <div className="text-sm text-ascua-glow bg-ascua/10 border border-ascua/30 rounded-xl px-4 py-3">
            {error}
          </div>
        </div>
      )}

      {!loading && !error && !result && <EmptyState />}

      {!loading && !error && result && (
        <div className="flex flex-col gap-5">
          <PromptBlock title="Prompt principal" text={result.prompt_principal} highlight />
          <PromptBlock title="Variante alternativa" text={result.prompt_alternativo} />

          {result.mejoras?.length > 0 && (
            <div>
              <p className="text-sm font-medium text-forja-ivory mb-2">Qué se afiló respecto a tu idea</p>
              <ul className="space-y-1.5">
                {result.mejoras.map((m, i) => (
                  <li key={i} className="text-sm text-forja-muted flex gap-2">
                    <span className="text-ascua-glow mt-0.5">▸</span>
                    <span>{m}</span>
                  </li>
                ))}
              </ul>
            </div>
          )}

          {result.preguntas_seguimiento?.length > 0 && (
            <div>
              <p className="text-sm font-medium text-forja-ivory mb-2">Para seguir puliendo la pieza</p>
              <ul className="space-y-1.5">
                {result.preguntas_seguimiento.map((q, i) => (
                  <li key={i} className="text-sm text-forja-muted flex gap-2">
                    <span className="text-laton mt-0.5">?</span>
                    <span>{q}</span>
                  </li>
                ))}
              </ul>
            </div>
          )}
        </div>
      )}
    </div>
  );
}

function PromptBlock({ title, text, highlight }: { title: string; text: string; highlight?: boolean }) {
  const [copied, setCopied] = useState(false);

  async function copy() {
    try {
      await navigator.clipboard.writeText(text);
      setCopied(true);
      setTimeout(() => setCopied(false), 1500);
    } catch {
      // silencioso: el navegador puede bloquear el portapapeles sin gesto directo
    }
  }

  return (
    <div
      className={`rounded-xl border p-4 ${
        highlight ? "border-ascua/40 bg-ascua/5" : "border-forja-700 bg-forja-900/60"
      }`}
    >
      <div className="flex items-center justify-between mb-2">
        <span className="text-sm font-medium text-forja-ivory">{title}</span>
        <button
          onClick={copy}
          className="text-[11px] px-2.5 py-1 rounded-md bg-forja-700/70 hover:bg-forja-700 text-forja-ivory transition-colors"
        >
          {copied ? "Copiado ✓" : "Copiar"}
        </button>
      </div>
      <p className="font-mono text-[13px] leading-relaxed text-forja-ivory/90 whitespace-pre-wrap">{text}</p>
    </div>
  );
}

function LoadingState() {
  return (
    <div className="flex-1 flex flex-col items-center justify-center gap-4 py-10">
      <AnvilMark className="w-16 h-16" striking />
      <div className="w-full max-w-[220px] h-1.5 rounded-full overflow-hidden bg-forja-700">
        <div className="temple-bar h-full w-full" />
      </div>
      <p className="text-sm text-forja-muted">Templando el prompt en la fragua…</p>
    </div>
  );
}

function EmptyState() {
  return (
    <div className="flex-1 flex flex-col items-center justify-center text-center gap-3 py-10">
      <AnvilMark className="w-14 h-14 opacity-50" />
      <p className="text-sm text-forja-muted max-w-xs">
        Escribe tu idea a la izquierda y pulsa «Forjar prompt». Aquí aparecerá la pieza terminada.
      </p>
    </div>
  );
}
