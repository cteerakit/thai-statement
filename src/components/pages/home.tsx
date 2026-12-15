import { ConverterCard } from "@/components/converter-card";
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";
import { Card, CardContent } from "@/components/ui/card";
import { SupportedBankBadges } from "@/components/supported-bank-badge";
import type { Locale } from "@/i18n/config";
import type { Dictionary } from "@/i18n/types";

export function HomeContent({ dict, locale }: { dict: Dictionary; locale: Locale }) {
  return (
    <div className="mx-auto max-w-3xl space-y-14 px-4 pb-16 pt-14 sm:pt-20">
      <section className="space-y-6 text-center">
        <div className="space-y-4">
          <h1 className="text-balance text-3xl font-semibold tracking-tight sm:text-4xl md:text-[2.75rem] md:leading-[1.15]">
            {dict.home.title}
          </h1>
          <p className="mx-auto max-w-xl text-pretty text-lg leading-relaxed text-muted-foreground">
            {dict.home.subtitle}
          </p>
        </div>
        <div className="space-y-3 pt-1">
          <p className="text-xs font-medium uppercase tracking-widest text-muted-foreground/80">
            {dict.home.supportedBanks}
          </p>
          <SupportedBankBadges locale={locale} />
        </div>
      </section>

      <ConverterCard dict={dict} />

      <section className="grid gap-4 text-sm sm:grid-cols-3">
        <FeatureCard
          title={dict.home.featurePrivateTitle}
          body={dict.home.featurePrivateBody}
        />
        <FeatureCard
          title={dict.home.featureColumnsTitle}
          body={dict.home.featureColumnsBody}
        />
        <FeatureCard
          title={dict.home.featureBanksTitle}
          body={dict.home.featureBanksBody}
        />
      </section>

      <section className="flex flex-col gap-6">
        <h2 className="text-center text-2xl font-semibold tracking-tight">
          {dict.home.faqTitle}
        </h2>
        <Card className="border-border/60 bg-card/80 py-1 ring-foreground/8 backdrop-blur-sm">
          <CardContent>
            {/* hiddenUntilFound keeps closed answers in the HTML for crawlers and find-in-page. */}
            <Accordion hiddenUntilFound defaultValue={[0]}>
              {dict.home.faq.map(({ question, answer }, index) => (
                <AccordionItem key={question} value={index}>
                  <AccordionTrigger className="items-center gap-4 py-4 text-base">
                    {question}
                  </AccordionTrigger>
                  <AccordionContent className="pb-4 text-base leading-relaxed text-muted-foreground">
                    <p>{answer}</p>
                  </AccordionContent>
                </AccordionItem>
              ))}
            </Accordion>
          </CardContent>
        </Card>
      </section>
    </div>
  );
}

function FeatureCard({ title, body }: { title: string; body: string }) {
  return (
    <div className="space-y-2 rounded-xl border border-border/50 bg-card/50 p-5 shadow-sm shadow-foreground/[0.02] backdrop-blur-sm">
      <h2 className="font-medium tracking-tight">{title}</h2>
      <p className="leading-relaxed text-muted-foreground">{body}</p>
    </div>
  );
}
