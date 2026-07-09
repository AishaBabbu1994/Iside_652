"use client";

import { useState } from "react";

export function ApiKeyBar({
  apiKey,
  onChange,
}: {
  apiKey: string;
  onChange: (key: string) => void;
}) {
  const [visible, setVisible] = useState(false);
  const [draft, setDraft] = useState(apiKey);
  const [saved, setSaved] = useState(false);

  function save() {
    onChange(draft.trim());
    setSaved(true);
    setTimeout(() => setSaved(false), 1600);
  }

  return (
    <div className="border-b border-forja-700/60 bg-forja-950/60">
      <div className="mx-auto max-w-6xl px-4 py-2.5 flex flex-wrap items-center gap-2 text-sm">
        <span className="text-forja-muted whitespace-nowrap">Clave de Groq</span>
        <input
          type={visible ? "text" : "password"}
          value={draft}
          onChange={(e) => setDraft(e.target.value)}
          placeholder="gsk_..."
          className="flex-1 min-w-[180px] bg-forja-800 border border-forja-700 rounded-md px-3 py-1.5 font-mono text-xs text-forja-ivory placeholder:text-forja-600 focus-ring"
          autoComplete="off"
          spellCheck={false}
        />
        <button
          type="button"
          onClick={() => setVisible((v) => !v)}
          className="text-forja-muted hover:text-forja-ivory text-xs px-2 py-1.5 rounded-md transition-colors"
        >
          {visible ? "Ocultar" : "Mostrar"}
        </button>
        <button
          type="button"
          onClick={save}
          className="text-xs px-3 py-1.5 rounded-md bg-laton/20 text-laton border border-laton/40 hover:bg-laton/30 transition-colors whitespace-nowrap"
        >
          {saved ? "Guardada ✓" : "Guardar en este navegador"}
        </button>
        <span className="text-[11px] text-forja-muted/70 basis-full sm:basis-auto">
          Tu clave se guarda solo en tu navegador (localStorage). Se envía en cada petición para hablar con Groq, pero nuestro servidor no la almacena ni la registra.
        </span>
      </div>
    </div>
  );
}
