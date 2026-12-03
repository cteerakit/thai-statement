import { getDocument, GlobalWorkerOptions } from "pdfjs-dist/legacy/build/pdf.mjs";
import { MAX_FILE_BYTES, MAX_PAGES, MAX_PASSWORD_LENGTH } from "../limits";
import { parseStatementItems, type BankHint } from "./parse-items";
import { pdfErrorFromUnknown, readPdfItems } from "./pdf-text";
import { ParseError } from "./types";

export async function parseBrowserStatement(file: Blob, bankHint: BankHint = "auto", password?: string) {
  if (file.size > MAX_FILE_BYTES) throw new ParseError("File exceeds 10 MB limit.", "FILE_TOO_LARGE");
  if (password && password.length > MAX_PASSWORD_LENGTH) {
    throw new ParseError("PDF password is too long.", "PDF_PASSWORD_INVALID");
  }
  const bytes = new Uint8Array(await file.arrayBuffer());
  if (String.fromCharCode(...bytes.subarray(0, 5)) !== "%PDF-") {
    throw new ParseError("Only PDF files are supported.", "INVALID_PDF");
  }
  const assets = new URL("/pdfjs/", location.origin);
  GlobalWorkerOptions.workerSrc = new URL("pdf.worker.min.mjs", assets).href;
  const task = getDocument({
    data: bytes,
    password,
    standardFontDataUrl: new URL("standard_fonts/", assets).href,
    cMapUrl: new URL("cmaps/", assets).href,
    cMapPacked: true,
    useSystemFonts: false,
    useWasm: false,
  });
  try {
    const pdf = await task.promise.catch((error) => { throw pdfErrorFromUnknown(error, "open"); });
    return parseStatementItems(await readPdfItems(pdf, MAX_PAGES), bankHint);
  } finally {
    await task.destroy();
  }
}
