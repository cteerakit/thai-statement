import { Links, Meta, Outlet, Scripts, useLocation } from "react-router";
import { PageBackground } from "@/components/page-background";
import { localeFromPathname } from "@/i18n/locale-path";
import "@/globals.css";

export function Layout({ children }: { children: React.ReactNode }) {
  const { pathname } = useLocation();
  return (
    <html lang={localeFromPathname(pathname)} className="h-full antialiased">
      <head><meta charSet="utf-8" /><meta name="viewport" content="width=device-width, initial-scale=1" /><Meta /><Links />
        <link rel="icon" href="/favicon.ico" sizes="48x48" />
        <link rel="icon" href="/favicon.svg" type="image/svg+xml" />
        <link rel="apple-touch-icon" href="/apple-touch-icon.png" />
        <script async src="https://pagead2.googlesyndication.com/pagead/js/adsbygoogle.js?client=ca-pub-8401385083215890" crossOrigin="anonymous" /></head>
      <body className="relative min-h-full flex flex-col bg-background text-foreground">
        <PageBackground />{children}<Scripts />
      </body>
    </html>
  );
}
export default function Root() { return <Outlet />; }
