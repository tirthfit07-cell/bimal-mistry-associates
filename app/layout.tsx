import type { Metadata } from "next";
import { Inter, Playfair_Display } from "next/font/google";
import { SiteFooter } from "@/components/layout/SiteFooter";
import { SiteHeader } from "@/components/layout/SiteHeader";
import { JsonLd } from "@/components/seo/JsonLd";
import { firmDetails, getContent } from "@/content/site";
import { getBaseUrl } from "@/lib/metadata";
import "./globals.css";

const inter = Inter({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  variable: "--font-inter",
  display: "swap",
});

const playfair = Playfair_Display({
  subsets: ["latin"],
  weight: ["500", "600", "700"],
  variable: "--font-playfair",
  display: "swap",
});

const content = getContent("en");

export const metadata: Metadata = {
  metadataBase: new URL(getBaseUrl()),
  title: {
    default: content.seo.defaultTitle,
    template: content.seo.titleTemplate,
  },
  description: content.seo.defaultDescription,
  openGraph: {
    title: content.seo.defaultTitle,
    description: content.seo.defaultDescription,
    siteName: firmDetails.name,
    locale: "en_IN",
    type: "website",
    images: [
      {
        url: "/og-image.png",
        width: 1200,
        height: 630,
        alt: `${firmDetails.name} — Taxation, Accounting & Financial Compliance`,
      },
    ],
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${inter.variable} ${playfair.variable}`}
      suppressHydrationWarning
    >
      <body className="flex min-h-screen flex-col bg-[#FFFFFF] text-[#1A1A1A]">
        <JsonLd />
        <SiteHeader />
        <main id="main-content" className="flex-1">
          {children}
        </main>
        <SiteFooter />
      </body>
    </html>
  );
}
