import type { Metadata, Viewport } from "next";
import { Plus_Jakarta_Sans } from "next/font/google";
import Script from "next/script";
import { Header } from "@/components/shared/Header";
import { Footer } from "@/components/shared/Footer";
import { Preloader } from "@/components/shared/Preloader";
import { WhatsAppFloat } from "@/components/shared/WhatsAppFloat";
import { RevealOnScroll } from "@/components/shared/RevealOnScroll";
import { ThemeScript } from "@/components/shared/ThemeScript";
import { siteConfig } from "@/config/site";
import { buildMetadata } from "@/lib/seo";
import {
  organizationSchema,
  localBusinessSchema,
  websiteSchema,
} from "@/lib/structured-data";
import "./globals.css";

const jakarta = Plus_Jakarta_Sans({
  subsets: ["latin"],
  display: "swap",
  weight: ["400", "500", "600", "700", "800"],
  variable: "--font-jakarta",
});

export const metadata: Metadata = buildMetadata();

export const viewport: Viewport = {
  themeColor: siteConfig.themeColor,
  width: "device-width",
  initialScale: 1,
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  const orgSchema = organizationSchema();
  const businessSchema = localBusinessSchema();
  const siteSchema = websiteSchema();

  return (
    <html
      lang={siteConfig.language}
      className={`${jakarta.variable} h-full antialiased`}
      suppressHydrationWarning
    >
      <head>
        <ThemeScript />
      </head>
      <body
        className="min-h-full flex flex-col"
        style={{ fontFamily: "var(--font-jakarta), sans-serif" }}
      >
        <Preloader />
        <div className="scroll-progress" aria-hidden="true" />
        <Header />
        <main className="flex-1">{children}</main>
        <Footer />
        <WhatsAppFloat />
        <RevealOnScroll />

        {/* JSON-LD structured data — dirender di HTML awal (bukan via JS)
            supaya langsung terbaca crawler. `<` di-escape demi keamanan. */}
        {[orgSchema, businessSchema, siteSchema].map((schema, i) => (
          <script
            key={i}
            type="application/ld+json"
            dangerouslySetInnerHTML={{
              __html: JSON.stringify(schema).replace(/</g, "\\u003c"),
            }}
          />
        ))}

        {/* Google Analytics — hanya inject jika GA_ID diset di env */}
        {siteConfig.gaId && (
          <>
            <Script
              src={`https://www.googletagmanager.com/gtag/js?id=${siteConfig.gaId}`}
              strategy="afterInteractive"
            />
            <Script id="ga-init" strategy="afterInteractive">
              {`window.dataLayer=window.dataLayer||[];function gtag(){dataLayer.push(arguments)}gtag('js',new Date());gtag('config','${siteConfig.gaId}');`}
            </Script>
          </>
        )}
      </body>
    </html>
  );
}
