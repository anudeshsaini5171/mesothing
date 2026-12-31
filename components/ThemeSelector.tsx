"use client";
import { useThemeMode, ThemeMode } from "@/components/ThemeProvider";
const options: { value: ThemeMode; label: string; symbol: string }[] = [
  { value: "system", label: "System", symbol: "◐" },
  { value: "light", label: "Light", symbol: "☀" },
  { value: "dark", label: "Dark", symbol: "☾" },
];
export default function ThemeSelector({ compact = false }: { compact?: boolean }) {
  const { mode, setMode } = useThemeMode();
  return <div className={compact ? "theme-control theme-control-compact" : "theme-control"} role="group" aria-label="Choose appearance">
    {!compact && <span className="theme-control-label">APPEARANCE</span>}
    <div className="theme-control-options">
      {options.map(option => <button key={option.value} type="button" className={`theme-option${mode === option.value ? " is-active" : ""}`} aria-pressed={mode === option.value} onClick={() => setMode(option.value)} title={`${option.label} theme`}>
        <span aria-hidden="true">{option.symbol}</span><span>{option.label}</span>
      </button>)}
    </div>
  </div>;
}