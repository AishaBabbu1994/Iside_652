"use client";

import { FORMATOS, PLATAFORMAS, TONOS } from "@/app/lib/types";

type Props = {
  idea: string;
  setIdea: (v: string) => void;
  plataforma: string;
  setPlataforma: (v: string) => void;
  tono: string;
  setTono: (v: string) => void;
  formato: string;
  setFormato: (v: string) => void;
  onSubmit: () => void;
  loading: boolean;
};

export function ForgeForm({
  idea,
  setIdea,
  plataforma,
  setPlataforma,
  tono,
  setTono,
  formato,
  setFormato,
  onSubmit,
  loading,
}: Props) {
  return (
    <div className="bg-forja-800/60 border border-forja-700 rounded-2xl p-5 sm:p-6 flex flex-col gap-5">
      <div>
        <p className="text-xs uppercase tracking-[0.18em] text-laton mb-1.5">Mineral en bruto</p>
        <label htmlFor="idea" className="sr-only">
          Describe tu idea
        </label>
        <textarea
          id="idea"
          value={idea}
          onChange={(e) => setIdea(e.target.value)}
          placeholder="Ej: quiero un correo para pedirle a un cliente que pague una factura atrasada, sin sonar agresivo..."
          rows={6}
          className="w-full resize-y bg-forja-900 border border-forja-700 rounded-xl px-4 py-3 text-sm sm:text-base placeholder:text-forja-600 focus-ring"
        />
        <p className="text-[11px] text-forja-muted mt-1.5">
          Escribe tal cual se te ocurra, con tus propias palabras. El herrero le da forma.
        </p>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
        <Selector
          label="Destino"
          value={plataforma}
          onChange={setPlataforma}
          options={PLATAFORMAS as unknown as string[]}
        />
        <Selector label="Tono" value={tono} onChange={setTono} options={TONOS as unknown as string[]} />
        <Selector
          label="Salida esperada"
          value={formato}
          onChange={setFormato}
          options={FORMATOS as unknown as string[]}
        />
      </div>

      <button
        type="button"
        onClick={onSubmit}
        disabled={loading}
        className="group relative overflow-hidden mt-1 inline-flex items-center justify-center gap-2 rounded-xl bg-ascua hover:bg-ascua-glow disabled:opacity-60 disabled:cursor-not-allowed text-forja-950 font-semibold py-3 px-5 transition-colors focus-ring"
      >
        <span>{loading ? "Forjando…" : "Forjar prompt"}</span>
      </button>
    </div>
  );
}

function Selector({
  label,
  value,
  onChange,
  options,
}: {
  label: string;
  value: string;
  onChange: (v: string) => void;
  options: string[];
}) {
  return (
    <label className="flex flex-col gap-1.5 text-sm">
      <span className="text-[11px] uppercase tracking-wide text-forja-muted">{label}</span>
      <select
        value={value}
        onChange={(e) => onChange(e.target.value)}
        className="bg-forja-900 border border-forja-700 rounded-lg px-3 py-2 text-forja-ivory focus-ring"
      >
        {options.map((opt) => (
          <option key={opt} value={opt}>
            {opt}
          </option>
        ))}
      </select>
    </label>
  );
}
