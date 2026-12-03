import { writeFile } from "node:fs/promises";

const origin = "https://thaistatement.com";
const locales = ["en", "th"];
const entries = ["", "/privacy", "/terms"].flatMap(path => {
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
