"use client";

import { memo } from "react";
import { Handle, Position } from "reactflow";

interface Data {
  card_id: string;
}

export const EncounterNode = memo(function EncounterNode({
  data,
}: {
  data: Data;
}) {
  return (
    <div
      className="bg-[#1a2a1a] border border-[rgba(58,154,58,0.5)] rounded-2 overflow-hidden shadow-[0_0_18px_rgba(58,154,58,0.18)]"
      style={{ width: 180, height: 64 }}
    >
      <div className="h-[6px] bg-stage-survived" />
      <Handle
        type="target"
        position={Position.Left}
        style={{ background: "transparent", border: "none", width: 8, height: 8 }}
      />
      <div className="px-3 py-2">
        <div className="font-mono text-[11px] font-medium text-[#cbeccb] truncate">
          {data.card_id}
        </div>
        <div className="font-mono text-[8px] font-bold tracking-[0.14em] uppercase text-[#6ea96e] mt-1">
          ✓ Encounter · Survived
        </div>
      </div>
    </div>
  );
});
