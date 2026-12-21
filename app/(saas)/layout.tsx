import "../globals.css";
import Script from "next/script";
import type { Metadata } from "next";
import { SaasSidebar } from "@/components/SaasSidebar";
import { MobileMenuButton } from "@/components/MobileMenuButton";
import { ThemeProvider } from "@/components/ThemeProvider";
import {
  DM_Sans,
  Playfair_Display,
  Bebas_Neue,
} from "next/font/google";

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

export const metadata: Metadata = {
 title: "Dashboard — Mirha & Co.",
 description: "Manage your personalized routines and skin journal.",
 openGraph: {
   title: "Dashboard — Mirha & Co.",
   description: "Manage your personalized routines and skin journal.",
   url: "https://mirhaandco.com/dashboard",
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
   title: "Dashboard — Mirha & Co.",
   description: "Manage your personalized routines and skin journal.",
   images: ["https://azsofabirbgovazlfzvn.supabase.co/storage/v1/object/public/blog-images/mirha-og-2026.jpg"],
 },
  robots: {
    index: false,
    follow: false,
  },
};

export default function SaasLayout({
 children,
}: {
 children: React.ReactNode;
}) {
 return (
  <html lang="en" suppressHydrationWarning className={`${dmSans.variable} ${playfairDisplay.variable} ${bebasNeue.variable}`}>
    <head suppressHydrationWarning>
      <script
        id="saas-theme-init"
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
 <style>{`
 *, *::before, *::after { 
 box-sizing: border-box; 
 margin: 0; 
 padding: 0; 
 }

 :root {
 --dash-bg: #F8F6F3;
 --dash-surface: #FFFFFF;
 --dash-border: #EFEEEB;
 --dash-ink: #1A1714;
 --dash-muted: #8A8480;
 --dash-accent: #fc2779;
 --dash-accent-soft: rgba(252, 39, 121, 0.08);
 --dash-sidebar-w: 240px;
 --dash-font-sans: var(--font-dm-sans), 'DM Sans', sans-serif;
 --dash-font-serif: var(--font-dm-serif), 'DM Serif Display', serif;
 
 /* Responsive font sizes */
 --font-h1: 3.2rem;
 }

 html.dark, .dark {
 --dash-bg: #0f0e0d;
 --dash-surface: #181716;
 --dash-border: rgba(255, 255, 255, 0.1);
 --dash-ink: #f7f5f2;
 --dash-muted: #aba49d;
 --dash-accent-soft: rgba(252, 39, 121, 0.15);

 --white: #181716;
 --sand: #22201e;
 --ink: #f7f5f2;
 --muted: #aba49d;
 --rule: rgba(255, 255, 255, 0.1);
 }

 html.dark, html.dark body, .dark, .dark body {
 background: #080707 !important;
 color: #f7f5f2 !important;
 }

 html.dark .dash-shell, .dark .dash-shell {
 background: #0f0e0d !important;
 border: none !important;
 box-shadow: none !important;
 }

 html.dark .dash-sidebar, .dark .dash-sidebar {
 background: rgba(20, 19, 18, 0.85) !important;
 border-right-color: rgba(255, 255, 255, 0.1) !important;
 }

 html.dark .dash-nav-link:hover, .dark .dash-nav-link:hover {
 color: #ffffff !important;
 background: rgba(255, 255, 255, 0.06) !important;
 }

 html.dark .dash-nav-link.active, .dark .dash-nav-link.active {
 color: #ff4d94 !important;
 background: rgba(252, 39, 121, 0.15) !important;
 }

 html.dark .mobile-menu-btn, .dark .mobile-menu-btn {
 background: #181716 !important;
 border-color: rgba(255, 255, 255, 0.15) !important;
 color: #f7f5f2 !important;
 }
 --font-h2: 1.4rem;
 }

 @media (max-width: 768px) {
 :root {
 --font-h1: 2.2rem;
 --font-h2: 1.25rem;
 }
 }

 @media (max-width: 480px) {
 :root {
 --font-h1: 1.85rem;
 --font-h2: 1.15rem;
 }
 }

 html, body {
 height: 100%;
 width: 100%;
 background: var(--dash-bg);
 }

 body {
 color: var(--dash-ink);
 font-family: var(--dash-font-sans);
 line-height: 1.5;
 -webkit-font-smoothing: antialiased;
 padding: 0;
 overflow: hidden;
 }

 /* ── LAYOUT SHELL ── */
 .dash-shell {
 display: grid;
 grid-template-columns: var(--dash-sidebar-w) 1fr;
 height: 100vh;
 width: 100vw;
 background: var(--dash-bg);
 border-radius: 0;
 overflow: hidden;
 box-shadow: none;
 border: none;
 }

 /* ── SIDEBAR ── */
 .dash-sidebar {
 position: sticky;
 top: 0;
 height: 100%;
 background: rgba(255, 255, 255, 0.8);
 backdrop-filter: blur(12px);
 border-right: 1px solid var(--dash-border);
 display: flex;
 flex-direction: column;
 padding: 0 0 1rem;
 overflow: hidden;
 z-index: 40;
 }

 @media (max-width: 768px) {
 .dash-sidebar {
 height: 100vh;
 position: fixed;
 }
 }

 .dash-sidebar-brand {
 padding: 1.5rem 1.4rem;
 border-bottom: 1px solid var(--dash-border);
 display: flex;
 flex-direction: column;
 gap: 0.4rem;
 }

 .dash-sidebar-brand-name {
 font-family: var(--dash-font-sans);
 font-size: 0.92rem;
 letter-spacing: 0.16em;
 color: var(--dash-ink);
 text-decoration: none;
 line-height: 1;
 font-weight: 700;
 text-transform: uppercase;
 }

 .dash-back-link {
 font-size: 0.75rem;
 color: var(--dash-muted);
 text-decoration: none;
 letter-spacing: 0.05em;
 display: inline-flex;
 align-items: center;
 gap: 0.35rem;
 transition: all 0.2s ease;
 }

 .dash-back-link:hover {
 color: var(--dash-accent);
 transform: translateX(-2px);
 }

 .dash-nav {
 padding: 1.5rem 0.8rem;
 flex: 1;
 overflow-y: auto;
 }

 .dash-nav-label {
 font-size: 0.65rem;
 letter-spacing: 0.12em;
 text-transform: uppercase;
 color: var(--dash-muted);
 padding: 1rem 1rem 0.5rem;
 font-weight: 700;
 opacity: 0.6;
 }

 .dash-nav-link {
 display: flex;
 align-items: center;
 gap: 0.75rem;
 padding: 0.65rem 0.9rem;
 font-size: 0.88rem;
 font-weight: 500;
 color: var(--dash-muted);
 text-decoration: none;
 transition: background 0.15s ease, color 0.15s ease;
 border-radius: 8px;
 margin-bottom: 2px;
 }

 .dash-nav-link:hover {
 color: var(--dash-ink);
 background: rgba(0, 0, 0, 0.04);
 }

 .dash-nav-link.active {
 color: var(--dash-accent);
 background: var(--dash-accent-soft);
 font-weight: 600;
 box-shadow: none;
 }

 .dash-nav-icon {
 width: 18px;
 height: 18px;
 opacity: 0.7;
 flex-shrink: 0;
 }

 .dash-nav-link.active .dash-nav-icon {
 opacity: 1;
 }

 .dash-sidebar-footer {
 padding: 1.5rem;
 border-top: 1px solid var(--dash-border);
 flex-shrink: 0;
 }

 /* ── MAIN CONTENT ── */
 .dash-main {
 overflow-y: auto;
 overflow-x: hidden;
 background: transparent;
 height: 100%;
 }

 .dash-main-inner {
 width: 100%;
 max-width: 1200px;
 margin: 0 auto;
 padding: 3rem 4rem;
 }

 /* ── MOBILE ── */
 .mobile-menu-btn {
 display: none;
 }

 @media (max-width: 1024px) {
 .dash-main-inner {
 padding: 3rem 2rem;
 }
 }

 @media (max-width: 768px) {
 html, body {
 height: auto !important;
 min-height: 100% !important;
 overflow-y: auto !important;
 overflow-x: hidden !important;
 -webkit-overflow-scrolling: touch !important;
 }

 body {
 padding: 0 !important;
 }

 body.sidebar-open {
 overflow: hidden !important;
 }

 .dash-shell {
 grid-template-columns: minmax(0, 1fr) !important;
 width: 100% !important;
 max-width: 100vw !important;
 overflow-x: hidden !important;
 height: auto !important;
 min-height: 100vh;
 min-height: 100dvh;
 border-radius: 0;
 border: none;
 box-shadow: none !important;
 }

 .dash-main {
 width: 100% !important;
 max-width: 100% !important;
 height: auto !important;
 overflow-x: hidden !important;
 overflow-y: visible !important;
 -webkit-overflow-scrolling: touch !important;
 }

 .dash-main-inner {
 width: 100% !important;
 max-width: 100% !important;
 box-sizing: border-box !important;
 padding: 4.8rem 1rem 3rem !important;
 overflow-x: hidden;
 }

 /* Performance: tame heavy shadows on mobile devices and enable content-visibility */
 .dash-header-card,
 .dash-plan-section,
 .dash-coach-card,
 .dash-bottom-card,
 .product-step-card,
 .stat-card-item,
 .protocol-banner {
 box-shadow: 0 4px 14px rgba(0, 0, 0, 0.04) !important;
 content-visibility: auto;
 contain-intrinsic-size: 0 120px;
 }

 .dash-sidebar {
 position: fixed;
 top: 0;
 left: -100%;
 width: 100%;
 max-width: 300px;
 height: 100vh;
 background: white;
 z-index: 9998;
 transition: left 0.4s cubic-bezier(0.19, 1, 0.22, 1);
 box-shadow: 20px 0 50px rgba(0, 0, 0, 0.1);
 border-radius: 0 32px 32px 0;
 }

 body.sidebar-open .dash-sidebar {
 left: 0;
 }

 .mobile-menu-btn {
 display: flex;
 position: fixed;
 top: 0.9rem;
 right: 0.9rem;
 width: 42px;
 height: 42px;
 border-radius: 14px;
 background: var(--dash-surface, white);
 color: var(--dash-ink, #1a1714);
 border: 1px solid var(--dash-border);
 align-items: center;
 justify-content: center;
 z-index: 9999;
 box-shadow: 0 8px 24px rgba(0, 0, 0, 0.14);
 cursor: pointer;
 transition: all 0.3s cubic-bezier(0.175, 0.885, 0.32, 1.275);
 }

 .mobile-menu-btn:active {
 transform: scale(0.9);
 }

 body.sidebar-open .mobile-menu-btn {
 transform: rotate(90deg);
 border-color: var(--dash-accent);
 color: var(--dash-accent);
 }

 body.sidebar-open::before {
 content: '';
 position: fixed;
 top: 0;
 left: 0;
 right: 0;
 bottom: 0;
 background: rgba(26, 23, 20, 0.4);
 backdrop-filter: blur(4px);
 z-index: 9997;
 animation: fadeIn 0.3s ease;
 }
 }

 @keyframes fadeIn {
 from { opacity: 0; }
 to { opacity: 1; }
 }

 @media (max-width: 480px) {
 .dash-main-inner {
 padding: 5rem 1rem 5rem;
 }
 
 .dash-shell {
 height: 100vh;
 }
 }

 /* ── ANALYSIS CLIENT RESPONSIVENESS ── */
 .analysis-container {
 max-width: 1100px;
 margin: 0 auto;
 padding: 1rem;
 }

 .analysis-title {
 font-family: var(--font-dm-serif), serif;
 font-size: 2.8rem;
 font-weight: 400;
 margin: 0;
 color: var(--dash-ink);
 }

 .paywall-card {
 background: rgba(255, 255, 255, 0.75);
 backdrop-filter: blur(12px);
 border: 1px solid var(--rule);
 border-radius: 16px;
 padding: 2.5rem 2rem;
 text-align: center;
 max-width: 680px;
 margin: 0 auto 2rem;
 box-shadow: 0 10px 30px rgba(0,0,0,0.02);
 }

 .pricing-grid {
 display: grid;
 grid-template-columns: repeat(auto-fit, minmax(220px, 1fr));
 gap: 1.5rem;
 max-width: 600px;
 width: 100%;
 margin: 0 auto;
 }

 .pricing-card {
 border-radius: 12px;
 padding: 1.5rem;
 display: flex;
 flex-direction: column;
 align-items: center;
 width: 100%;
 box-sizing: border-box;
 }

 .score-dials-grid {
 display: grid;
 grid-template-columns: repeat(auto-fit, minmax(200px, 1fr));
 gap: 1.5rem;
 }

 .score-dial-card {
 background: rgba(255,255,255,0.8);
 border: 1px solid var(--rule);
 border-radius: 16px;
 padding: 1.5rem;
 display: flex;
 flex-direction: column;
 align-items: center;
 text-align: center;
 }

 .detailed-report-grid {
 display: grid;
 grid-template-columns: repeat(auto-fit, minmax(280px, 1fr));
 gap: 2rem;
 }

 @media (max-width: 768px) {
 .analysis-title {
 font-size: 2.2rem;
 }
 }

 @media (max-width: 480px) {
 .analysis-container {
 padding: 0.25rem !important;
 }
 .analysis-title {
 font-size: 1.85rem;
 }
 .paywall-card {
 padding: 1.5rem 1rem !important;
 border-radius: 12px !important;
 }
 .pricing-grid {
 grid-template-columns: 1fr !important;
 gap: 1rem !important;
 }
 .pricing-card {
 padding: 1.25rem 1rem !important;
 }
 .score-dials-grid {
 grid-template-columns: repeat(2, 1fr) !important;
 gap: 0.75rem !important;
 }
 .score-dial-card {
 padding: 1rem 0.5rem !important;
 border-radius: 12px !important;
 }
 .detailed-report-grid {
 grid-template-columns: 1fr !important;
 gap: 1.5rem !important;
 }
 }
`}</style>

 <ThemeProvider>
 <div className="dash-shell">
 <SaasSidebar />
 <MobileMenuButton />
 <main className="dash-main">
 <div className="dash-main-inner">{children}</div>
 </main>
 </div>
 </ThemeProvider>
 </body>
 </html>
 );
}
