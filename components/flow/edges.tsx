"use client";

import { BaseEdge, getBezierPath, type EdgeProps } from "reactflow";

export function SurvivalEdge(props: EdgeProps) {
  const [path] = getBezierPath({
    sourceX: props.sourceX,
    sourceY: props.sourceY,
    targetX: props.targetX,
    targetY: props.targetY,
    sourcePosition: props.sourcePosition,
    targetPosition: props.targetPosition,
    curvature: 0,
  });
  return (
    <BaseEdge
      id={props.id}
      path={path}
      style={{
        stroke: "#3a9a3a",
        strokeWidth: 3,
        animation: "survival-pulse 2.4s ease-in-out infinite",
      }}
      markerEnd="url(#arrow-green)"
    />
  );
}

export function DeathEdge(props: EdgeProps) {
  const [path] = getBezierPath({
    sourceX: props.sourceX,
    sourceY: props.sourceY,
    targetX: props.targetX,
    targetY: props.targetY,
    sourcePosition: props.sourcePosition,
    targetPosition: props.targetPosition,
    curvature: 0.5,
  });
  return (
    <BaseEdge
      id={props.id}
      path={path}
      style={{ stroke: "#cc0014", strokeWidth: 2 }}
      markerEnd="url(#arrow-red)"
    />
  );
}

export function ConvergesEdge(props: EdgeProps) {
  const [path] = getBezierPath({
    sourceX: props.sourceX,
    sourceY: props.sourceY,
    targetX: props.targetX,
    targetY: props.targetY,
    sourcePosition: props.sourcePosition,
    targetPosition: props.targetPosition,
    curvature: 0.6,
  });
  return (
    <BaseEdge
      id={props.id}
      path={path}
      style={{
        stroke: "#6b6b6b",
        strokeWidth: 1.5,
        strokeDasharray: "6 5",
        opacity: 0.7,
      }}
      markerEnd="url(#arrow-gray)"
    />
  );
}
