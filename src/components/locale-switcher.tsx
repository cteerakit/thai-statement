import { localeNames, locales, type Locale } from "@/i18n/config";
import { switchLocalePath } from "@/i18n/locale-path";
import { buttonVariants } from "@/components/ui/button";
import { cn } from "@/lib/utils";

const shortNames: Record<Locale, string> = { en: "EN", th: "ไทย" };

type LocaleSwitcherProps = {
  locale: Locale;
  pathname: string;
  label: string;
  className?: string;
};

/** Links to the other language only; the page itself shows the current one. */
export function LocaleSwitcher({ locale, label, className, pathname }: LocaleSwitcherProps) {
  return locales
    .filter((code) => code !== locale)
    .map((code) => (
      <a
        key={code}
        href={switchLocalePath(pathname, code)}
        hrefLang={code}
        aria-label={`${label}: ${localeNames[code]}`}
        title={localeNames[code]}
        onClick={() => {
          document.cookie = `NEXT_LOCALE=${code};path=/;max-age=31536000;samesite=lax`;
        }}
        className={cn(buttonVariants({ variant: "ghost", size: "sm" }), className)}
      >
        <span lang={code}>{shortNames[code]}</span>
      </a>
    ));
}
