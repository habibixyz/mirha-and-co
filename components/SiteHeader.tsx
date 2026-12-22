"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import { Menu, X, Loader2 } from "lucide-react";
import { useGlobalization } from "./GlobalizationContext";
import GlobalizationSwitcher from "./GlobalizationSwitcher";
import { ThemeToggle } from "./ThemeToggle";
import { SantaLogoWordmark } from "./ChristmasVibe";
import MirhaLogoMark from "./MirhaLogoMark";

const InstagramIcon = ({ size = 18 }: { size?: number }) => (
  <svg
    xmlns="http://www.w3.org/2000/svg"
    width={size}
    height={size}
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
);

const LinkedInIcon = ({ size = 18 }: { size?: number }) => (
  <svg
    xmlns="http://www.w3.org/2000/svg"
    width={size}
    height={size}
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
);

export default function SiteHeader() {
  const { t } = useGlobalization();
  const [menuOpen, setMenuOpen] = useState(false);
  const [isLaunching, setIsLaunching] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);
  const pathname = usePathname();
  const router = useRouter();

  // Always close drawer and reset launch feedback on route transition
  useEffect(() => {
    setMenuOpen(false);
    setIsLaunching(false);
    document.documentElement.style.overflow = "";
    document.body.style.overflow = "";
  }, [pathname]);

  // Preload dashboard as soon as mobile menu is opened so tapping Launch App is instant
  useEffect(() => {
    if (menuOpen) {
      router.prefetch("/dashboard");
    }
  }, [menuOpen, router]);

  // Reset mobile drawer if restored via mobile browser Back button (BFCache)
  useEffect(() => {
    const handlePageShow = () => {
      setMenuOpen(false);
      document.documentElement.style.overflow = "";
      document.body.style.overflow = "";
    };
    window.addEventListener("pageshow", handlePageShow);
    return () => window.removeEventListener("pageshow", handlePageShow);
  }, []);

  useEffect(() => {
    const handleScroll = () => setIsScrolled(window.scrollY > 30);
    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  // Lock scroll when mobile menu is open — lock both html + body for iOS/Android compatibility
  useEffect(() => {
    const html = document.documentElement;
    if (menuOpen) {
      html.style.overflow = "hidden";
      document.body.style.overflow = "hidden";
    } else {
      html.style.overflow = "";
      document.body.style.overflow = "";
    }
    return () => {
      html.style.overflow = "";
      document.body.style.overflow = "";
    };
  }, [menuOpen]);

  const [isDark, setIsDark] = useState(false);

  useEffect(() => {
    const checkDark = () => setIsDark(document.documentElement.classList.contains("dark"));
    checkDark();
    const observer = new MutationObserver(checkDark);
    observer.observe(document.documentElement, { attributeFilter: ["class"] });
    return () => observer.disconnect();
  }, []);

  const closeMenu = () => {
    setMenuOpen(false);
    document.documentElement.style.overflow = "";
    document.body.style.overflow = "";
  };

  // Defer unmounting drawer links slightly so mobile tap/Next Link navigation isn't cancelled mid-click
  const handleNavClick = () => {
    document.documentElement.style.overflow = "";
    document.body.style.overflow = "";
    window.scrollTo({ top: 0, left: 0, behavior: "instant" });
    setTimeout(() => setMenuOpen(false), 80);
  };

  return (
    <header
      className="site-header relative z-[200] border-b border-[#ded7cf] transition-all duration-300 dark:border-white/10"
      style={{
        background: isScrolled
          ? isDark ? "rgba(18,17,16,0.88)" : "rgba(255,255,255,0.88)"
          : isDark ? "#121110" : "white",
        backdropFilter: isScrolled ? "blur(18px)" : "none",
        WebkitBackdropFilter: isScrolled ? "blur(18px)" : "none",
        boxShadow: isScrolled
          ? isDark
            ? "0 1px 28px rgba(0,0,0,0.22)"
            : "0 1px 28px rgba(22,20,18,0.06)"
          : "none",
      }}
    >
      {/* Top sleek loading bar — feedback during route navigation without screen takeover */}
      {isLaunching && (
        <div
          className="absolute top-0 left-0 right-0 h-[2.5px] bg-gradient-to-r from-[#fc2779] via-[#ff75ad] to-[#fc2779] animate-pulse z-[300]"
          style={{
            boxShadow: "0 0 10px rgba(252, 39, 121, 0.7)",
          }}
        />
      )}
      <div className="site-header-container">

        {/* Left — 4 balanced nav links: Diagnostics, K-Beauty, Men's Grooming, Blog */}
        <div className="site-header-left">
          <nav className="site-header-nav">
            <Link href="/tools" className="site-header-nav-link hidden lg:inline-flex">Diagnostics</Link>
            <Link href="/k-beauty" className="site-header-nav-link hidden lg:inline-flex">{t("nav.kbeauty")}</Link>
            <Link href="/mens-grooming" className="site-header-nav-link hidden lg:inline-flex">{t("nav.men")}</Link>
            <Link href="/blog" className="site-header-nav-link hidden lg:inline-flex">{t("nav.blog")}</Link>
          </nav>
        </div>

        {/* Center — Brand Logo */}
        <div className="site-header-logo-wrapper notranslate">
          <Link href="/" className="site-header-logo notranslate text-black transition-colors dark:text-white"><SantaLogoWordmark /></Link>
        </div>

        {/* Right — 4 balanced items: Collab, B2B API, About, Launch App CTA + Theme */}
        <div className="site-header-right">
          <nav className="site-header-nav">
            <Link href="/collab" className="site-header-nav-link hidden lg:inline-flex">Collab</Link>
            <Link href="/b2b" className="site-header-nav-link hidden lg:inline-flex">B2B API</Link>
            <Link href="/about" className="site-header-nav-link hidden lg:inline-flex">{t("nav.about")}</Link>

            {/* Launch App / Dashboard CTA */}
            <Link
              href="/dashboard"
              prefetch={true}
              onClick={() => setIsLaunching(true)}
              className={`hidden lg:inline-flex items-center gap-1.5 rounded-full bg-[#fc2779] px-3.5 py-1.5 text-[10.5px] font-bold uppercase tracking-[0.1em] text-white transition-all hover:bg-[#e01f69] hover:shadow-[0_4px_16px_rgba(252,39,121,0.3)] ${
                isLaunching ? "opacity-90 pointer-events-none" : ""
              }`}
            >
              {isLaunching ? (
                <>
                  <Loader2 size={11} className="animate-spin" />
                  <span>Opening...</span>
                </>
              ) : (
                <span>Launch App &rarr;</span>
              )}
            </Link>

            <div className="flex items-center">
              <ThemeToggle iconOnly />
            </div>

            {/* Mobile hamburger */}
            <div className="menu-trigger flex items-center lg:hidden">
              {!menuOpen && (
                <button
                  className="flex cursor-pointer items-center justify-center p-1.5 text-[#2b2826] transition-colors hover:text-[#fc2779] dark:text-[#f7f5f2] dark:hover:text-[#ff4d94]"
                  onClick={() => setMenuOpen(true)}
                  aria-label="Toggle Menu"
                >
                  <Menu size={22} />
                </button>
              )}
            </div>
          </nav>
        </div>
      </div>

      {/* Mobile & Full Navigation Drawer — always mounted for 60fps GPU slide */}
      <div
        className="site-header-drawer-overlay"
        aria-hidden={!menuOpen}
        style={{
          position: "fixed",
          inset: 0,
          width: "100vw",
          height: "100vh",
          zIndex: 99999,
          display: "flex",
          pointerEvents: menuOpen ? "auto" : "none",
          visibility: menuOpen ? "visible" : "hidden",
          transition: "visibility 0.28s ease",
        }}
      >
        {/* Backdrop */}
        <div
          className="site-header-drawer-backdrop"
          style={{
            position: "absolute",
            inset: 0,
            width: "100%",
            height: "100%",
            backgroundColor: "rgba(10, 8, 7, 0.58)",
            backdropFilter: "blur(10px)",
            WebkitBackdropFilter: "blur(10px)",
            opacity: menuOpen ? 1 : 0,
            transition: "opacity 0.26s cubic-bezier(0.22, 1, 0.36, 1)",
          }}
          onClick={closeMenu}
        />

        {/* Drawer panel */}
        <div
          className="site-header-drawer-content flex h-full w-[330px] sm:w-[375px] max-w-[90vw] flex-col gap-3.5 rounded-r-3xl border-r border-[#e6dcd2] bg-[#fcfbf9]/95 px-5 py-5 shadow-2xl backdrop-blur-xl sm:gap-5 sm:px-6 sm:py-6 dark:border-white/12 dark:bg-[#141211]/95 dark:text-[#f7f5f2]"
          style={{
            zIndex: 100000,
            overflowY: "auto",
            overflowX: "hidden",
            transform: menuOpen ? "translate3d(0, 0, 0)" : "translate3d(-104%, 0, 0)",
            transition: "transform 0.3s cubic-bezier(0.22, 1, 0.36, 1)",
            willChange: "transform",
          }}
        >
          {/* Drawer Header */}
          <div className="flex items-center justify-between border-b border-[#e5ded6] pb-3.5 dark:border-white/10 shrink-0">
            <span className="inline-flex items-center gap-2 font-bebas notranslate text-2xl tracking-[0.14em] text-[#11100f] dark:text-white">
              <MirhaLogoMark size={26} />
              MIRHA &amp; CO.
            </span>
            <button
              onClick={closeMenu}
              className="cursor-pointer rounded-full border border-transparent p-2 text-[#2b2826] transition-all duration-200 hover:border-[#fc2779]/30 hover:bg-[#fc2779]/10 hover:text-[#fc2779] active:scale-95 dark:text-[#f7f5f2] dark:hover:text-[#ff4d94]"
              aria-label="Close Menu"
            >
              <X size={18} />
            </button>
          </div>

          {/* Section 1: Tools & Intelligence */}
          <div className="flex flex-col gap-1">
            <div className="mb-1 text-[10px] font-extrabold uppercase tracking-[0.18em] text-[#fc2779] sm:text-[11px] dark:text-[#ff4d94]">
              Tools &amp; Intelligence
            </div>
            <Link
              href="/tools/analysis"
              onClick={handleNavClick}
              className="rounded-xl px-3.5 py-2 text-[13.5px] font-semibold text-[#fc2779] transition-all duration-150 hover:translate-x-1 hover:bg-[#fc2779]/10 dark:text-[#ff4d94] dark:hover:bg-white/10"
            >
              Free AI Skin Scanner
            </Link>
            <Link
              href="/tools"
              onClick={handleNavClick}
              className="rounded-xl px-3.5 py-2 text-[13.5px] font-semibold text-[#2b2826] transition-all duration-150 hover:translate-x-1 hover:bg-[#ffe6f0]/70 hover:text-[#fc2779] dark:text-[#f7f5f2] dark:hover:bg-white/10 dark:hover:text-[#ff4d94]"
            >
              Diagnostic Tools
              </Link>
              <Link
                href="/blog"
                onClick={handleNavClick}
                className="rounded-lg px-3 py-1.5 text-[13.5px] font-semibold text-[#2b2826] transition-all hover:bg-[#ffe6f0] hover:text-[#fc2779] dark:text-[#f7f5f2] dark:hover:bg-white/10 dark:hover:text-[#ff4d94]"
              >
                {t("nav.blog")}
              </Link>
            </div>

            {/* Separator */}
            <div className="border-t border-[#e5ded6] dark:border-white/10 shrink-0" />

            {/* Section 2: Curated Picks */}
            <div className="flex flex-col gap-0.5">
              <div className="mb-1 text-[10px] font-extrabold uppercase tracking-[0.16em] text-[#fc2779] sm:text-[11px] dark:text-[#ff4d94]">
                Curated Picks
              </div>
              <Link
                href="/k-beauty"
                onClick={handleNavClick}
                className="rounded-lg px-3 py-1.5 text-[13.5px] font-semibold text-[#2b2826] transition-all hover:bg-[#ffe6f0] hover:text-[#fc2779] dark:text-[#f7f5f2] dark:hover:bg-white/10 dark:hover:text-[#ff4d94]"
              >
                K-Beauty Picks
              </Link>
              <Link
                href="/mens-grooming"
                onClick={handleNavClick}
                className="rounded-lg px-3 py-1.5 text-[13.5px] font-semibold text-[#2b2826] transition-all hover:bg-[#ffe6f0] hover:text-[#fc2779] dark:text-[#f7f5f2] dark:hover:bg-white/10 dark:hover:text-[#ff4d94]"
              >
                Men&apos;s Grooming
              </Link>
            </div>

            {/* Separator */}
            <div className="border-t border-[#e5ded6] dark:border-white/10 shrink-0" />

            {/* Section 3: Company & Platform */}
            <div className="flex flex-col gap-0.5">
              <div className="mb-1 text-[10px] font-extrabold uppercase tracking-[0.16em] text-[#fc2779] sm:text-[11px] dark:text-[#ff4d94]">
                Platform
              </div>
              <Link
                href="/collab"
                onClick={handleNavClick}
                className="rounded-lg px-3 py-1.5 text-[13.5px] font-semibold text-[#2b2826] transition-all hover:bg-[#ffe6f0] hover:text-[#fc2779] dark:text-[#f7f5f2] dark:hover:bg-white/10 dark:hover:text-[#ff4d94]"
              >
                Brand Collabs
              </Link>
              <Link
                href="/b2b"
                onClick={handleNavClick}
                className="rounded-lg px-3 py-1.5 text-[13.5px] font-semibold text-[#2b2826] transition-all hover:bg-[#ffe6f0] hover:text-[#fc2779] dark:text-[#f7f5f2] dark:hover:bg-white/10 dark:hover:text-[#ff4d94]"
              >
                B2B Telemetry API
              </Link>
              <Link
                href="/about"
                onClick={handleNavClick}
                className="rounded-lg px-3 py-1.5 text-[13.5px] font-semibold text-[#2b2826] transition-all hover:bg-[#ffe6f0] hover:text-[#fc2779] dark:text-[#f7f5f2] dark:hover:bg-white/10 dark:hover:text-[#ff4d94]"
              >
                {t("nav.about")}
              </Link>
            </div>

            {/* Launch App CTA */}
            <Link
              href="/dashboard"
              onClick={() => {
                setIsLaunching(true);
                handleNavClick();
              }}
              className="mt-1 flex items-center justify-center gap-2 rounded-full bg-[#fc2779] px-5 py-3 text-[12.5px] font-bold uppercase tracking-[0.12em] text-white shadow-[0_10px_24px_rgba(252,39,121,0.28)] transition-all duration-200 hover:bg-[#e01f69] hover:shadow-[0_14px_28px_rgba(252,39,121,0.36)] active:scale-[0.98]"
            >
              {isLaunching ? (
                <>
                  <Loader2 size={15} className="animate-spin" />
                  <span>Opening Dashboard...</span>
                </>
              ) : (
                <span>Launch App &rarr;</span>
              )}
            </Link>

            {/* Controls Toolbar */}
            <div className="mt-auto border-t border-[#e5ded6] pt-3.5 pb-8 sm:pb-10 dark:border-white/10 shrink-0">
              <div className="flex items-center justify-between gap-1.5">
                {/* Language & Currency Pill */}
                <div className="shrink min-w-0">
                  <GlobalizationSwitcher align="left" direction="up" />
                </div>

                {/* Controls & Social Links Toolbar */}
                <div className="flex items-center gap-1 shrink-0 pr-0.5">
                  <ThemeToggle iconOnly />
                  <div className="mx-0.5 h-3.5 w-[1px] bg-[#e5ded6] dark:bg-white/15" />
                  <a
                    href="https://www.instagram.com/mirha_andco/"
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label="Instagram"
                    className="flex h-7 w-7 items-center justify-center rounded-lg text-[#8c857f] transition-colors hover:text-[#fc2779] dark:text-[#827c75] dark:hover:text-[#ff4d94]"
                  >
                    <InstagramIcon size={16} />
                  </a>
                  <a
                    href="https://www.linkedin.com/company/mirhaandco/"
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label="LinkedIn"
                    className="flex h-7 w-7 items-center justify-center rounded-lg text-[#8c857f] transition-colors hover:text-[#fc2779] dark:text-[#827c75] dark:hover:text-[#ff4d94]"
                  >
                    <LinkedInIcon size={16} />
                  </a>
                  <a
                    href="https://www.facebook.com/profile.php?id=61597896930950"
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label="Facebook"
                    className="flex h-7 w-7 items-center justify-center rounded-lg text-[#8c857f] transition-colors hover:text-[#fc2779] dark:text-[#827c75] dark:hover:text-[#ff4d94]"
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
                  </a>
                </div>
              </div>
            </div>
        </div>
      </div>

      {/* Fullscreen transition overlay removed in favor of instant streaming & top progress bar */}
    </header>
  );
}
