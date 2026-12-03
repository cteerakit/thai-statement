import type { Dictionary } from "@/i18n/types";

export function PrivacyContent({ dict }: { dict: Dictionary }) {
  const t = dict.privacy;
  return (
    <article className="mx-auto max-w-2xl px-4 py-12 prose prose-neutral dark:prose-invert">
      <h1>{t.title}</h1>
      <p className="text-muted-foreground text-sm">{t.updated}</p>

      <h2>{t.collectTitle}</h2>
      <p>{t.collectBody}</p>

      <h2>{t.notTitle}</h2>
      <ul>
        <li>{t.notSell}</li>
        <li>{t.notAds}</li>
        <li>{t.notScanned}</li>
      </ul>

      <h2>{t.limitsTitle}</h2>
      <p>{t.limitsBody}</p>

      <h2>{t.contactTitle}</h2>
      <p>{t.contactBody}</p>
    </article>
  );
}
