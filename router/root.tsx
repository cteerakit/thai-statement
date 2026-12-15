import { useEffect } from "react";
import { Links, Meta, Outlet, Scripts, useLocation } from "react-router";
import { PageBackground } from "@/components/page-background";
import { localeFromPathname } from "@/i18n/locale-path";
import { fontFaceCss, preloadedFonts } from "@/lib/fonts";
import { themeInitScript } from "@/lib/theme";
import "@/globals.css";

const ADSENSE_CLIENT = "ca-pub-8401385083215890";

export function Layout({ children }: { children: React.ReactNode }) {
  const { pathname } = useLocation();
  // The Worker serves this page at any unknown URL, where hydration would not match the
  // route. It needs no JavaScript, so it ships without the app, ads or feedback scripts.
  const isNotFoundPage = /\/not-found\/?$/.test(pathname);
  return (
    <html lang={localeFromPathname(pathname)} className="h-full antialiased" suppressHydrationWarning>
      <head><meta charSet="utf-8" /><meta name="viewport" content="width=device-width, initial-scale=1" />
        <script dangerouslySetInnerHTML={{ __html: themeInitScript }} />
        {preloadedFonts.map((href) => (
          <link key={href} rel="preload" href={href} as="font" type="font/woff2" crossOrigin="anonymous" />
        ))}
        <style dangerouslySetInnerHTML={{ __html: fontFaceCss }} />
        <Meta /><Links />
        <link rel="icon" href="/favicon.ico" sizes="48x48" />
        <link rel="icon" href="/favicon.svg" type="image/svg+xml" />
        <link rel="apple-touch-icon" href="/apple-touch-icon.png" />
        <meta name="google-adsense-account" content={ADSENSE_CLIENT} />
        {/* Opened from the footer. With no data-theme, the widget follows the page's dark class. */}
        {!isNotFoundPage && <script src="https://shipped.tools/feedback-widget.js" data-widget="ymjxP8ZNYpNw" data-launcher="none" defer />}</head>
      <body className="relative min-h-full flex flex-col bg-background text-foreground">
        <PageBackground />{children}{!isNotFoundPage && <Scripts />}
      </body>
    </html>
  );
}

/** Ads wait for the page to finish loading so they do not compete with the converter. */
function useAdSense() {
  useEffect(() => {
    const load = () => {
      const script = document.createElement("script");
      script.src = `https://pagead2.googlesyndication.com/pagead/js/adsbygoogle.js?client=${ADSENSE_CLIENT}`;
      script.async = true;
      script.fetchPriority = "low";
      script.crossOrigin = "anonymous";
      document.head.append(script);
    };
    if (document.readyState === "complete") {
      load();
      return;
    }
    window.addEventListener("load", load, { once: true });
    return () => window.removeEventListener("load", load);
  }, []);
}

export default function Root() {
  useAdSense();
  return <Outlet />;
}
