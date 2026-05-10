"use client";

import type { Card, Choice } from "@/lib/types";
import { CardNode } from "../CardNode";

/**
 * Tab 1 — Card Layout
 *
 * Spec view: a single example card centered with annotation callouts.
 * For Phase 1 we render the card cleanly and surface the element
 * inventory below as a small legend; full annotation arrows are a
 * polish pass.
 */
export function CardLayoutView({
  card,
  choices,
}: {
  card: Card;
  choices: Choice[];
}) {
  return (
    <div className="flex-1 flex flex-col items-center justify-center p-10">
      <div className="font-mono text-[10px] tracking-[0.16em] uppercase text-bone-400 font-bold mb-6">
        Component Spec · Cell Card
      </div>

      <CardNode card={card} choices={choices} variant="spec" />

      <div className="mt-10 grid grid-cols-2 gap-x-12 gap-y-3 max-w-[700px]">
        <Annotation
          label="card_id"
          desc="Top-left, monospace. Unique slug for this card within the cell."
        />
        <Annotation
          label="intensity badge"
          desc="Top-right circle, 1–5 scale. 1 = atmospheric wrongness, 5 = peak fear."
        />
        <Annotation
          label="stage badge"
          desc="Color-coded chip: Prologue · Setup · Glimpse · Committed · Pursuit · Encounter."
        />
        <Annotation
          label="setting tag"
          desc="Sub-area within the map. One of 4 named settings per location."
        />
        <Annotation
          label="tile pills"
          desc="Three archetype tiles: Fight / Flight / Fear. ● = on-survival-path tile."
        />
        <Annotation
          label="cell record"
          desc="Each card belongs to one cell (killer × map). Choices are per-survivor."
        />
      </div>
    </div>
  );
}

function Annotation({ label, desc }: { label: string; desc: string }) {
  return (
    <div>
      <div className="font-mono text-[10px] tracking-[0.16em] uppercase font-bold text-bone-200 mb-1">
        {label}
      </div>
      <div className="font-display text-[11px] text-bone-400 leading-relaxed">
        {desc}
      </div>
    </div>
  );
}
