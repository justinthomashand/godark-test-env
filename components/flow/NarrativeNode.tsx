"use client";

import { memo } from "react";
import { Handle, Position } from "reactflow";
import type { Stage } from "@/lib/types";

interface Data {
  card_id: string;
  stage: Stage;
}

const STAGE_COLOR: Record<Stage, string> = {
  Prologue: "#3a3a3e",
  Setup: "#4a5a7a",
  Glimpse: "#c8a050",
  Committed: "#c43838",
  Pursuit: "#8a2828",
  Encounter: "#3a9a3a",
};

export const NarrativeNode = memo(function NarrativeNode({
  data,
}: {
  data: Data;
}) {
  const stripe = STAGE_COLOR[data.stage];
  return (
    <div
      className="bg-ink-900 border border-[var(--border)] rounded-2 overflow-hidden hover:shadow-[0_0_0_1px_rgba(204,0,20,0.5),0_6px_20px_rgba(0,0,0,0.6)] transition-shadow duration-150"
      style={{ width: 140, height: 56 }}
    >
      <div className="h-1" style={{ background: stripe }} />
      <Handle
        type="target"
        position={Position.Left}
        style={{ background: "transparent", border: "none", width: 8, height: 8 }}
      />
      <Handle
        type="source"
        position={Position.Right}
        style={{ background: "transparent", border: "none", width: 8, height: 8 }}
      />
      <div className="px-3 py-2">
        <div className="font-mono text-[11px] font-medium text-bone-200 truncate">
          {data.card_id}
        </div>
        <div className="font-mono text-[8px] font-bold tracking-[0.14em] uppercase text-bone-400 mt-1">
          {data.stage}
        </div>
      </div>
    </div>
  );
});
