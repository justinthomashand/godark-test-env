import type {
  Survivor,
  Killer,
  Map as MapType,
  Cell,
  MatchupRead,
  EncounterType,
} from "@/lib/types";

function verdict(s: number, k: number): "WIN" | "LOSS" | "TIE" {
  if (s > k) return "WIN";
  if (s < k) return "LOSS";
  return "TIE";
}

export function computeMatchup(
  survivor: Survivor,
  killer: Killer
): MatchupRead {
  return {
    fight: {
      survivor: survivor.fight,
      killer: killer.strength,
      verdict: verdict(survivor.fight, killer.strength),
    },
    chase: {
      survivor: survivor.flight,
      killer: killer.speed,
      verdict: verdict(survivor.flight, killer.speed),
    },
    hide: {
      survivor: survivor.fear,
      killer: killer.stealth,
      verdict: verdict(survivor.fear, killer.stealth),
    },
  };
}

export function r78Status(matchup: MatchupRead): "PASS" | "TIE_ONLY" | "FAIL" {
  const wins = [
    matchup.fight.verdict,
    matchup.chase.verdict,
    matchup.hide.verdict,
  ].filter((v) => v === "WIN").length;
  const ties = [
    matchup.fight.verdict,
    matchup.chase.verdict,
    matchup.hide.verdict,
  ].filter((v) => v === "TIE").length;
  if (wins >= 1) return "PASS";
  if (ties >= 1) return "TIE_ONLY";
  return "FAIL";
}

export function encounterTypeForCellSurvivor(
  cell: Cell | null,
  survivorId: string
): EncounterType | null {
  if (!cell?.encounter_types_by_survivor) return null;
  return cell.encounter_types_by_survivor[survivorId] ?? null;
}
