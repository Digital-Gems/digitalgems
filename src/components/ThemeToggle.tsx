import { useEffect, useState } from "react";
import { useTheme } from "next-themes";
import { Sun, Moon } from "lucide-react";

interface ThemeToggleProps {
  showLabels?: boolean;
  className?: string;
}

const options = [
  { value: "light", label: "Light", Icon: Sun },
  { value: "dark", label: "Dark", Icon: Moon },
] as const;

const ThemeToggle = ({ showLabels = true, className = "" }: ThemeToggleProps) => {
  const { resolvedTheme, setTheme } = useTheme();
  const [mounted, setMounted] = useState(false);

  useEffect(() => setMounted(true), []);

  const active = mounted ? resolvedTheme : undefined;

  return (
    <div
      role="group"
      aria-label="Colour theme"
      className={`inline-flex items-center rounded-full p-[3px] ${className}`}
      style={{ background: "hsl(var(--surface))", border: "1px solid hsl(var(--surface-line))" }}
    >
      {options.map(({ value, label, Icon }) => {
        const isActive = active === value;
        return (
          <button
            key={value}
            type="button"
            onClick={() => setTheme(value)}
            aria-pressed={isActive}
            aria-label={`${label} theme`}
            className="flex items-center gap-1.5 rounded-full px-2.5 py-1.5 text-[0.72rem] font-semibold uppercase tracking-[0.04em] transition-colors cursor-pointer"
            style={
              isActive
                ? { background: "hsl(170 100% 45%)", color: "hsl(213 56% 6%)" }
                : { color: "hsl(var(--grey))", background: "transparent" }
            }
          >
            <Icon size={14} aria-hidden="true" />
            {showLabels && <span>{label}</span>}
          </button>
        );
      })}
    </div>
  );
};

export default ThemeToggle;
