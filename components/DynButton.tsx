"use client";

export function DynButton({
  children,
  onClick,
  disabled,
}: {
  children: React.ReactNode;
  onClick?: () => void;
  disabled?: boolean;
}) {
  return (
    <button
      type="button"
      onClick={onClick}
      disabled={disabled}
      className={`px-[18px] py-[10px] rounded-2 border border-[var(--border-strong)] bg-transparent text-bone-200 font-mono text-[11px] font-bold tracking-[0.18em] uppercase transition-colors duration-150 ${
        disabled
          ? "opacity-30 cursor-not-allowed"
          : "hover:bg-[rgba(204,0,20,0.08)] hover:border-blood-500 hover:text-bone-50"
      }`}
    >
      {children}
    </button>
  );
}
