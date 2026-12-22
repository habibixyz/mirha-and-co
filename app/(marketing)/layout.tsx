import { Analytics } from "@vercel/analytics/react";
import { SpeedInsights } from "@vercel/speed-insights/next";
import Script from "next/script";
import "../globals.css";
import Link from "next/link";
import type { Metadata, Viewport } from "next";
import { Locale, Currency } from "@/lib/globalization";
import { GlobalizationProvider } from "@/components/GlobalizationContext";
import { ThemeProvider } from "@/components/ThemeProvider";
import SiteHeader from "@/components/SiteHeader";
import NewsletterForm from "@/components/NewsletterForm";
import FooterCollabForm from "@/components/FooterCollabForm";
import BeautyAmbientBg from "@/components/BeautyAmbientBg";
import CookieBanner from "@/components/CookieBanner";
import { ChristmasSnowfall } from "@/components/ChristmasVibe";
import BackToTop from "@/components/BackToTop";
import PwaInstallPrompt from "@/components/PwaInstallPrompt";
import MirhaLogoMark from "@/components/MirhaLogoMark";
import dynamic from "next/dynamic";

import ScrollToTopOnNavigate from "@/components/ScrollToTopOnNavigate";
const DashboardPromoModal = dynamic(() => import("@/components/DashboardPromoModal"));
const DussehraVisuals = dynamic(() => import("@/components/DussehraVisuals"));
import {
  DM_Sans,
  Playfair_Display,
  Bebas_Neue,
} from "next/font/google";

// Self-hosted via next/font — eliminates the render-blocking Google Fonts stylesheet
const dmSans = DM_Sans({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  style: ["normal", "italic"],
  display: "swap",
  variable: "--font-dm-sans",
});

const playfairDisplay = Playfair_Display({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700", "800", "900"],
  style: ["normal", "italic"],
  display: "swap",
  variable: "--font-playfair",
});

const bebasNeue = Bebas_Neue({
  subsets: ["latin"],
  weight: ["400"],
  display: "swap",
  variable: "--font-bebas",
});

export const viewport: Viewport = {
  themeColor: [
    { media: "(prefers-color-scheme: light)", color: "#faf7f4" },
    { media: "(prefers-color-scheme: dark)", color: "#121110" },
  ],
};

export async function generateMetadata() {
  return {
    metadataBase: new URL("https://www.mirhaandco.com"),
    alternates: {
      canonical: "./",
    },
    title: "Mirha & Co. — Beauty, Wellness & The Good Life",
    description:
      "Honest reviews, curated finds, and the products worth your money. Evidence-based skincare, wellness, and beauty routines that actually work.",
    icons: {
      icon: "https://azsofabirbgovazlfzvn.supabase.co/storage/v1/object/public/blog-images/mirha-favicon-64.png?v=3",
      apple: "https://azsofabirbgovazlfzvn.supabase.co/storage/v1/object/public/blog-images/mirha-pwa-512.png?v=3",
    },
    verification: {
      google: process.env.NEXT_PUBLIC_GOOGLE_SITE_VERIFICATION || "google-verification-code-here",
    },
    openGraph: {
      title: "Mirha & Co. — Beauty, Wellness & The Good Life",
      description: "Honest reviews, curated finds, and the products worth your money. Evidence-based skincare, wellness, and beauty routines that actually work.",
      url: "https://www.mirhaandco.com",
      siteName: "Mirha & Co.",
      images: [
        {
          url: "https://azsofabirbgovazlfzvn.supabase.co/storage/v1/object/public/blog-images/mirha-og-2026.jpg",
          width: 1200,
          height: 630,
          alt: "Mirha & Co. Skincare and Wellness",
        },
      ],
      locale: "en_IN",
      type: "website",
    },
    twitter: {
      card: "summary_large_image",
      title: "Mirha & Co. — Beauty, Wellness & The Good Life",
      description: "Honest reviews, curated finds, and the products worth your money. Beauty and wellness for women who know what they want.",
      images: ["https://azsofabirbgovazlfzvn.supabase.co/storage/v1/object/public/blog-images/mirha-og-2026.jpg"],
    },
  };
}


export default function RootLayout({
 children,
}: {
 children: React.ReactNode;
}) {
 const locale = "en" as Locale;
 const currency = "INR" as Currency;
 const isRtl = false;
 const siteUrl = "https://www.mirhaandco.com";

  // 🪔 Navratri 2026 — auto-expires Oct 20
  const now = new Date();
  const isNavratri = now >= new Date("2026-10-12T00:00:00+05:30") && now <= new Date("2026-10-20T23:59:59+05:30");

 const structuredData = [
 {
 "@context": "https://schema.org",
 "@type": "Organization",
 name: "Mirha & Co.",
 url: siteUrl,
 logo: "https://azsofabirbgovazlfzvn.supabase.co/storage/v1/object/public/blog-images/mirha-og-2026.jpg",
 sameAs: ["https://www.instagram.com/mirha_andco/", "https://www.linkedin.com/company/mirhaandco/", "https://www.facebook.com/profile.php?id=61597896930950"],
 },
 {
 "@context": "https://schema.org",
 "@type": "WebSite",
 name: "Mirha & Co.",
 url: siteUrl,
 potentialAction: {
 "@type": "SearchAction",
 target: `${siteUrl}/blog?search={search_term_string}`,
 "query-input": "required name=search_term_string",
 },
 },
 {
 "@context": "https://schema.org",
 "@type": "SoftwareApplication",
 name: "Mirha & Co. AI Skincare Assistant",
 applicationCategory: "HealthApplication",
 operatingSystem: "Web",
 url: siteUrl,
 offers: [
 {
 "@type": "Offer",
 name: "Free",
 price: "0",
 priceCurrency: "INR",
 },
 {
 "@type": "Offer",
 name: "Pro",
 price: "199",
 priceCurrency: "INR",
 priceSpecification: {
 "@type": "UnitPriceSpecification",
 price: "199",
 priceCurrency: "INR",
 billingDuration: "P1M",
 },
 },
 ],
 description:
 "AI skincare tools for routines, ingredient checks, hard water risk, product dupes, skin journaling, and personalized product discovery.",
 },
 ];

  return (
  <html
    lang={locale}
    dir={isRtl ? "rtl" : "ltr"}
    suppressHydrationWarning
    className={`${dmSans.variable} ${playfairDisplay.variable} ${bebasNeue.variable}`}
  >
    <head suppressHydrationWarning>
      <meta name="google-adsense-account" content="ca-pub-3875311247701868" />
      <meta name="verification" content="ec6f0af71fc19e19167c74b874ff416a" />
      <script
        async
        src="https://pagead2.googlesyndication.com/pagead/js/adsbygoogle.js?client=ca-pub-3875311247701868"
        crossOrigin="anonymous"
      />
      <script
        id="theme-init"
        suppressHydrationWarning
        dangerouslySetInnerHTML={{
          __html: `
            (function() {
              try {
                var saved = localStorage.getItem('theme');
                var theme = saved;
                if (!saved) {
                  theme = window.matchMedia('(prefers-color-scheme: dark)').matches ? 'dark' : 'light';
                }
                if (theme === 'dark') {
                  document.documentElement.classList.add('dark');
                  document.documentElement.style.colorScheme = 'dark';
                } else {
                  document.documentElement.classList.remove('dark');
                  document.documentElement.style.colorScheme = 'light';
                }
              } catch (e) {}
            })();
          `
        }}
      />
    </head>
    <body suppressHydrationWarning>
      <script
        id="mirha-site-structured-data"
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(structuredData) }}
      />

 <ThemeProvider>
 <GlobalizationProvider initialLocale={locale} initialCurrency={currency}>
  <BeautyAmbientBg />
  {/* Top announcement bar — slim, single line */}
  <div className="top-disclosure-bar">
    <span className="top-bar-saas-hook">
      <span className="top-bar-dot" />
      AI Skincare Intelligence — Barrier Scanner · Routine Builder · Hard Water Telemetry
    </span>
    <span className="top-bar-sep">·</span>
    <span className="top-bar-disclosure">Affiliate links disclosed</span>
  </div>

 <SiteHeader />

  {/* Dussehra Festive Visual Suite & Celebratory Banner */}
  <DussehraVisuals />

  {/* Auto scroll-to-top on route changes so navigation always shows top of page */}
  <ScrollToTopOnNavigate />
  {children}
  <DashboardPromoModal />
 <BackToTop />
 </GlobalizationProvider>
 </ThemeProvider>

 {/* Footer */}
 <footer style={{
 background: "var(--black)",
 color: "var(--white)",
 padding: "4rem 2.5rem 2.5rem",
 }}>
 <div
 className="footer-newsletter-row"
 style={{
 maxWidth: "1100px",
 margin: "0 auto 3rem",
 paddingBottom: "3rem",
 borderBottom: "1px solid rgba(255,255,255,0.1)",
 display: "flex",
 justifyContent: "space-between",
 alignItems: "center",
 flexWrap: "wrap",
 gap: "2rem",
 }}
 >
 <div className="footer-newsletter-text" style={{ flex: "1 1 360px" }}>
 <h3 style={{
 fontFamily: "var(--font-playfair), serif",
 fontSize: "1.6rem",
 marginBottom: "0.5rem",
 color: "var(--white)",
 fontWeight: 400,
 }}>Subscribe to the Mirha Skin Desk</h3>
 <p style={{
 fontSize: "0.82rem",
 color: "rgba(255,255,255,0.5)",
 margin: 0,
 lineHeight: 1.6,
 }}>Weekly science-backed skincare breakdowns. No marketing fluff, no sponsored bias.</p>
 </div>
 <div className="footer-newsletter-form-col" style={{ flex: "1 1 320px", maxWidth: "420px", width: "100%" }}>
 <NewsletterForm />
 </div>
 </div>

 <div
 className="footer-grid"
 style={{
 maxWidth: "1100px",
 margin: "0 auto",
 display: "grid",
 gridTemplateColumns: "1.2fr 1fr 1fr 1.2fr",
 gap: "3rem",
 paddingBottom: "3rem",
 borderBottom: "1px solid rgba(255,255,255,0.1)",
 marginBottom: "2rem",
 }}
 >
 <div className="footer-col-full">
  <div style={{
  display: "flex",
  alignItems: "center",
  gap: "0.75rem",
  fontFamily: "'Bebas Neue', sans-serif",
  fontSize: "1.8rem",
  letterSpacing: "0.08em",
  marginBottom: "1rem",
  }}>
    <MirhaLogoMark size={38} />
    <span>MIRHA &amp; CO.</span>
  </div>
  <p style={{
  fontSize: "0.82rem",
  color: "rgba(255,255,255,0.5)",
  lineHeight: 1.7,
  maxWidth: "240px",
  marginBottom: "1rem",
  }}>
  Honest reviews, curated Amazon finds, and the products actually worth your money.
  </p>
  <div style={{ display: "flex", flexDirection: "column", gap: "0.6rem" }}>
    <a 
      href="https://www.instagram.com/mirha_andco/" 
      target="_blank" 
      rel="noopener noreferrer"
      className="footer-link"
      style={{ display: "inline-flex", alignItems: "center", gap: "0.4rem" }}
    >
      <svg
        xmlns="http://www.w3.org/2000/svg"
        width={16}
        height={16}
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        strokeWidth="2"
        strokeLinecap="round"
        strokeLinejoin="round"
      >
        <rect width="20" height="20" x="2" y="2" rx="5" ry="5" />
        <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z" />
        <line x1="17.5" x2="17.51" y1="6.5" y2="6.5" />
      </svg>
      @mirha_andco
    </a>
    <a 
      href="https://www.linkedin.com/company/mirhaandco/" 
      target="_blank" 
      rel="noopener noreferrer"
      className="footer-link"
      style={{ display: "inline-flex", alignItems: "center", gap: "0.4rem" }}
    >
      <svg
        xmlns="http://www.w3.org/2000/svg"
        width={16}
        height={16}
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        strokeWidth="2"
        strokeLinecap="round"
        strokeLinejoin="round"
      >
        <path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-2-2 2 2 0 0 0-2 2v7h-4v-7a6 6 0 0 1 6-6z" />
        <rect width="4" height="12" x="2" y="9" />
        <circle cx="4" cy="4" r="2" />
      </svg>
      Mirha &amp; Co.
    </a>
    <a 
      href="https://www.facebook.com/profile.php?id=61597896930950" 
      target="_blank" 
      rel="noopener noreferrer"
      className="footer-link"
      style={{ display: "inline-flex", alignItems: "center", gap: "0.4rem" }}
    >
      <svg
        xmlns="http://www.w3.org/2000/svg"
        width={16}
        height={16}
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        strokeWidth="2"
        strokeLinecap="round"
        strokeLinejoin="round"
      >
        <path d="M18 2h-3a5 5 0 0 0-5 5v3H7v4h3v8h4v-8h3l1-4h-4V7a1 1 0 0 1 1-1h3z" />
      </svg>
      Facebook
    </a>
  </div>
  <p style={{
  fontSize: "0.72rem",
  color: "rgba(255,255,255,0.38)",
  lineHeight: 1.6,
  maxWidth: "250px",
  marginTop: "1rem",
  }}>
  Amazon Associates participant. We earn from qualifying purchases at no extra cost to you.
  </p>
  </div>

 <div>
 <p style={{
 fontSize: "0.65rem",
 letterSpacing: "0.2em",
 textTransform: "uppercase",
 color: "rgba(255,255,255,0.4)",
 marginBottom: "1rem",
 }}>Company</p>
 <div style={{ display: "flex", flexDirection: "column", gap: "0.65rem" }}>
 <Link href="/about" className="footer-link">About Us</Link>
 <Link href="/collab" className="footer-link" style={{ color: "#fc2779", fontWeight: 600 }}>Brand Collaborations</Link>
 <Link href="/blog" className="footer-link">Our Blog</Link>
 <Link href="/b2b" className="footer-link">B2B SaaS API</Link>
 <Link href="/contact" className="footer-link">Contact &amp; Support</Link>
 </div>
 </div>

 <div>
 <p style={{
 fontSize: "0.65rem",
 letterSpacing: "0.2em",
 textTransform: "uppercase",
 color: "rgba(255,255,255,0.4)",
 marginBottom: "1rem",
 }}>Free Tools</p>
 <div style={{ display: "flex", flexDirection: "column", gap: "0.65rem" }}>
 <Link href="/makeup" className="footer-link">Batch &amp; Makeup Lab</Link>
 <Link href="/tools/analysis" className="footer-link">Free Skin Scan (1/Week)</Link>
 <Link href="/tools/ingredients" className="footer-link">Ingredient Checker</Link>
 <Link href="/tools/hard-water" className="footer-link">Hard Water Test</Link>
 <Link href="/tools/dupes" className="footer-link">Dupe Finder</Link>
 <Link href="/tools/routine" className="footer-link">Climate Routine Quiz</Link>
 </div>
 </div>

 <div className="footer-col-full">
 <FooterCollabForm />
 </div>
 </div>

 <div
 className="footer-bottom"
 style={{
 maxWidth: "1100px",
 margin: "0 auto",
 display: "flex",
 justifyContent: "space-between",
 gap: "1rem",
 fontSize: "0.7rem",
 color: "rgba(255,255,255,0.3)",
 flexWrap: "wrap",
 }}
 >
 <span>© 2026 Mirha &amp; Co. Founded by <Link href="/about" style={{ color: "rgba(255,255,255,0.55)", textDecoration: "none" }}>Tanvir Khan</Link>. All rights reserved.</span>
 <div style={{ display: "flex", gap: "1.5rem" }}>
 <Link href="/terms" className="footer-link" style={{ color: "inherit", textDecoration: "none" }}>Terms of Service</Link>
 <Link href="/privacy" className="footer-link" style={{ color: "inherit", textDecoration: "none" }}>Privacy Policy</Link>
 <Link href="/refunds" className="footer-link" style={{ color: "inherit", textDecoration: "none" }}>Refund Policy</Link>
 <Link href="/contact" className="footer-link" style={{ color: "inherit", textDecoration: "none" }}>Contact &amp; Support</Link>
 </div>
 <span>Beauty · Skincare · Wellness · Lifestyle</span>
 </div>
 </footer>
 <ChristmasSnowfall />
 <PwaInstallPrompt />
 <CookieBanner />
 <SpeedInsights />
 <Analytics />
 </body>
 </html>
 );
}
