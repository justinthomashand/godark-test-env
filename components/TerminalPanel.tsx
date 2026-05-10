"use client";

import type { Card } from "@/lib/types";

export function TerminalPanel({ card }: { card: Card }) {
  const survived = card.fate_outcome === "survived";

  return (
    <div
      className={`rounded-3 px-10 pt-12 pb-10 flex flex-col items-center gap-5 ${
        survived
          ? "bg-gradient-to-b from-[rgba(58,154,58,0.18)] to-[rgba(58,154,58,0.04)] border border-[rgba(58,154,58,0.5)] shadow-glow-survived"
          : "bg-gradient-to-b from-[rgba(204,0,20,0.18)] to-[rgba(204,0,20,0.04)] border border-blood-700 shadow-glow-died"
      }`}
      style={{ width: 560 }}
    >
      <div
        className={`font-display text-[56px] font-black leading-none ${
          survived ? "text-[#6ea96e]" : "text-blood-400"
        }`}
      >
        {survived ? "✓" : "✗"}
      </div>
      <div
        className={`font-display text-[48px] font-black leading-none tracking-[0.06em] uppercase ${
          survived ? "text-[#6ea96e]" : "text-blood-400"
        }`}
      >
        {survived ? "SURVIVED" : "DIED"}
      </div>
      <div className="px-3 py-2 bg-ink-950 rounded-1 font-mono text-[14px] font-medium tracking-[0.04em] text-bone-100">
        {card.card_id}
      </div>
      {card.climax_mechanism && survived && (
        <div className="font-mono text-[11px] tracking-[0.16em] uppercase text-bone-300 max-w-[440px] text-center">
          climax mechanism: {card.climax_mechanism}
        </div>
      )}
    </div>
  );
}
