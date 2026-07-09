"use client";

import { HistoryItem } from "@/app/lib/types";

export function HistoryPanel({
  items,
  onSelect,
  onClear,
}: {
  items: HistoryItem[];
  onSelect: (item: HistoryItem) => void;
  onClear: () => void;
}) {
  if (items.length === 0) return null;

  return (
    <div className="bg-forja-800/40 border border-forja-700 rounded-2xl p-5 sm:p-6 mt-6">
      <div className="flex items-center justify-between mb-3">
        <p className="text-xs uppercase tracking-[0.18em] text-laton">Piezas anteriores</p>
        <button
          onClick={onClear}
          className="text-[11px] text-forja-muted hover:text-ascua-glow transition-colors"
        >
          Vaciar historial
        </button>
      </div>
      <ul className="flex flex-col gap-2 max-h-72 overflow-y-auto scroll-thin pr-1">
        {items.map((item) => (
          <li key={item.id}>
            <button
              onClick={() => onSelect(item)}
              className="w-full text-left px-3.5 py-2.5 rounded-lg bg-forja-900/60 hover:bg-forja-900 border border-forja-700/70 transition-colors"
            >
              <p className="text-sm text-forja-ivory truncate">{item.idea}</p>
              <p className="text-[11px] text-forja-muted mt-0.5">
                {item.plataforma} · {item.tono} · {item.fecha}
              </p>
            </button>
          </li>
        ))}
      </ul>
    </div>
  );
}
