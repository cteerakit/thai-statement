import { cp, mkdir } from "node:fs/promises";
const target = "public/pdfjs";
await mkdir(target, { recursive: true });
for (const dir of ["standard_fonts", "cmaps"]) {
  await cp("node_modules/pdfjs-dist/" + dir, target + "/" + dir, { recursive: true });
}
await cp("node_modules/pdfjs-dist/legacy/build/pdf.worker.min.mjs", target + "/pdf.worker.min.mjs");
