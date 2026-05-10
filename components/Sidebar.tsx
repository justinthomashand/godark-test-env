// Persistent left navigation. v1: stub items. CELLS is the only active route.
const items = [
  { id: "cells", label: "Cells", active: true },
  { id: "survivors", label: "Survivors", active: false },
  { id: "killers", label: "Killers", active: false },
  { id: "maps", label: "Maps", active: false },
  { id: "notes", label: "Notes", active: false },
  { id: "validation", label: "Validation Log", active: false },
];

export function Sidebar() {
  return (
    <aside className="bg-ink-900 border-r border-[var(--border)] flex flex-col">
      <div className="px-5 pt-6 pb-7">
        <div className="flex items-baseline gap-1">
          <span className="font-display font-black text-[18px] tracking-[-0.01em] text-bone-50">
            GO DARK
          </span>
          <span className="w-2 h-2 rounded-full bg-blood-500" />
        </div>
        <div className="mt-1 font-mono text-[10px] tracking-[0.18em] uppercase text-bone-400 font-medium">
          Test Environment
        </div>
      </div>

      <nav className="flex-1 px-3">
        {items.map((item) => (
          <div
            key={item.id}
            className={`relative px-3 py-[10px] font-mono text-[11px] tracking-[0.14em] uppercase font-medium cursor-pointer transition-colors duration-150 ${
              item.active
                ? "text-bone-50 bg-ink-800"
                : "text-bone-300 hover:text-bone-50 hover:bg-ink-850"
            }`}
          >
            {item.active && (
              <span
                className="absolute left-0 top-0 bottom-0 w-[2px] bg-blood-500"
                style={{ boxShadow: "0 0 8px rgba(204,0,20,0.6)" }}
              />
            )}
            {item.label}
          </div>
        ))}
      </nav>

      <div className="px-4 py-3 border-t border-[var(--border)]">
        <div className="font-mono text-[10px] tracking-[0.04em] text-bone-400">
          R78: <span className="text-stage-survived">PASS</span> · 0 ERR
        </div>
      </div>
    </aside>
  );
}
