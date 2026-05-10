// Domain types for Go Dark Test Environment.
// Mirrors the Supabase schema in /docs/GoDark-TestEnvironment.md Part V.

export type Stage =
  | "Prologue"
  | "Setup"
  | "Glimpse"
  | "Committed"
  | "Pursuit"
  | "Encounter";

export type CardType = "narrative" | "prologue" | "fate";
export type FateOutcome = "survived" | "died";
export type Archetype = "Fight" | "Flight" | "Fear";
export type EncounterType = "fight" | "chase" | "hide";
export type ClimaxMechanism =
  | "strike"
  | "refusal"
  | "hide"
  | "sprint"
  | "witness"
  | "trap"
  | "anatomical"
  | "deterrence";

export interface Survivor {
  id: string;
  name: string;
  s_id: string;
  fight: number;
  flight: number;
  fear: number;
  feel_summary: string;
  portrait_url: string | null;
}

export interface Killer {
  id: string;
  name: string;
  k_id: string;
  strength: number;
  stealth: number;
  speed: number;
  feel_summary: string;
  portrait_url: string | null;
}

export interface Map {
  id: string;
  name: string;
  isolation: number;
  invasion: number;
  impasse: number;
  scene_url: string | null;
  settings: string[]; // 4 named sub-areas
}

export interface Cell {
  id: string;
  killer_id: string;
  map_id: string;
  encounter_types_by_survivor: Record<string, EncounterType>;
  climax_mechanisms_by_survivor: Record<string, ClimaxMechanism>;
}

export interface Card {
  card_id: string;
  cell_id: string;
  stage: Stage;
  card_type: CardType;
  intensity: number | null; // 1-5; null for prologue
  setting: string | null;
  killer_state_entering: string | null;
  fate_outcome: FateOutcome | null;
  climax_mechanism: ClimaxMechanism | null;
  next_card_id: string | null;
}

export interface Choice {
  card_id: string;
  survivor_id: string;
  tile_index: 1 | 2 | 3;
  archetype: Archetype;
  on_survival_path: boolean;
  next_card_id: string;
}

export interface Note {
  id: number;
  cell_id: string;
  anchor_type: "card" | "tile" | "cell";
  card_id: string | null;
  tile_index: number | null;
  survivor_id: string | null;
  body: string;
  created_at: string;
}

// Derived matchup info
export interface MatchupRead {
  fight: { survivor: number; killer: number; verdict: "WIN" | "LOSS" | "TIE" };
  chase: { survivor: number; killer: number; verdict: "WIN" | "LOSS" | "TIE" };
  hide: { survivor: number; killer: number; verdict: "WIN" | "LOSS" | "TIE" };
}
