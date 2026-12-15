import { readdir, writeFile } from "node:fs/promises";

const origin = "https://thaistatement.com";
const locales = ["en", "th"];
// Every prerendered page except the 404 page, so new pages reach the sitemap on their own.
const pages = (await readdir("build/client/en", { withFileTypes: true }))
  .filter(entry => entry.isDirectory() && entry.name !== "not-found")
  .map(entry => "/" + entry.name)
  .sort();
const entries = ["", ...pages].flatMap(path => {
  const alternates = locales.map(locale =>
    `<xhtml:link rel="alternate" hreflang="${locale}" href="${origin}/${locale}${path}"/>`
  ).join("");
  return locales.map(locale =>
    `<url><loc>${origin}/${locale}${path}</loc>${alternates}</url>`
  );
});
await writeFile("build/client/sitemap.xml", `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9" xmlns:xhtml="http://www.w3.org/1999/xhtml">
${entries.join("\n")}
</urlset>
`);
await writeFile("build/client/robots.txt", `User-agent: *
Allow: /
Sitemap: ${origin}/sitemap.xml
`);
