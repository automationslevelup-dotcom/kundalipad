import type { Metadata, Viewport } from "next";
import type { ReactNode } from "react";
import "@fontsource/playfair-display/600.css";
import "@fontsource/poppins/400.css";
import "@fontsource/poppins/500.css";
import "@fontsource/poppins/600.css";
import "./globals.css";
import { Analytics } from "@/components/Analytics";
import { Footer } from "@/components/Footer";
import { LangProvider } from "@/components/Lang";
import { Navbar } from "@/components/Navbar";
import { SITE } from "@/content/site";

export const metadata: Metadata = {
  metadataBase: new URL(SITE.url),
  title: { default: "KundaliPad: prescription software for Vedic astrologers", template: "%s | KundaliPad" },
  description: SITE.description,
  openGraph: { siteName: SITE.name, type: "website", locale: "en_IN" },
  twitter: { card: "summary_large_image" },
};
export const viewport: Viewport = { themeColor: "#3a1210" };

export default function RootLayout({ children }: { children: ReactNode }) {
  return (
    <html lang="en">
      <body>
        <a href="#main" className="sr-only z-[60] rounded bg-gold p-3 focus:not-sr-only focus:fixed focus:top-2 focus:left-2">Skip to content</a>
        <LangProvider>
          <Navbar />
          <main id="main">{children}</main>
          <Footer />
        </LangProvider>
        <Analytics />
      </body>
    </html>
  );
}
