import type { BankId, StatementRow } from "@/lib/parse/types";

export type BankPage = {
  metaTitle: string;
  metaDescription: string;
  /** Short link text, used in the footer, breadcrumb and cross-links. */
  linkLabel: string;
  title: string;
  subtitle: string;
  steps: string[];
  officialLinkLabel: string;
  password: string;
  layout: string[];
  faq: { question: string; answer: string }[];
};

export type BankPages = Record<BankId, BankPage>;

export type BankSample = {
  headers: string[];
  /** Statement lines as the bank prints them. Made-up data. */
  printed: string[][];
  /** What the parser returns for those lines. Checked in tests/i18n/bank-pages.test.ts. */
  converted: StatementRow[];
};
