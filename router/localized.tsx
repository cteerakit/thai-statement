import { useLocation, useParams } from "react-router";
import { dictionary as en } from "@/i18n/dictionaries/en";
import { dictionary as th } from "@/i18n/dictionaries/th";
import { isLocale, locales, defaultLocale } from "@/i18n/config";
import { localizedPath } from "@/i18n/locale-path";
import { SiteHeader } from "@/components/site-header";
import { HomeContent } from "@/components/pages/home";
import { PrivacyContent } from "@/components/pages/privacy";
import { TermsContent } from "@/components/pages/terms";

export default function LocalizedPage() {
  const { locale, section } = useParams();
  const { pathname } = useLocation();
  if (!locale || !isLocale(locale) || (section !== undefined && section !== "privacy" && section !== "terms")) {
    throw new Response("Not found", { status: 404 });
  }
  const dict = locale === "th" ? th : en;
  const path = section ? "/" + section : "/";
  const origin = "https://thaistatement.com";
  const title = section ? dict[section].title : dict.meta.title;
  const description = section ? dict[section].metaDescription : dict.meta.description;
  return (
    <>
      <title>{title}</title>
      <meta name="description" content={description} />
      <link rel="canonical" href={origin + localizedPath(locale, path)} />
      {locales.map(language => (
        <link key={language} rel="alternate" hrefLang={language} href={origin + localizedPath(language, path)} />
      ))}
      <link rel="alternate" hrefLang="x-default" href={origin + localizedPath(defaultLocale, path)} />
      <SiteHeader locale={locale} pathname={pathname} dict={dict.nav} />
      <main className="flex-1">
        {section === "privacy" ? <PrivacyContent dict={dict} /> :
          section === "terms" ? <TermsContent dict={dict} /> : <HomeContent key={locale} dict={dict} />}
      </main>
      <footer className="border-t border-border/40 py-8 text-center text-sm text-muted-foreground">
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
          <a
            href="https://thaistatement.featurebase.app/"
            className="underline hover:text-foreground"
            target="_blank"
            rel="noopener noreferrer"
          >
            {dict.footer.feedback}
          </a>
        </p>
      </footer>
    </>
  );
}

