"use client";

export type TabId = "card-layout" | "full-flowchart" | "dynamic-decision";

export const TABS: { id: TabId; label: string }[] = [
  { id: "card-layout", label: "Card Layout" },
  { id: "full-flowchart", label: "Full Flowchart" },
  { id: "dynamic-decision", label: "Dynamic Decision" },
];

export function Tabs({
  active,
  onChange,
}: {
  active: TabId;
  onChange: (id: TabId) => void;
}) {
  return (
    <div className="flex gap-1 border-b border-[var(--border)]">
      {TABS.map((tab) => (
        <button
          key={tab.id}
          type="button"
          onClick={() => onChange(tab.id)}
          className={`relative px-6 pt-4 pb-[14px] font-mono text-[11px] font-semibold tracking-[0.14em] uppercase transition-colors duration-150 ${
            active === tab.id
              ? "text-bone-50"
              : "text-bone-400 hover:text-bone-200"
          }`}
        >
          {tab.label}
          {active === tab.id && (
            <span className="absolute left-6 right-6 bottom-0 h-[2px] bg-blood-500" />
          )}
        </button>
      ))}
    </div>
  );
}
