"use client";

import { ChevronDown } from "lucide-react";
import { useState } from "react";

export interface DropdownOption {
  id: string;
  label: string;
}

export function Dropdown({
  label,
  value,
  options,
  onChange,
}: {
  label: string;
  value: string;
  options: DropdownOption[];
  onChange: (id: string) => void;
}) {
  const [open, setOpen] = useState(false);
  const selected = options.find((o) => o.id === value);

  return (
    <div className="relative" style={{ minWidth: 220 }}>
      <button
        type="button"
        onClick={() => setOpen((v) => !v)}
        className="w-full px-[14px] py-[10px] bg-ink-900 border border-[var(--border)] rounded-2 hover:border-[var(--border-strong)] transition-colors duration-150 text-left flex items-center justify-between gap-3"
      >
        <div className="flex flex-col items-start">
          <span className="font-mono text-[9px] tracking-[0.18em] uppercase text-bone-400 font-normal">
            {label}
          </span>
          <span className="font-display text-[14px] font-bold text-bone-50">
            {selected?.label ?? "—"}
          </span>
        </div>
        <ChevronDown size={14} className="text-bone-400" />
      </button>
      {open && (
        <div className="absolute top-full left-0 right-0 mt-1 bg-ink-900 border border-[var(--border-strong)] rounded-2 shadow-md z-10 overflow-hidden">
          {options.map((opt) => (
            <div
              key={opt.id}
              onClick={() => {
                onChange(opt.id);
                setOpen(false);
              }}
              className={`px-[14px] py-[10px] font-display text-[14px] cursor-pointer hover:bg-ink-850 ${
                opt.id === value ? "bg-ink-800 text-bone-50" : "text-bone-200"
              }`}
            >
              {opt.label}
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
