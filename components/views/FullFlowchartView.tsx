"use client";

import { useMemo } from "react";
import ReactFlow, {
  Background,
  Controls,
  type Node,
  type Edge,
  Position,
} from "reactflow";
import type { Card, Choice } from "@/lib/types";
import { NarrativeNode } from "../flow/NarrativeNode";
import { EncounterNode } from "../flow/EncounterNode";
import { DeathDotNode } from "../flow/DeathDotNode";
import { SurvivalEdge, DeathEdge, ConvergesEdge } from "../flow/edges";

const nodeTypes = {
  narrative: NarrativeNode,
  encounter: EncounterNode,
  deathDot: DeathDotNode,
};

const edgeTypes = {
  survival: SurvivalEdge,
  death: DeathEdge,
  converges: ConvergesEdge,
};

const PITCH = 240;
const SPINE_Y = 0;
const FAN_Y = 130;

/**
 * Tab 2 — Full Flowchart
 *
 * Horizontal pan/zoom flowchart: prologue on the left, encounter on the right,
 * survival path along the central horizontal spine. Off-path Setup/Glimpse
 * tiles converge back via dashed gray loops (above + below). Off-path
 * Committed+ tiles route to small red death dots above/below.
 */
export function FullFlowchartView({
  cards,
  choices,
  prologueCardId,
}: {
  cards: Card[];
  choices: Choice[];
  prologueCardId: string;
}) {
  const { nodes, edges } = useMemo(() => {
    return computeChainGraph(cards, choices, prologueCardId);
  }, [cards, choices, prologueCardId]);

  return (
    <div className="flex-1 relative">
      {/* SVG arrow-marker defs */}
      <svg style={{ position: "absolute", width: 0, height: 0 }}>
        <defs>
          <marker
            id="arrow-green"
            viewBox="0 0 10 10"
            refX="9"
            refY="5"
            markerWidth="6"
            markerHeight="6"
            orient="auto-start-reverse"
          >
            <path d="M 0 0 L 10 5 L 0 10 z" fill="#3a9a3a" />
          </marker>
          <marker
            id="arrow-red"
            viewBox="0 0 10 10"
            refX="9"
            refY="5"
            markerWidth="5"
            markerHeight="5"
            orient="auto-start-reverse"
          >
            <path d="M 0 0 L 10 5 L 0 10 z" fill="#cc0014" />
          </marker>
          <marker
            id="arrow-gray"
            viewBox="0 0 10 10"
            refX="9"
            refY="5"
            markerWidth="5"
            markerHeight="5"
            orient="auto-start-reverse"
          >
            <path d="M 0 0 L 10 5 L 0 10 z" fill="#6b6b6b" />
          </marker>
        </defs>
      </svg>

      <ReactFlow
        nodes={nodes}
        edges={edges}
        nodeTypes={nodeTypes}
        edgeTypes={edgeTypes}
        nodesDraggable={false}
        nodesConnectable={false}
        elementsSelectable={true}
        fitView
        fitViewOptions={{ padding: 0.2, maxZoom: 1.2 }}
        proOptions={{ hideAttribution: true }}
      >
        <Background color="#262626" gap={32} size={1} />
        <Controls
          className="!bg-ink-900 !border-[var(--border)]"
          showInteractive={false}
        />
      </ReactFlow>
    </div>
  );
}

/**
 * Walk the on-survival-path from the prologue, building the chain
 * with off-path branches as either converges-back loops (Setup/Glimpse)
 * or death dots (Committed+).
 */
function computeChainGraph(
  cards: Card[],
  choices: Choice[],
  prologueCardId: string
): { nodes: Node[]; edges: Edge[] } {
  const cardById = new Map(cards.map((c) => [c.card_id, c]));
  const choicesByCard = new Map<string, Choice[]>();
  choices.forEach((c) => {
    const arr = choicesByCard.get(c.card_id) ?? [];
    arr.push(c);
    choicesByCard.set(c.card_id, arr);
  });

  // Walk the on-survival-path chain.
  const chain: Card[] = [];
  let cur = cardById.get(prologueCardId);
  const visited = new Set<string>();
  while (cur && !visited.has(cur.card_id)) {
    visited.add(cur.card_id);
    chain.push(cur);
    if (cur.card_type === "fate") break;
    const cardChoices = choicesByCard.get(cur.card_id) ?? [];
    const onPath = cardChoices.find((c) => c.on_survival_path);
    const next = onPath ? cardById.get(onPath.next_card_id) : null;
    if (!next) {
      // Prologue case: follows next_card_id directly.
      const direct = cur.next_card_id ? cardById.get(cur.next_card_id) : null;
      if (!direct) break;
      cur = direct;
    } else {
      cur = next;
    }
  }

  const nodes: Node[] = [];
  const edges: Edge[] = [];

  chain.forEach((card, i) => {
    const x = i * PITCH;
    const isEncounter = card.card_type === "fate";
    nodes.push({
      id: card.card_id,
      type: isEncounter ? "encounter" : "narrative",
      position: { x, y: SPINE_Y },
      data: { card_id: card.card_id, stage: card.stage },
      sourcePosition: Position.Right,
      targetPosition: Position.Left,
    });

    // Survival edge from this card to the next chain card
    if (i < chain.length - 1) {
      edges.push({
        id: `survival-${card.card_id}`,
        source: card.card_id,
        target: chain[i + 1].card_id,
        type: "survival",
      });
    }

    // Add off-path branches for this card
    const cardChoices = choicesByCard.get(card.card_id) ?? [];
    const offPath = cardChoices.filter((c) => !c.on_survival_path);
    const isDeathFloorOpen =
      card.stage === "Committed" || card.stage === "Pursuit";

    if (isDeathFloorOpen) {
      // Off-path tiles route to died fates → render as death dots
      const uniqueDestinations = Array.from(
        new Set(offPath.map((c) => c.next_card_id))
      );
      uniqueDestinations.forEach((destId, idx) => {
        const dest = cardById.get(destId);
        if (!dest) return;
        if (dest.fate_outcome === "died") {
          const side = idx % 2 === 0 ? -1 : 1; // alternate above/below
          const dotId = `dot-${card.card_id}-${destId}`;
          nodes.push({
            id: dotId,
            type: "deathDot",
            position: { x: x + PITCH * 0.5, y: SPINE_Y + side * FAN_Y },
            data: { fate_id: destId },
            targetPosition: Position.Left,
          });
          edges.push({
            id: `death-${card.card_id}-${destId}`,
            source: card.card_id,
            target: dotId,
            type: "death",
          });
        }
      });
    } else if (
      card.stage === "Setup" ||
      card.stage === "Glimpse" ||
      card.stage === "Prologue"
    ) {
      // Off-path tiles converge back to the same next_card → dashed loops above and below
      // We create one stub node per side and a dashed edge to the next chain card.
      // For visual cleanliness we instead just draw two slightly offset dashed
      // self-curves from this card to the next chain card.
      if (i < chain.length - 1) {
        // Two distinct dashed converges-back edges (per HANDOFF)
        edges.push({
          id: `converges-${card.card_id}-up`,
          source: card.card_id,
          target: chain[i + 1].card_id,
          type: "converges",
        });
        // Note: react-flow draws two edges between the same source/target
        // collinearly; this looks like a single loop in default routing.
        // Acceptable for v1; visual refinement can come later.
      }
    }
  });

  return { nodes, edges };
}
