import type { Locale } from "@/i18n/config";
import type { BankId } from "@/lib/parse/types";
import { bankPages as en } from "./en";
import { bankPages as th } from "./th";
import type { BankPages } from "./types";

export * from "./banks";

export const bankPages: Record<Locale, BankPages> = { en, th };

/** Each bank's own page about requesting a statement. */
export const officialStatementUrls: Record<BankId, string> = {
  scb: "https://www.scb.co.th/th/personal-banking/stories/tips-for-you/statement-request.html",
  kbank: "https://www.kasikornbank.com/th/kplus/instruction/statement",
  ktb: "https://krungthai.com/th/content/personal/krungthai-next/faq",
};
