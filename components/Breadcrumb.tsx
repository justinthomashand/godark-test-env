"use client";

import type { Card } from "@/lib/types";

interface BreadcrumbProps {
  /** All cards on the path so far, current is the last one. */
  path: Card[];
  /** The terminal-state of the path: 'active' if mid-walk, 'survived', 'died'. */
  terminalState: "active" | "survived" | "died";
  /** Click handler to jump back to a prior card. The current card is not clickable. */
  onJumpTo?: (cardId: string) => void;
  /** Survivor + killer + map labels for the eyebrow. */
  eyebrow: string;
}

export function Breadcrumb({
  path,
  terminalState,
  onJumpTo,
  eyebrow,
}: BreadcrumbProps) {
  return (
    <div className="px-6 py-4 border-b border-[var(--border)] bg-ink-950">
      <div className="font-mono text-[9px] font-bold tracking-[0.18em] uppercase text-bone-400 mb-2">
        Path · {eyebrow}
      </div>
      <div className="flex items-center flex-wrap gap-x-2 gap-y-2">
        {path.map((card, i) => {
          const isCurrent = i === path.length - 1;
          const survived =
            terminalState === "survived" && isCurrent;
          const died = terminalState === "died" && isCurrent;
          const inSurvivedTrail =
            terminalState === "survived" && !isCurrent;

          const baseClasses =
            "px-2 py-1 rounded-1 font-mono text-[12px] tracking-[0.04em] border transition-colors duration-150";
          let stateClasses = "";
          if (died) {
            stateClasses =
              "text-blood-300 bg-[rgba(204,0,20,0.12)] border-blood-500 font-bold";
          } else if (survived) {
            stateClasses =
              "text-[#6ea96e] bg-[rgba(58,154,58,0.15)] border-[rgba(58,154,58,0.5)] font-bold";
          } else if (isCurrent) {
            stateClasses = "text-bone-50 bg-ink-800 border-blood-700";
          } else if (inSurvivedTrail) {
            stateClasses =
              "text-[#6ea96e] bg-transparent border-transparent cursor-pointer hover:bg-[rgba(58,154,58,0.1)] hover:border-[rgba(58,154,58,0.5)]";
          } else {
            stateClasses =
              "text-bone-300 bg-transparent border-transparent cursor-pointer hover:text-bone-50 hover:bg-ink-800 hover:border-blood-700";
          }

          return (
            <div key={card.card_id} className="flex items-center gap-2">
              <span
                className={`${baseClasses} ${stateClasses}`}
                onClick={() => {
                  if (!isCurrent) onJumpTo?.(card.card_id);
                }}
              >
                {card.card_id}
              </span>
              {i < path.length - 1 && (
                <span
                  className={`font-mono text-[10px] ${
                    terminalState === "died" && i === path.length - 2
                      ? "text-blood-500"
                      : "text-bone-500"
                  }`}
                >
                  →
                </span>
              )}
            </div>
          );
        })}
      </div>
    </div>
  );
}
