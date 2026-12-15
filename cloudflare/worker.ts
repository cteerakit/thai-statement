import { defaultLocale, isLocale } from "../src/i18n/config";

function preferredLocale(request: Request) {
  const savedLocale = request.headers.get("Cookie")?.match(/(?:^|;\s*)NEXT_LOCALE=([^;]*)/)?.[1];
  const prefersThai = request.headers.get("Accept-Language")?.split(",").some(
    (language) => /^th(?:-|\s*(?:;|$))/i.test(language.trim()),
  );
  return savedLocale && isLocale(savedLocale) ? savedLocale : prefersThai ? "th" : defaultLocale;
}

export default {
  async fetch(request: Request, env: { ASSETS: { fetch(request: Request): Promise<Response> } }) {
    const url = new URL(request.url);
    const navigation = request.method === "GET" || request.method === "HEAD";
    if (navigation && ["/", "/privacy", "/terms"].includes(url.pathname)) {
      const locale = preferredLocale(request);
      url.pathname = "/" + locale + (url.pathname === "/" ? "" : url.pathname);
      return new Response(null, {
        status: 307,
        headers: {
          Location: url.href,
          "Cache-Control": "private, no-store",
          Vary: "Cookie, Accept-Language",
        },
      });
    }

    let asset = await env.ASSETS.fetch(request);
    const [firstSegment, lastSegment] = [url.pathname.split("/")[1], url.pathname.split("/").at(-1)!];
    const isNotFoundPage = /^\/[^/]+\/not-found$/.test(url.pathname);
    // Missing files keep an empty 404. Missing pages get the prerendered 404 page.
    const notFound = navigation && (isNotFoundPage || (asset.status === 404 && !lastSegment.includes(".")));
    if (notFound) {
      const locale = isLocale(firstSegment) ? firstSegment : preferredLocale(request);
      asset = await env.ASSETS.fetch(new Request(new URL(`/${locale}/not-found`, url), { method: request.method }));
    }
    const response = new Response(asset.body, notFound ? { status: 404, headers: asset.headers } : asset);
    if (notFound) {
      response.headers.set("Cache-Control", "private, no-store");
      response.headers.delete("ETag");
    }
    // Vite puts a content hash in these names, so fonts and scripts never need revalidating.
    if ((asset.ok || asset.status === 304) && url.pathname.startsWith("/assets/")) {
      response.headers.set("Cache-Control", "public, max-age=31536000, immutable");
    }
    response.headers.set("X-Frame-Options", "DENY");
    response.headers.set("X-Content-Type-Options", "nosniff");
    response.headers.set("Referrer-Policy", "strict-origin-when-cross-origin");
    response.headers.set("Permissions-Policy", "camera=(), microphone=(), geolocation=()");
    response.headers.set("Content-Security-Policy", "frame-ancestors 'none'; base-uri 'self'; form-action 'self'");
    return response;
  },
};
