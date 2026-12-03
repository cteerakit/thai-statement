"use client";


import { localeNames, locales, type Locale } from "@/i18n/config";
import { switchLocalePath } from "@/i18n/locale-path";
import { cn } from "@/lib/utils";



type LocaleSwitcherProps = {
  locale: Locale;
  pathname: string;
  label: string;
  className?: string;
};

export function LocaleSwitcher({ locale, label, className, pathname }: LocaleSwitcherProps) {
  return (
    <div className={cn("flex items-center gap-1", className)}>
      <span className="sr-only">{label}</span>
      {locales.map((code) => (
        <a
          key={code}
          href={switchLocalePath(pathname, code)}
          onClick={() => {
            document.cookie = `NEXT_LOCALE=${code};path=/;max-age=31536000;samesite=lax`;
          }}
          className={cn(
            "rounded-md px-2 py-1 text-xs font-medium transition-colors",
            code === locale
              ? "bg-primary text-primary-foreground"
              : "text-muted-foreground hover:text-foreground hover:bg-muted",
          )}
          aria-current={code === locale ? "true" : undefined}
        >
          {localeNames[code]}
        </a>
      ))}
    </div>
  );
}
