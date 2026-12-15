import { useSyncExternalStore } from "react";
import { MonitorIcon, MoonIcon, SunIcon } from "lucide-react";
import {
  Select,
  SelectContent,
  SelectGroup,
  SelectItem,
  SelectTrigger,
} from "@/components/ui/select";
import type { Dictionary } from "@/i18n/types";
import {
  getTheme,
  setTheme,
  subscribeTheme,
  themes,
  type Theme,
} from "@/lib/theme";

const icons = { system: MonitorIcon, light: SunIcon, dark: MoonIcon };

export function ThemeSwitcher({ dict }: { dict: Dictionary["nav"]["theme"] }) {
  const theme = useSyncExternalStore<Theme>(subscribeTheme, getTheme, () => "system");

  return (
    <Select
      modal={false}
      value={theme}
      onValueChange={(value) => value && setTheme(value)}
    >
      <SelectTrigger size="sm" aria-label={dict.label}>
        {/* Chosen in CSS so the prerendered icon is right before hydration. */}
        <SunIcon className="dark:hidden" aria-hidden />
        <MoonIcon className="hidden dark:block" aria-hidden />
        <span className="sr-only">{dict[theme]}</span>
      </SelectTrigger>
      <SelectContent align="end" alignItemWithTrigger={false}>
        <SelectGroup>
          {themes.map((option) => {
            const Icon = icons[option];
            return (
              <SelectItem key={option} value={option}>
                <Icon aria-hidden />
                {dict[option]}
              </SelectItem>
            );
          })}
        </SelectGroup>
      </SelectContent>
    </Select>
  );
}
