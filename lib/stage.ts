import type { Stage } from "@/lib/types";

// Stage → Tailwind color class for the stage chip / stripe
export const STAGE_BG: Record<Stage, string> = {
  Prologue: "bg-stage-prologue",
  Setup: "bg-stage-setup",
  Glimpse: "bg-stage-glimpse",
  Committed: "bg-stage-committed",
  Pursuit: "bg-stage-pursuit",
  Encounter: "bg-stage-survived",
};

// Stage → text color for chip foreground (light text on most stages, except glimpse)
export const STAGE_FG: Record<Stage, string> = {
  Prologue: "text-bone-100",
  Setup: "text-[#b6c5dd]",
  Glimpse: "text-[#f0c878]",
  Committed: "text-bone-50",
  Pursuit: "text-bone-50",
  Encounter: "text-[#cbeccb]",
};

// Stage → top stripe color (for stripped flowchart nodes)
export const STAGE_STRIPE: Record<Stage, string> = {
  Prologue: "#3a3a3e",
  Setup: "#4a5a7a",
  Glimpse: "#c8a050",
  Committed: "#c43838",
  Pursuit: "#8a2828",
  Encounter: "#3a9a3a",
};

// Intensity 1-5 → Tailwind background class
export const INTENSITY_BG: Record<number, string> = {
  1: "bg-intensity-1",
  2: "bg-intensity-2",
  3: "bg-intensity-3",
  4: "bg-intensity-4",
  5: "bg-intensity-5",
};

// Intensity 1-5 → numeral text color (dark on warm steps, light on hot)
export const INTENSITY_FG: Record<number, string> = {
  1: "text-bone-100",
  2: "text-black",
  3: "text-black",
  4: "text-bone-50",
  5: "text-bone-50",
};
