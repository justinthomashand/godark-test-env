import type { Stage } from "@/lib/types";

const STAGE_STYLES: Record<Stage, { bg: string; fg: string }> = {
  Prologue: { bg: "bg-[#2a2a2e]", fg: "text-bone-100" },
  Setup: { bg: "bg-[#2c3a52]", fg: "text-[#b6c5dd]" },
  Glimpse: { bg: "bg-[#4a3a18]", fg: "text-[#f0c878]" },
  Committed: { bg: "bg-stage-committed", fg: "text-bone-50" },
  Pursuit: { bg: "bg-[#6a1818]", fg: "text-bone-50" },
  Encounter: { bg: "bg-[#245a24]", fg: "text-[#cbeccb]" },
};

export function StageBadge({ stage }: { stage: Stage }) {
  const s = STAGE_STYLES[stage];
  return (
    <span
      className={`inline-block px-[14px] py-[7px] rounded-1 font-mono text-[11px] font-bold tracking-[0.18em] uppercase ${s.bg} ${s.fg}`}
    >
      {stage}
    </span>
  );
}
