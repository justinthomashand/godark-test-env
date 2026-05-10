"use client";

import { useEffect, useState } from "react";
import { Sidebar } from "@/components/Sidebar";
import { Dropdown } from "@/components/Dropdown";
import { MatchupBanner } from "@/components/MatchupBanner";
import { Tabs, type TabId } from "@/components/Tabs";
import { CardLayoutView } from "@/components/views/CardLayoutView";
import { FullFlowchartView } from "@/components/views/FullFlowchartView";
import { DynamicDecisionView } from "@/components/views/DynamicDecisionView";
import {
  listSurvivors,
  listKillers,
  listMaps,
  getCellByKillerMap,
  listCardsForCell,
  listChoicesForCellSurvivor,
} from "@/lib/supabase/queries";
import {
  encounterTypeForCellSurvivor,
} from "@/lib/matchup";
import type {
  Survivor,
  Killer,
  Map as MapType,
  Cell,
  Card,
  Choice,
} from "@/lib/types";

export default function TestEnvironmentPage() {
  const [survivors, setSurvivors] = useState<Survivor[]>([]);
  const [killers, setKillers] = useState<Killer[]>([]);
  const [maps, setMaps] = useState<MapType[]>([]);

  const [survivorId, setSurvivorId] = useState<string>("wade_holcomb");
  const [killerId, setKillerId] = useState<string>("stalker");
  const [mapId, setMapId] = useState<string>("suburbs");
  const [tab, setTab] = useState<TabId>("card-layout");

  const [cell, setCell] = useState<Cell | null>(null);
  const [cards, setCards] = useState<Card[]>([]);
  const [choices, setChoices] = useState<Choice[]>([]);

  // Load reference data once.
  useEffect(() => {
    (async () => {
      const [s, k, m] = await Promise.all([
        listSurvivors(),
        listKillers(),
        listMaps(),
      ]);
      setSurvivors(s);
      setKillers(k);
      setMaps(m);
    })();
  }, []);

  // Load cell + cards + choices on selection change.
  useEffect(() => {
    (async () => {
      const c = await getCellByKillerMap(killerId, mapId);
      setCell(c);
      if (c) {
        const [allCards, surChoices] = await Promise.all([
          listCardsForCell(c.id),
          listChoicesForCellSurvivor(c.id, survivorId),
        ]);
        setCards(allCards);
        setChoices(surChoices);
      } else {
        setCards([]);
        setChoices([]);
      }
    })();
  }, [killerId, mapId, survivorId]);

  const survivor = survivors.find((s) => s.id === survivorId);
  const killer = killers.find((k) => k.id === killerId);
  const map = maps.find((m) => m.id === mapId);

  if (!survivor || !killer || !map) {
    return (
      <div className="min-h-screen flex items-center justify-center text-bone-400 font-mono text-sm">
        Loading …
      </div>
    );
  }

  // Find the survivor's prologue card.
  const prologueCardId = `prologue_${survivorId.split("_")[0]}`;

  // Compute chain length for the matchup banner.
  const chainLength = computeChainLength(cards, choices, prologueCardId);
  const encounterType = encounterTypeForCellSurvivor(cell, survivorId);
  const eyebrow = `${survivor.name.split(" ")[0]} × ${killer.name.replace(/^The /, "")} × ${map.name}`;

  return (
    <div className="grid grid-cols-[240px_1fr] min-h-screen">
      <Sidebar />
      <div className="flex flex-col">
        {/* Header row 1: dropdowns */}
        <div className="px-7 py-3 border-b border-[var(--border)] flex items-center gap-3">
          <Dropdown
            label="Survivor"
            value={survivorId}
            options={survivors.map((s) => ({ id: s.id, label: s.name }))}
            onChange={setSurvivorId}
          />
          <Dropdown
            label="Map"
            value={mapId}
            options={maps.map((m) => ({ id: m.id, label: m.name }))}
            onChange={setMapId}
          />
          <Dropdown
            label="Killer"
            value={killerId}
            options={killers.map((k) => ({ id: k.id, label: k.name }))}
            onChange={setKillerId}
          />
        </div>

        {/* Header row 2: matchup banner */}
        <MatchupBanner
          survivor={survivor}
          killer={killer}
          map={map}
          encounterType={encounterType}
          chainLength={chainLength}
        />

        {/* Header row 3: tabs */}
        <Tabs active={tab} onChange={setTab} />

        {/* Main pane */}
        <div className="flex-1 flex flex-col">
          {tab === "card-layout" && cards.length > 0 && (
            <CardLayoutView
              card={
                cards.find((c) => c.card_id === "committed_one") ?? cards[0]
              }
              choices={choices.filter((c) => c.card_id === "committed_one")}
            />
          )}
          {tab === "full-flowchart" && (
            <FullFlowchartView
              cards={cards}
              choices={choices}
              prologueCardId={prologueCardId}
            />
          )}
          {tab === "dynamic-decision" && (
            <DynamicDecisionView
              cards={cards}
              choices={choices}
              prologueCardId={prologueCardId}
              eyebrow={eyebrow}
            />
          )}
        </div>
      </div>
    </div>
  );
}

function computeChainLength(
  cards: Card[],
  choices: Choice[],
  prologueCardId: string
): number {
  const cardById = new Map(cards.map((c) => [c.card_id, c]));
  const choicesByCard = new Map<string, Choice[]>();
  choices.forEach((c) => {
    const arr = choicesByCard.get(c.card_id) ?? [];
    arr.push(c);
    choicesByCard.set(c.card_id, arr);
  });

  let count = 0;
  let cur = cardById.get(prologueCardId);
  const seen = new Set<string>();
  while (cur && !seen.has(cur.card_id)) {
    seen.add(cur.card_id);
    count++;
    if (cur.card_type === "fate") break;
    const onPath = (choicesByCard.get(cur.card_id) ?? []).find(
      (c) => c.on_survival_path
    );
    const next = onPath
      ? cardById.get(onPath.next_card_id)
      : cur.next_card_id
        ? cardById.get(cur.next_card_id)
        : null;
    if (!next) break;
    cur = next;
  }
  return count;
}
