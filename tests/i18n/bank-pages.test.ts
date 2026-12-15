import { describe, expect, it } from "vitest";
import { bankIds } from "@/i18n/bank-pages";
import { bankSamples } from "@/i18n/bank-pages/samples";
import { parseKbank } from "@/lib/parse/banks/kbank";
import { parseKtb } from "@/lib/parse/banks/ktb";
import { parseScb } from "@/lib/parse/banks/scb";
import type { TextItem } from "@/lib/parse/types";

const parsers = { scb: parseScb, kbank: parseKbank, ktb: parseKtb };

/** Header and value x positions, taken from the bank layouts in tests/parse. */
const columns = {
  scb: { header: [36, 65, 91, 122, 210, 327, 469], value: [30, 65, 95, 126, 230, 356, 394] },
  kbank: { header: [74, 101, 153, 213, 286, 358, 455], value: [68, 101, 123, 234, 303, 333, 404] },
  ktb: { header: [40, 82, 210, 342, 417, 492, 536], value: [40, 82, 210, 349, 420, 484, 545] },
};

const raisedHeadings = new Set(["เวลา", "ยอดคงเหลือ"]);

describe("bank page samples", () => {
  it.each(bankIds)("%s: the converted table is what the parser returns", (bank) => {
    const { headers, printed, converted } = bankSamples[bank];
    const items: TextItem[] = [headers, ...printed].flatMap((cells, line) =>
      cells.flatMap((str, i) =>
        str
          ? [{
              str,
              x: columns[bank][line === 0 ? "header" : "value"][i],
              // KBank prints these two headings on a line above the others.
              y: 600 - line * 20 + (line === 0 && raisedHeadings.has(str) ? 15 : 0),
              page: 1,
            }]
          : [],
      ),
    );
    expect(parsers[bank](items).rows).toEqual(converted);
  });
});
