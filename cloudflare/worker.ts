import { defaultLocale, isLocale } from "../src/i18n/config";

export default {
  async fetch(request: Request, env: { ASSETS: { fetch(request: Request): Promise<Response> } }) {
    const url = new URL(request.url);
    const navigation = request.method === "GET" || request.method === "HEAD";
    if (navigation && ["/", "/privacy", "/terms"].includes(url.pathname)) {
      const savedLocale = request.headers.get("Cookie")?.match(/(?:^|;\s*)NEXT_LOCALE=([^;]*)/)?.[1];
      const prefersThai = request.headers.get("Accept-Language")?.split(",").some(
        (language) => /^th(?:-|\s*(?:;|$))/i.test(language.trim()),
      );
      const locale = savedLocale && isLocale(savedLocale) ? savedLocale : prefersThai ? "th" : defaultLocale;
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

    const asset = await env.ASSETS.fetch(request);
    const response = new Response(asset.body, asset);
    response.headers.set("X-Frame-Options", "DENY");
    response.headers.set("X-Content-Type-Options", "nosniff");
    response.headers.set("Referrer-Policy", "strict-origin-when-cross-origin");
    response.headers.set("Permissions-Policy", "camera=(), microphone=(), geolocation=()");
    response.headers.set("Content-Security-Policy", "frame-ancestors 'none'; base-uri 'self'; form-action 'self'");
    return response;
  },
};
