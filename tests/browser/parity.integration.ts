import { cp, mkdtemp, readFile, rm, writeFile } from "node:fs/promises";
import { tmpdir } from "node:os";
import path from "node:path";
import { chromium } from "playwright-core";
import { build, preview } from "vite";
import { expect, it } from "vitest";
import { parseStatement } from "@/lib/parse";

it("matches Node in a real browser across banks, passwords and page limits", async () => {
  const root = path.resolve("tests/browser");
  const outDir = await mkdtemp(path.join(tmpdir(), "statement-browser-"));
  const config = { root, configFile: false as const, publicDir: false as const,
    resolve: { alias: { "@": path.resolve("src") } }, build: { outDir } };
  const expected: Record<string, unknown> = {};
  try {
    await build(config);
    await cp(path.join(root, "fixtures"), path.join(outDir, "fixtures"), { recursive: true });
    for (const dir of ["standard_fonts", "cmaps"]) {
      await cp("node_modules/pdfjs-dist/" + dir, path.join(outDir, "pdfjs", dir), { recursive: true });
    }
    await cp("node_modules/pdfjs-dist/legacy/build/pdf.worker.min.mjs", path.join(outDir, "pdfjs/pdf.worker.min.mjs"));
    for (const name of ["ktb", "kbank", "scb", "locked", "20-pages"]) {
      const data = await readFile(path.join(root, "fixtures", name + ".pdf"));
      const result = await parseStatement(data, "auto", name === "locked" ? "fixture" : undefined);
      expect(result.rows.length).toBeGreaterThan(0);
      expected[name] = result;
    }
    expected["21-pages"] = "TOO_MANY_PAGES";
    await writeFile(path.join(outDir, "expected.json"), JSON.stringify(expected));
    const server = await preview({ ...config, preview: { host: "127.0.0.1", port: 4197, strictPort: true } });
    try {
      const browser = await chromium.launch({ executablePath: process.env.CHROMIUM_PATH });
      try {
        const page = await browser.newPage();
        await page.goto("http://127.0.0.1:4197");
        await page.waitForFunction(() => document.querySelector("pre")?.textContent !== "Running");
        expect(await page.locator("pre").textContent()).toBe("PASS");
        if (process.env.MOBILE_TEST_WINDOW) await new Promise(resolve => setTimeout(resolve, 90000));
      } finally { await browser.close(); }
    } finally { await server.close(); }
  } finally { await rm(outDir, { recursive: true, force: true }); }
}, 150000);
