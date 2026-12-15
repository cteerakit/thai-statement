import { bankPages, bankPageSection } from "@/i18n/bank-pages";
import { PRODUCT_NAME } from "@/i18n/brand";
import type { Locale } from "@/i18n/config";
import { localizedPath } from "@/i18n/locale-path";
import type { Dictionary } from "@/i18n/types";
import type { BankId } from "@/lib/parse/types";

export const SITE_ORIGIN = "https://thaistatement.com";

export function homeStructuredData(locale: Locale, dict: Dictionary) {
  return {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "WebSite",
        "@id": `${SITE_ORIGIN}/#website`,
        name: PRODUCT_NAME,
        url: `${SITE_ORIGIN}/`,
        inLanguage: ["en", "th"],
      },
      {
        "@type": "WebApplication",
        "@id": `${SITE_ORIGIN}/#app`,
        name: PRODUCT_NAME,
        url: SITE_ORIGIN + localizedPath(locale, "/"),
        description: dict.meta.description,
        inLanguage: locale,
        applicationCategory: "FinanceApplication",
        operatingSystem: "Any",
        isAccessibleForFree: true,
        offers: { "@type": "Offer", price: 0, priceCurrency: "THB" },
      },
    ],
  };
}

export function bankStructuredData(locale: Locale, dict: Dictionary, bank: BankId) {
  const trail = [
    { name: dict.bankPage.home, path: "/" },
    { name: bankPages[locale][bank].linkLabel, path: `/${bankPageSection(bank)}` },
  ];
  return {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: trail.map(({ name, path }, index) => ({
      "@type": "ListItem",
      position: index + 1,
      name,
      item: SITE_ORIGIN + localizedPath(locale, path),
    })),
  };
}
