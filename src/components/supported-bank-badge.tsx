import { Badge } from "@/components/ui/badge";
import { bankPages, bankPageSection } from "@/i18n/bank-pages";
import type { Locale } from "@/i18n/config";
import { localizedPath } from "@/i18n/locale-path";
import { cn } from "@/lib/utils";

const SUPPORTED_BANKS = [
  { id: "scb", label: "SCB", color: "#4e2e7f" },
  { id: "kbank", label: "KBank", color: "#138f2d" },
  { id: "ktb", label: "KTB", color: "#1ba5e1" },
] as const;

type SupportedBankBadgeProps = {
  bank: (typeof SUPPORTED_BANKS)[number];
  locale: Locale;
  className?: string;
};

function SupportedBankBadge({
  bank,
  locale,
  className,
}: SupportedBankBadgeProps) {
  return (
    <Badge
      variant="secondary"
      className={cn("h-auto gap-1.5 py-1 pl-1 pr-2.5", className)}
      render={
        <a
          href={localizedPath(locale, `/${bankPageSection(bank.id)}`)}
          title={bankPages[locale][bank.id].linkLabel}
        />
      }
    >
      <span
        className="flex size-5 shrink-0 items-center justify-center rounded-sm"
        style={{ backgroundColor: bank.color }}
      >
        <img
          src={`/logos/banks/${bank.id}.svg`}
          alt=""
          width={14}
          height={14}
          className="size-3.5 object-contain"
        />
      </span>
      <span>{bank.label}</span>
    </Badge>
  );
}

export function SupportedBankBadges({
  locale,
  className,
}: {
  locale: Locale;
  className?: string;
}) {
  return (
    <div className={cn("flex justify-center gap-2 flex-wrap", className)}>
      {SUPPORTED_BANKS.map((bank) => (
        <SupportedBankBadge
          key={bank.id}
          bank={bank}
          locale={locale}
        />
      ))}
    </div>
  );
}
