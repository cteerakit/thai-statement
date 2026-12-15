import type { BankId } from "@/lib/parse/types";

// react-router.config.ts loads this file without the "@/" alias: keep its imports type-only.
export const bankIds = ["scb", "kbank", "ktb"] as const satisfies readonly BankId[];

export function bankPageSection(bank: BankId): string {
  return `${bank}-statement-to-excel`;
}

export function bankFromSection(section: string | undefined): BankId | undefined {
  return bankIds.find((bank) => bankPageSection(bank) === section);
}
