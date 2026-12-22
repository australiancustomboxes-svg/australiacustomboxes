import type { Metadata, Viewport } from "next";
import Script from "next/script";
import {
  Geist,
  Geist_Mono,
  Archivo,
  Figtree,
  Libre_Franklin,
  Plus_Jakarta_Sans,
} from "next/font/google";
import { siteConfig } from "@/config/site";
import { Header } from "@/components/header";
import { Footer } from "@/components/Footer";
import { MobileBottomNav } from "@/components/navigation/MobileBottomNav";
import { FloatingContactTabs } from "@/components/shared/FloatingContactTabs";
import "./globals.css";

const GTM_ID = "GTM-KGPKR25N";
const CLARITY_ID = "ztmrs4t3ij";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

const archivo = Archivo({
  variable: "--font-archivo",
  subsets: ["latin"],
  weight: ["400", "600", "700", "800", "900"],
  display: "swap",
});

const figtree = Figtree({
  variable: "--font-figtree",
  subsets: ["latin"],
  weight: ["300", "400", "500", "600", "700"],
  style: ["normal", "italic"],
  display: "swap",
});

const libreFranklin = Libre_Franklin({
  variable: "--font-libre-franklin",
  subsets: ["latin"],
  weight: ["300", "400", "500", "600", "700"],
  style: ["normal", "italic"],
  display: "swap",
});

const plusJakartaSans = Plus_Jakarta_Sans({
  variable: "--font-plus-jakarta-sans",
  subsets: ["latin"],
  weight: ["500", "600", "700", "800"],
  display: "swap",
});

export const viewport: Viewport = {
  themeColor: "#ffffff",
  width: "device-width",
  initialScale: 1,
};

export const metadata: Metadata = {
  metadataBase: new URL(siteConfig.url),
  title: {
    default: siteConfig.name,
    template: `%s | ${siteConfig.name}`,
  },
  description: siteConfig.description,
  keywords: [
    "Australia custom boxes",
    "custom packaging Australia",
    "mailer boxes",
    "printed shipping boxes",
    "eco-friendly packaging Sydney",
    "custom box manufacturer",
  ],
  authors: [{ name: siteConfig.name }],
  creator: siteConfig.name,
  referrer: "strict-origin-when-cross-origin",
  icons: {
    icon: [
      { url: "/favicon.png", type: "image/png" },
      { url: "/icon.png", type: "image/png" },
    ],
    shortcut: "/favicon.png",
    apple: "/apple-icon.png",
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-video-preview": -1,
      "max-image-preview": "large",
      "max-snippet": -1,
    },
  },
  openGraph: {
    type: "website",
    locale: "en_AU",
    url: siteConfig.url,
    title: siteConfig.name,
    description: siteConfig.description,
    siteName: siteConfig.name,
    images: [
      {
        url: siteConfig.ogImage,
        width: 1200,
        height: 630,
        alt: siteConfig.name,
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: siteConfig.name,
    description: siteConfig.description,
    images: [siteConfig.ogImage],
  },
  other: {
    "format-detection": "telephone=no",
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
      suppressHydrationWarning
      className={`${geistSans.variable} ${geistMono.variable} ${archivo.variable} ${figtree.variable} ${libreFranklin.variable} ${plusJakartaSans.variable} h-full antialiased`}
    >
      <body className="min-h-full flex flex-col" suppressHydrationWarning>
        {/* Keep *.vercel.app copies out of search: noindex everywhere, and send the
            production alias to the real domain (vercel.json redirects don't reach static pages). */}
        <Script id="vercel-host-guard" strategy="beforeInteractive">
          {`(function(){var h=location.hostname;if(!/\\.vercel\\.app$/.test(h))return;var m=document.createElement('meta');m.name='robots';m.content='noindex, nofollow';document.head.appendChild(m);if(h==='australiacustomboxes.vercel.app'){location.replace('https://www.australiancustomboxes.com.au'+location.pathname+location.search+location.hash);}})();`}
        </Script>
        {/* Google Tag Manager — beforeInteractive scripts are injected into the initial HTML <head> */}
        <Script id="gtm-init" strategy="beforeInteractive">
          {`window.dataLayer=window.dataLayer||[];function gtag(){dataLayer.push(arguments);}gtag('js',new Date());dataLayer.push({'gtm.start':new Date().getTime(),event:'gtm.js'});`}
        </Script>
        <Script
          id="gtm-loader"
          strategy="beforeInteractive"
          src={`https://www.googletagmanager.com/gtm.js?id=${GTM_ID}`}
        />
        {/* Microsoft Clarity */}
        <Script id="ms-clarity" strategy="afterInteractive">
          {`(function(c,l,a,r,i,t,y){c[a]=c[a]||function(){(c[a].q=c[a].q||[]).push(arguments)};t=l.createElement(r);t.async=1;t.src="https://www.clarity.ms/tag/"+i;y=l.getElementsByTagName(r)[0];y.parentNode.insertBefore(t,y);})(window,document,"clarity","script","${CLARITY_ID}");`}
        </Script>
        {/* Google Tag Manager (noscript) */}
        <noscript>
          <iframe
            src={`https://www.googletagmanager.com/ns.html?id=${GTM_ID}`}
            height="0"
            width="0"
            style={{ display: "none", visibility: "hidden" }}
          />
        </noscript>
        <Header />
        <main className="flex-1">{children}</main>
        <Footer />
        <MobileBottomNav />
        <FloatingContactTabs />
        <Script id="bis-attr-cleanup" strategy="afterInteractive">
          {`(function(){try{var obs=new MutationObserver(function(mutations){for(var i=0;i<mutations.length;i++){var m=mutations[i];if(m.type==='attributes'&&m.attributeName&&m.attributeName.indexOf('bis_')===0){m.target.removeAttribute(m.attributeName);}}});obs.observe(document.documentElement,{attributes:true,subtree:true,attributeFilter:['bis_skin_checked','bis_register']});window.addEventListener('load',function(){setTimeout(function(){obs.disconnect();},2500);});}catch(e){}})();`}
        </Script>
      </body>
    </html>
  );
}
