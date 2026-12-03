import { MAX_PAGES } from "../limits";
import { readPdfItems, pdfErrorFromUnknown } from "./pdf-text";
import type { TextItem } from "./types";
import {
  getPdfjsNodeDocumentOptions,
  getPdfjsNodeDocumentOptionsFallback,
  loadPdfJs,
  type PdfjsDocumentOptions,
} from "./pdfjs-node";

export { getPasswordErrorCode } from "./pdf-password";

async function openPdfDocument(
  pdfjs: Awaited<ReturnType<typeof loadPdfJs>>,
  buffer: Buffer,
  password: string | undefined,
  docOptions: PdfjsDocumentOptions | ReturnType<typeof getPdfjsNodeDocumentOptionsFallback>,
) {
  const loadingTask = pdfjs.getDocument({
    data: Uint8Array.from(buffer),
    ...docOptions,
    ...(password ? { password } : {}),
  });
  return loadingTask.promise;
}

export async function extractTextItems(
  buffer: Buffer,
  maxPages = MAX_PAGES,
  password?: string,
): Promise<TextItem[]> {
  const pdfjs = await loadPdfJs();

  let pdf;
  try {
    pdf = await openPdfDocument(pdfjs, buffer, password, getPdfjsNodeDocumentOptions());
  } catch (firstErr) {
    try {
      pdf = await openPdfDocument(
        pdfjs,
        buffer,
        password,
        getPdfjsNodeDocumentOptionsFallback(),
      );
    } catch (secondErr) {
      throw pdfErrorFromUnknown(secondErr, "open (with and without bundled fonts)");
    }
    console.warn(
      "PDF opened with fallback font options:",
      firstErr instanceof Error ? firstErr.message : firstErr,
    );
  }

  try {
    return await readPdfItems(pdf, maxPages);
  } finally {
    await pdf.destroy();
  }
}

export { itemsToPlainText } from "./pdf-text";
