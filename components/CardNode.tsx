"use client";

import type { Card, Choice, Archetype } from "@/lib/types";
import { StageBadge } from "./StageBadge";
import { IntensityBadge, IntensityStep } from "./IntensityBadge";
import { SettingTag } from "./SettingTag";
import { TilePill } from "./TilePill";

interface CardNodeProps {
  card: Card;
  /** Per-survivor tile assignments. If omitted, no tiles render (e.g., fate cards). */
  choices?: Choice[];
  /** Which tab variant to render. */
  variant: "full" | "spec";
  /** Make tile pills clickable + show keyhints (Dynamic Decision tab). */
  interactive?: boolean;
  /** For intensity-step indicator. */
  prevIntensity?: number | null;
  /** Tile click handler (Dynamic Decision tab). */
  onTilePick?: (choice: Choice) => void;
}

const ARCH_ORDER: Archetype[] = ["Fight", "Flight", "Fear"];

export function CardNode({
  card,
  choices,
  variant,
  interactive,
  prevIntensity = null,
  onTilePick,
}: CardNodeProps) {
  const isFate = card.card_type === "fate";

  // Sort tile pills by archetype: Fight, Flight, Fear (canonical order).
  const sortedChoices = (choices ?? []).slice().sort((a, b) => {
    return ARCH_ORDER.indexOf(a.archetype) - ARCH_ORDER.indexOf(b.archetype);
  });

  return (
    <div
      className={`bg-ink-900 border rounded-3 px-7 pt-7 pb-6 ${
        card.fate_outcome === "survived"
          ? "border-stage-survived/40 bg-[#1a2a1a]"
          : card.fate_outcome === "died"
            ? "border-blood-700 bg-[#1a0a0c]"
            : "border-[var(--border)]"
      }`}
      style={{ width: 480 }}
    >
      {/* Header: card_id + intensity badge */}
      <div className="flex items-start justify-between gap-3 mb-4">
        <span className="font-mono text-[14px] font-medium tracking-[0.02em] text-bone-100">
          {card.card_id}
        </span>
        {card.intensity !== null && (
          <div className="flex flex-col items-end">
            <IntensityBadge level={card.intensity} />
            {variant === "full" && (
              <IntensityStep current={card.intensity} prev={prevIntensity} />
            )}
          </div>
        )}
      </div>

      {/* Stage chip */}
      <div className="mb-3">
        <StageBadge stage={card.stage} />
      </div>

      {/* Setting chip */}
      {card.setting && (
        <div className="mb-5">
          <SettingTag setting={card.setting} />
        </div>
      )}

      {/* Tile pills (only for narrative cards; skipped for fates) */}
      {!isFate && sortedChoices.length > 0 && (
        <div className="flex flex-col gap-2">
          {sortedChoices.map((c, i) => (
            <TilePill
              key={`${c.card_id}-${c.tile_index}`}
              archetype={c.archetype}
              onPath={c.on_survival_path}
              keyhint={interactive ? ((i + 1) as 1 | 2 | 3) : undefined}
              interactive={interactive}
              onClick={() => onTilePick?.(c)}
            />
          ))}
        </div>
      )}

      {/* Fate cards inside dynamic-decision render their own terminal panel —
          this CardNode is only used for non-terminal display. Fate-card display
          is handled by TerminalPanel in DynamicDecision view. */}
    </div>
  );
}
