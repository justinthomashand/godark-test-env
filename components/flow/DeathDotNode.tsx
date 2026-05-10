"use client";

import { memo } from "react";
import { Handle, Position } from "reactflow";

interface Data {
  fate_id: string;
}

export const DeathDotNode = memo(function DeathDotNode({
  data,
}: {
  data: Data;
}) {
  return (
    <div className="flex flex-col items-center" style={{ width: 80 }}>
      <Handle
        type="target"
        position={Position.Left}
        style={{ background: "transparent", border: "none", width: 8, height: 8 }}
      />
      <div
        className="rounded-full bg-blood-500 text-bone-50 flex items-center justify-center font-mono text-[10px] font-bold"
        style={{
          width: 18,
          height: 18,
          boxShadow: "0 0 6px rgba(204,0,20,0.5)",
        }}
      >
        ✗
      </div>
      <div className="mt-1 font-mono text-[9px] font-bold tracking-[0.10em] lowercase text-blood-400 text-center whitespace-nowrap">
        → {data.fate_id.replace(/^fate_died_/, "")}
      </div>
    </div>
  );
});
