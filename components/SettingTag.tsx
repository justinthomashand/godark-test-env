export function SettingTag({ setting }: { setting: string }) {
  return (
    <span className="inline-block px-[10px] py-[6px] rounded-1 bg-ink-800 text-bone-200 font-mono text-[10px] font-semibold tracking-[0.16em] uppercase">
      {setting}
    </span>
  );
}
