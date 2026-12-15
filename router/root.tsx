import { Links, Meta, Outlet, Scripts, useLocation } from "react-router";
import { PageBackground } from "@/components/page-background";
import { localeFromPathname } from "@/i18n/locale-path";
import "@fontsource-variable/inter";
import "@fontsource-variable/noto-sans-thai";
import "@/globals.css";

export function Layout({ children }: { children: React.ReactNode }) {
  const { pathname } = useLocation();
  return (
    <html lang={localeFromPathname(pathname)} className="h-full antialiased">
      <head><meta charSet="utf-8" /><meta name="viewport" content="width=device-width, initial-scale=1" /><Meta /><Links />
        <link rel="icon" href="/favicon.ico" sizes="48x48" />
        <link rel="icon" href="/favicon.svg" type="image/svg+xml" />
        <link rel="apple-touch-icon" href="/apple-touch-icon.png" />
        <script async src="https://pagead2.googlesyndication.com/pagead/js/adsbygoogle.js?client=ca-pub-8401385083215890" crossOrigin="anonymous" />
        {/* Opened from the footer. The app is light-only, so don't let the widget follow the OS theme. */}
        <script src="https://shipped.tools/feedback-widget.js" data-widget="ymjxP8ZNYpNw" data-launcher="none" data-theme="light" defer /></head>
      <body className="relative min-h-full flex flex-col bg-background text-foreground">
        <PageBackground />{children}<Scripts />
      </body>
    </html>
  );
}
export default function Root() { return <Outlet />; }
