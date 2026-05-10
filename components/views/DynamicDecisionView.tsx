"use client";

import { useEffect, useState, useMemo, useCallback } from "react";
import type { Card, Choice } from "@/lib/types";
import { CardNode } from "../CardNode";
import { TerminalPanel } from "../TerminalPanel";
import { Breadcrumb } from "../Breadcrumb";
import { DynButton } from "../DynButton";

/**
 * Tab 3 — Dynamic Decision
 *
 * Walk-mode. Single active card centered. Click a tile pill to advance.
 * Breadcrumb at top. Back / Restart buttons below the card. Keyboard
 * 1/2/3/⌫/R wired. Terminal panels for survived / died fates.
 */
export function DynamicDecisionView({
  cards,
  choices,
  prologueCardId,
  eyebrow,
}: {
  cards: Card[];
  choices: Choice[];
  prologueCardId: string;
  eyebrow: string;
}) {
  // Path is the array of card IDs walked so far. Last id = current card.
  const [path, setPath] = useState<string[]>([prologueCardId]);

  useEffect(() => {
    setPath([prologueCardId]);
  }, [prologueCardId]);

  const cardById = useMemo(() => {
    const m = new Map<string, Card>();
    cards.forEach((c) => m.set(c.card_id, c));
    return m;
  }, [cards]);

  const choicesForCard = useMemo(() => {
    const m = new Map<string, Choice[]>();
    choices.forEach((c) => {
      const arr = m.get(c.card_id) ?? [];
      arr.push(c);
      m.set(c.card_id, arr);
    });
    return m;
  }, [choices]);

  const currentId = path[path.length - 1];
  const current = cardById.get(currentId);
  const prevId = path[path.length - 2];
  const prev = prevId ? cardById.get(prevId) : null;
  const currentChoices = choicesForCard.get(currentId) ?? [];

  const advance = useCallback(
    (choice: Choice) => {
      setPath((p) => [...p, choice.next_card_id]);
    },
    []
  );

  const back = useCallback(() => {
    setPath((p) => (p.length > 1 ? p.slice(0, -1) : p));
  }, []);

  const restart = useCallback(() => {
    setPath([prologueCardId]);
  }, [prologueCardId]);

  const jumpTo = useCallback((cardId: string) => {
    setPath((p) => {
      const idx = p.indexOf(cardId);
      return idx >= 0 ? p.slice(0, idx + 1) : p;
    });
  }, []);

  // Keyboard nav: 1/2/3 picks tile, Backspace = back, R = restart
  useEffect(() => {
    function handler(e: KeyboardEvent) {
      if (!current) return;
      const isFate = current.card_type === "fate";
      if (e.key === "Backspace") {
        e.preventDefault();
        back();
        return;
      }
      if (e.key === "r" || e.key === "R") {
        restart();
        return;
      }
      if (isFate) return;
      if (["1", "2", "3"].includes(e.key)) {
        const idx = parseInt(e.key, 10) - 1;
        const archOrder = ["Fight", "Flight", "Fear"] as const;
        const target = currentChoices.find(
          (c) => c.archetype === archOrder[idx]
        );
        if (target) advance(target);
      }
    }
    window.addEventListener("keydown", handler);
    return () => window.removeEventListener("keydown", handler);
  }, [current, currentChoices, advance, back, restart]);

  if (!current) return null;

  const pathCards = path
    .map((id) => cardById.get(id))
    .filter((c): c is Card => c !== undefined);

  const terminalState =
    current.card_type === "fate"
      ? current.fate_outcome === "survived"
        ? "survived"
        : "died"
      : "active";

  const isFate = current.card_type === "fate";
  const isPrologue = path.length <= 1;

  return (
    <div className="flex-1 flex flex-col">
      <Breadcrumb
        path={pathCards}
        terminalState={terminalState}
        onJumpTo={jumpTo}
        eyebrow={eyebrow}
      />
      <div className="flex-1 flex flex-col items-center justify-center p-10 gap-8">
        {isFate ? (
          <TerminalPanel card={current} />
        ) : (
          <CardNode
            card={current}
            choices={currentChoices}
            variant="full"
            interactive={true}
            prevIntensity={prev?.intensity ?? null}
            onTilePick={advance}
          />
        )}
        <div className="flex items-center gap-3">
          <DynButton onClick={back} disabled={isPrologue}>
            ← Back
          </DynButton>
          <DynButton onClick={restart}>Restart ↺</DynButton>
        </div>
        <div className="font-mono text-[10px] tracking-[0.12em] uppercase text-bone-500">
          Keyboard: 1 / 2 / 3 picks · ⌫ back · R restart
        </div>
      </div>
    </div>
  );
}
