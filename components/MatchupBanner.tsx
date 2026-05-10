import type {
  Survivor,
  Killer,
  Map as MapType,
  EncounterType,
} from "@/lib/types";
import { computeMatchup, r78Status } from "@/lib/matchup";

export function MatchupBanner({
  survivor,
  killer,
  map,
  encounterType,
  chainLength,
}: {
  survivor: Survivor;
  killer: Killer;
  map: MapType;
  encounterType: EncounterType | null;
  chainLength: number | null;
}) {
  const matchup = computeMatchup(survivor, killer);
  const status = r78Status(matchup);

  return (
    <div className="px-7 py-4 border-b border-[var(--border)] flex flex-col gap-3">
      {/* Row A: name tokens */}
      <div className="flex items-center gap-5 font-mono text-[11px] tracking-[0.06em]">
        <span className="font-display text-[12px] font-extrabold tracking-[0.14em] uppercase text-bone-50">
          {survivor.name.split(" ")[0]}
        </span>
        <span className="text-bone-200 font-medium">
          {survivor.fight} / {survivor.flight} / {survivor.fear}
        </span>
        <span className="text-bone-500">×</span>
        <span className="font-display text-[12px] font-extrabold tracking-[0.14em] uppercase text-bone-50">
          {killer.name}
        </span>
        <span className="text-bone-200 font-medium">
          {killer.strength} / {killer.stealth} / {killer.speed}
        </span>
        <span className="text-bone-500">×</span>
        <span className="font-display text-[12px] font-extrabold tracking-[0.14em] uppercase text-bone-50">
          {map.name}
        </span>
        <span className="text-bone-200 font-medium">
          Iso {map.isolation} / Inv {map.invasion} / Imp {map.impasse}
        </span>
      </div>

      {/* Row B: per-axis verdicts */}
      <div className="flex items-center gap-6 font-mono text-[11px]">
        <Axis label="Fight" s={matchup.fight.survivor} k={matchup.fight.killer} verdict={matchup.fight.verdict} />
        <Axis label="Chase" s={matchup.chase.survivor} k={matchup.chase.killer} verdict={matchup.chase.verdict} />
        <Axis label="Hide" s={matchup.hide.survivor} k={matchup.hide.killer} verdict={matchup.hide.verdict} />
      </div>

      {/* Row C: cell summary */}
      <div className="flex items-center gap-5 pt-2 border-t border-dashed border-[var(--border)] font-mono text-[10px] tracking-[0.04em] uppercase">
        <span className="text-bone-400">→ Cell encounter type:</span>
        <span className="text-blood-400 font-bold tracking-[0.10em]">
          {encounterType ?? "—"}
        </span>
        <span className="text-bone-400">R78:</span>
        <span
          className={`font-bold tracking-[0.10em] ${
            status === "PASS" ? "text-stage-survived" : "text-blood-400"
          }`}
        >
          {status === "PASS" ? "PASS" : status === "TIE_ONLY" ? "TIE-ONLY" : "FAIL"}
        </span>
        {chainLength !== null && (
          <>
            <span className="text-bone-400">Chain length:</span>
            <span className="text-bone-100 font-bold tracking-[0.10em]">
              {chainLength} cards
            </span>
          </>
        )}
      </div>
    </div>
  );
}

function Axis({
  label,
  s,
  k,
  verdict,
}: {
  label: string;
  s: number;
  k: number;
  verdict: "WIN" | "LOSS" | "TIE";
}) {
  return (
    <div className="flex items-center gap-3">
      <span className="font-mono text-[10px] tracking-[0.14em] uppercase text-bone-400 font-bold">
        {label}
      </span>
      <span className="text-bone-200 font-medium">
        {s} vs {k}
      </span>
      <span
        className={`px-2 py-1 rounded-1 font-mono text-[10px] tracking-[0.10em] uppercase font-bold ${
          verdict === "WIN"
            ? "text-blood-400 border border-blood-700"
            : verdict === "TIE"
              ? "text-bone-300 border border-ink-700"
              : "text-bone-400 border border-ink-700"
        }`}
      >
        {verdict === "WIN" ? "✓ WIN" : verdict === "TIE" ? "= TIE" : "✗ LOSS"}
      </span>
    </div>
  );
}
