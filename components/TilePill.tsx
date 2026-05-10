"use client";

import type { Archetype } from "@/lib/types";

export function TilePill({
  archetype,
  onPath,
  keyhint,
  interactive,
  onClick,
}: {
  archetype: Archetype;
  onPath: boolean;
  keyhint?: 1 | 2 | 3;
  interactive?: boolean;
  onClick?: () => void;
}) {
  const baseClasses =
    "flex items-center gap-[10px] px-[14px] py-[12px] rounded-2 border bg-ink-950 transition-colors duration-150";

  // States: on-path (filled glow) | off-path (outlined)
  const stateClasses = onPath
    ? "border-ink-700 text-bone-50"
    : "border-[var(--border)] text-bone-200";

  const interactiveClasses = interactive
    ? "cursor-pointer hover:border-blood-700 hover:bg-ink-900 hover:text-bone-50"
    : "";

  return (
    <button
      type="button"
      onClick={onClick}
      disabled={!interactive}
      className={`${baseClasses} ${stateClasses} ${interactiveClasses}`}
    >
      {/* dot */}
      <span
        className={`inline-block w-[12px] h-[12px] rounded-full ${
          onPath
            ? "bg-blood-500 shadow-glow-blood-sm"
            : "bg-transparent border border-bone-400"
        }`}
      />
      <span className="font-display text-[13px] font-semibold flex-1 text-left">
        {archetype}
      </span>
      {keyhint && (
        <span className="font-mono text-[9px] font-medium tracking-[0.14em] text-bone-400">
          {keyhint}
        </span>
      )}
    </button>
  );
}
