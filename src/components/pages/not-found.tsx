import { buttonVariants } from "@/components/ui/button";
import type { Locale } from "@/i18n/config";
import { localizedPath } from "@/i18n/locale-path";
import type { Dictionary } from "@/i18n/types";

export function NotFoundContent({ dict, locale }: { dict: Dictionary; locale: Locale }) {
  const t = dict.notFound;
  return (
    <div className="mx-auto max-w-xl space-y-6 px-4 py-24 text-center">
      <p className="text-sm font-medium text-muted-foreground">404</p>
      <h1 className="text-3xl font-semibold tracking-tight">{t.title}</h1>
      <p className="leading-relaxed text-muted-foreground">{t.body}</p>
      <a href={localizedPath(locale, "/")} className={buttonVariants()}>
        {t.action}
      </a>
    </div>
  );
}
