import { useLocation, useParams } from "react-router";
import { dictionary as en } from "@/i18n/dictionaries/en";
import { dictionary as th } from "@/i18n/dictionaries/th";
import { OG_IMAGE_SRC, PRODUCT_NAME } from "@/i18n/brand";
import { isLocale, locales, defaultLocale } from "@/i18n/config";
import { localizedPath } from "@/i18n/locale-path";
import { bankFromSection, bankIds, bankPages, bankPageSection } from "@/i18n/bank-pages";
import { bankStructuredData, homeStructuredData, SITE_ORIGIN } from "@/i18n/structured-data";
import { SiteHeader } from "@/components/site-header";
import { HomeContent } from "@/components/pages/home";
import { BankContent } from "@/components/pages/bank";
import { NotFoundContent } from "@/components/pages/not-found";
import { PrivacyContent } from "@/components/pages/privacy";
import { TermsContent } from "@/components/pages/terms";

export default function LocalizedPage() {
  const { locale, section } = useParams();
  const { pathname } = useLocation();
  const bank = bankFromSection(section);
  if (!locale || !isLocale(locale) || (section !== undefined && !bank && section !== "privacy" && section !== "terms" && section !== "not-found")) {
    throw new Response("Not found", { status: 404 });
  }
  const dict = locale === "th" ? th : en;
  if (section === "not-found") {
    return (
      <>
        <title>{`${dict.notFound.title} | ${PRODUCT_NAME}`}</title>
        <meta name="robots" content="noindex" />
        <main className="flex-1"><NotFoundContent dict={dict} locale={locale} /></main>
      </>
    );
  }
  const path = section ? "/" + section : "/";
  const origin = SITE_ORIGIN;
  const bankPage = bank && bankPages[locale][bank];
  const legal = section === "privacy" || section === "terms" ? dict[section] : undefined;
  const title = bankPage ? `${bankPage.metaTitle} | ${PRODUCT_NAME}` :
    legal ? `${legal.title} | ${PRODUCT_NAME}` : dict.meta.title;
  const description = (bankPage ?? legal)?.metaDescription ?? dict.meta.description;
  const structuredData = bank ? bankStructuredData(locale, dict, bank) :
    legal ? undefined : homeStructuredData(locale, dict);
  const url = origin + localizedPath(locale, path);
  return (
    <>
      <title>{title}</title>
      <meta name="description" content={description} />
      <link rel="canonical" href={url} />
      {locales.map(language => (
        <link key={language} rel="alternate" hrefLang={language} href={origin + localizedPath(language, path)} />
      ))}
      <link rel="alternate" hrefLang="x-default" href={origin + localizedPath(defaultLocale, path)} />
      <meta property="og:type" content="website" />
      <meta property="og:site_name" content={PRODUCT_NAME} />
      <meta property="og:title" content={title} />
      <meta property="og:description" content={description} />
      <meta property="og:url" content={url} />
      <meta property="og:locale" content={locale === "th" ? "th_TH" : "en_US"} />
      <meta property="og:image" content={origin + OG_IMAGE_SRC[locale]} />
      <meta property="og:image:width" content="1200" />
      <meta property="og:image:height" content="630" />
      <meta property="og:image:alt" content={dict.meta.title} />
      <meta name="twitter:card" content="summary_large_image" />
      {structuredData && (
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(structuredData).replace(/</g, "\\u003c") }}
        />
      )}
      <SiteHeader locale={locale} pathname={pathname} dict={dict.nav} />
      <main className="flex-1">
        {section === "privacy" ? <PrivacyContent dict={dict} /> :
          section === "terms" ? <TermsContent dict={dict} /> :
          bank ? <BankContent key={`${locale}-${bank}`} bank={bank} dict={dict} locale={locale} /> :
          <HomeContent key={locale} dict={dict} locale={locale} />}
      </main>
      <footer className="border-t border-border/40 px-4 py-8 text-center text-sm text-muted-foreground">
        <ul className="mb-4 flex flex-wrap justify-center gap-x-4 gap-y-2">
          {bankIds.map((id) => (
            <li key={id}>
              <a
                href={localizedPath(locale, `/${bankPageSection(id)}`)}
                className="underline hover:text-foreground"
              >
                {bankPages[locale][id].linkLabel}
              </a>
            </li>
          ))}
        </ul>
        <p>
          {dict.footer.processed}{" "}
          <a
            href={localizedPath(locale, "/privacy")}
            className="underline hover:text-foreground"
          >
            {dict.footer.privacy}
          </a>
          {" · "}
          <a
            href={localizedPath(locale, "/terms")}
            className="underline hover:text-foreground"
          >
            {dict.footer.terms}
          </a>
          {" · "}
          <button
            type="button"
            className="underline hover:text-foreground"
            aria-haspopup="dialog"
            onClick={() => window.ShippedFeedback?.open()}
          >
            {dict.footer.feedback}
          </button>
        </p>
      </footer>
    </>
  );
}

