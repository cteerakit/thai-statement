import { parseBrowserStatement } from "../../src/lib/parse/browser";

const output = document.querySelector("pre");
try {
  const reference = await (await fetch("./expected.json")).json();
  for (const name of ["scb", "kbank", "ktb", "locked", "20-pages", "21-pages"]) {
    let file = await (await fetch("./fixtures/" + name + ".pdf")).blob();
    if (name === "20-pages") {
      file = new Blob([file, new Uint8Array(10 * 1024 * 1024 - file.size).fill(32)]);
    }
    for (const password of name === "locked" ? [undefined, "wrong", "fixture"] : [undefined]) {
      let result;
      try {
        result = await parseBrowserStatement(file, "auto", password);
      } catch (error) {
        result = error.code || String(error);
      }
      const expected = name === "locked" && password !== "fixture"
        ? password ? "PDF_PASSWORD_INVALID" : "PDF_PASSWORD_REQUIRED"
        : reference[name];
      if (JSON.stringify(result) !== JSON.stringify(expected)) throw Error(name + " mismatch");
    }
  }
  output.textContent = "PASS";
} catch (error) {
  output.textContent = "FAIL " + error;
}
