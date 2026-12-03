import { extractTextItems } from "./pdf-extract";
import { parseStatementItems, type BankHint } from "./parse-items";

export async function parseStatement(buffer: Buffer, bankHint: BankHint = "auto", password?: string) {
  return parseStatementItems(await extractTextItems(buffer, undefined, password), bankHint);
}

export type { BankHint } from "./parse-items";
export { detectBank } from "./detect-bank";
export { ParseError } from "./types";
export type { BankId, ParserResult, StatementRow } from "./types";
