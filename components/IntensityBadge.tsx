const INTENSITY: Record<number, { bg: string; fg: string }> = {
  1: { bg: "bg-intensity-1", fg: "text-bone-100" },
  2: { bg: "bg-intensity-2", fg: "text-black" },
  3: { bg: "bg-intensity-3", fg: "text-black" },
  4: { bg: "bg-intensity-4", fg: "text-bone-50" },
  5: { bg: "bg-intensity-5", fg: "text-bone-50" },
};

export function IntensityBadge({ level }: { level: number }) {
  const tone = INTENSITY[level] ?? INTENSITY[1];
  return (
    <span
      className={`inline-flex items-center justify-center w-9 h-9 rounded-full font-mono text-[16px] font-bold border border-black/40 ${tone.bg} ${tone.fg}`}
    >
      {level}
    </span>
  );
}

export function IntensityStep({
  current,
  prev,
}: {
  current: number;
  prev: number | null;
}) {
  if (prev === null || prev === undefined) return null;
  const diff = current - prev;
  const text =
    diff > 0
      ? `↑ from ${prev}`
      : diff < 0
        ? `↓ from ${prev}`
        : `= held at ${prev}`;
  return (
    <div className="font-mono text-[9px] font-bold tracking-[0.10em] uppercase text-bone-400 mt-1 text-right">
      {text}
    </div>
  );
}
