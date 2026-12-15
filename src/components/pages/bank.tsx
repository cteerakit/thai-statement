import type { ReactNode } from "react";
import { ConverterCard } from "@/components/converter-card";
import { StatementPreview } from "@/components/statement-preview";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import {
  bankIds,
  bankPages,
  bankPageSection,
  officialStatementUrls,
} from "@/i18n/bank-pages";
import { bankSamples } from "@/i18n/bank-pages/samples";
import type { Locale } from "@/i18n/config";
import { localizedPath } from "@/i18n/locale-path";
import type { Dictionary } from "@/i18n/types";
import type { BankId } from "@/lib/parse/types";

const linkClass = "underline underline-offset-3 hover:text-foreground";

export function BankContent({
  bank,
  dict,
  locale,
}: {
  bank: BankId;
  dict: Dictionary;
  locale: Locale;
}) {
  const t = dict.bankPage;
  const page = bankPages[locale][bank];
  const sample = bankSamples[bank];

  return (
    <div className="mx-auto max-w-3xl space-y-12 px-4 pb-16 pt-6">
      <nav aria-label={t.breadcrumb} className="text-sm text-muted-foreground">
        <ol className="flex flex-wrap items-center gap-2 [&>li+li]:before:mr-2 [&>li+li]:before:content-['/'/'']">
          <li>
            <a href={localizedPath(locale, "/")} className={linkClass}>
              {t.home}
            </a>
          </li>
          <li>
            <a
              href={localizedPath(locale, `/${bankPageSection(bank)}`)}
              aria-current="page"
              className="font-medium text-foreground"
            >
              {page.linkLabel}
            </a>
          </li>
        </ol>
      </nav>

      <div className="space-y-4 text-center">
        <h1 className="text-balance text-3xl font-semibold tracking-tight sm:text-4xl">
          {page.title}
        </h1>
        <p className="mx-auto max-w-xl text-pretty text-lg leading-relaxed text-muted-foreground">
          {page.subtitle}
        </p>
      </div>

      <ConverterCard dict={dict} defaultFormat="xlsx" />

      <Section title={t.stepsTitle}>
        <ol className="list-decimal space-y-2 pl-6">
          {page.steps.map((step) => (
            <li key={step}>{step}</li>
          ))}
        </ol>
        <p>
          {t.stepsNote}{" "}
          <a href={officialStatementUrls[bank]} className={linkClass}>
            {page.officialLinkLabel}
          </a>
        </p>
      </Section>

      <Section title={t.passwordTitle}>
        <p>{page.password}</p>
        <p>{t.passwordPrivacy}</p>
      </Section>

      <Section title={t.sampleTitle}>
        <p>{t.sampleNote}</p>
        <h3 className="font-medium text-foreground">{t.samplePrinted}</h3>
        <div
          role="region"
          aria-label={t.samplePrinted}
          tabIndex={0}
          className="overflow-x-auto rounded-xl border text-foreground"
        >
          <Table>
            <TableHeader>
              <TableRow>
                {sample.headers.map((header) => (
                  <TableHead key={header}>{header}</TableHead>
                ))}
              </TableRow>
            </TableHeader>
            <TableBody>
              {sample.printed.map((cells, row) => (
                <TableRow key={row}>
                  {cells.map((cell, column) => (
                    <TableCell key={column} className="tabular-nums">
                      {cell}
                    </TableCell>
                  ))}
                </TableRow>
              ))}
            </TableBody>
          </Table>
        </div>
        <h3 className="font-medium text-foreground">{t.sampleConverted}</h3>
        <div className="text-foreground">
          <StatementPreview
            rows={sample.converted}
            dict={dict.preview}
            columnPreset="withdrawal_deposit"
          />
        </div>
      </Section>

      <Section title={t.layoutTitle}>
        <ul className="list-disc space-y-2 pl-6">
          {page.layout.map((note) => (
            <li key={note}>{note}</li>
          ))}
        </ul>
      </Section>

      <Section title={t.faqTitle}>
        {page.faq.map(({ question, answer }) => (
          <div key={question} className="space-y-1">
            <h3 className="font-medium text-foreground">{question}</h3>
            <p>{answer}</p>
          </div>
        ))}
      </Section>

      <Section title={t.otherBanks}>
        <ul className="space-y-2">
          {bankIds
            .filter((id) => id !== bank)
            .map((id) => (
              <li key={id}>
                <a
                  href={localizedPath(locale, `/${bankPageSection(id)}`)}
                  className={linkClass}
                >
                  {bankPages[locale][id].linkLabel}
                </a>
              </li>
            ))}
        </ul>
        <p className="text-sm">{t.independent}</p>
      </Section>
    </div>
  );
}

function Section({ title, children }: { title: string; children: ReactNode }) {
  return (
    <section className="space-y-4 leading-relaxed text-muted-foreground">
      <h2 className="text-2xl font-semibold tracking-tight text-foreground">
        {title}
      </h2>
      {children}
    </section>
  );
}
