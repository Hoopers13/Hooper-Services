import type { Metadata } from "next";
import Script from "next/script";
import { Inter, Space_Grotesk } from "next/font/google";
import "./globals.css";
import { SITE } from "@/lib/site";
import { Header } from "@/components/header";
import { Footer } from "@/components/footer";
import { StickyCta } from "@/components/sticky-cta";
import { AnnouncementBar } from "@/components/announcement-bar";
import { ScrollToTop } from "@/components/scroll-to-top";
import { AnalyticsEvents } from "@/components/analytics-events";
import { JsonLd } from "@/components/json-ld";
import { organizationSchema } from "@/lib/schema";
import { asset } from "@/lib/media";

const sans = Inter({
  variable: "--font-sans",
  subsets: ["latin"],
  display: "swap",
});

const display = Space_Grotesk({
  variable: "--font-display",
  subsets: ["latin"],
  display: "swap",
  weight: ["500", "600", "700"],
});

export const metadata: Metadata = {
  metadataBase: new URL(SITE.url),
  title: {
    default: `${SITE.name} | Roll-Off Dumpsters, Demolition & Site Work — Brooksville FL`,
    template: `%s | ${SITE.name}`,
  },
  description: SITE.description,
  keywords: [
    "dumpster rental Brooksville FL",
    "roll-off dumpster Spring Hill",
    "demolition contractor Hernando County",
    "construction dumpster Tampa",
    "fill dirt delivery Central Florida",
  ],
  openGraph: {
    type: "website",
    siteName: SITE.name,
    title: `${SITE.name} — Roll-Off Dumpsters & Demolition`,
    description: SITE.description,
    url: SITE.url,
    images: [
      {
        url: asset("/images/home-hoopers-truck-with-rolloff-jobsite.jpg"),
        width: 1600,
        height: 1067,
        alt: "Hoopers Construction Services dumpster on jobsite",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: SITE.name,
    description: SITE.description,
  },
  alternates: { canonical: SITE.url },
  robots: { index: true, follow: true, googleBot: { index: true, follow: true } },
  // Icons are provided by the app/ file conventions: favicon.ico, icon.png,
  // and apple-icon.png. Next.js emits the <link> tags automatically.
};

export default function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en" className={`${sans.variable} ${display.variable} h-full antialiased`}>
      <body className="min-h-full flex flex-col bg-background text-foreground">
        {/* Google Tag Manager */}
        <Script id="gtm-loader" strategy="afterInteractive">
          {`(function(w,d,s,l,i){w[l]=w[l]||[];w[l].push({'gtm.start':
new Date().getTime(),event:'gtm.js'});var f=d.getElementsByTagName(s)[0],
j=d.createElement(s),dl=l!='dataLayer'?'&l='+l:'';j.async=true;j.src=
'https://www.googletagmanager.com/gtm.js?id='+i+dl;f.parentNode.insertBefore(j,f);
})(window,document,'script','dataLayer','GTM-WRWB46XQ');`}
        </Script>
        <noscript>
          <iframe
            src="https://www.googletagmanager.com/ns.html?id=GTM-WRWB46XQ"
            height="0"
            width="0"
            style={{ display: "none", visibility: "hidden" }}
            title="Google Tag Manager"
          />
        </noscript>
        <ScrollToTop />
        <AnnouncementBar />
        <Header />
        <main className="flex-1">{children}</main>
        <Footer />
        <StickyCta />
        <JsonLd data={organizationSchema()} />
        <AnalyticsEvents />
        
        <Script
          src="https://www.googletagmanager.com/gtag/js?id=G-1TB7FJB7P4"
          strategy="afterInteractive"
        />
        <Script id="ga4-init" strategy="afterInteractive">
          {`window.dataLayer = window.dataLayer || [];
function gtag(){dataLayer.push(arguments);}
gtag('js', new Date());
gtag('config', 'G-1TB7FJB7P4');`}
        </Script>
      </body>
    </html>
  );
}
