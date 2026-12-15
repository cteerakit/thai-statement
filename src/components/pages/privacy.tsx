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
      </ul>

      <h2>{t.servicesTitle}</h2>
      <ul>
        <li>
          {t.servicesAds}{" "}
          <a href="https://policies.google.com/technologies/partner-sites" className="underline">
            {t.servicesAdsLink}
          </a>
        </li>
        <li>{t.servicesFeedback}</li>
        <li>{t.servicesHosting}</li>
      </ul>

      <h2>{t.storageTitle}</h2>
      <p>{t.storageBody}</p>

      <h2>{t.contactTitle}</h2>
      <p>{t.contactBody}</p>
    </article>
  );
}
