import Image from "next/image";
import Link from "next/link";
import { Brain, BookOpen, Fingerprint, Star, Coins, Droplets, ShieldCheck } from "lucide-react";
import CollabForm from "@/components/CollabForm";

export const metadata = {
  title: "About | Mirha & Co.",
  description:
    "Mirha & Co. is an independent global skincare research desk and climate-intelligence platform serving readers across the US, UK, Canada, Australia, and India.",
};

export default function AboutPage() {
  return (
    <main>
      <style>{`
  *, *::before, *::after { box-sizing: border-box; margin: 0; padding: 0; }

  .about-page {
    --black: #0c0a09;
    --white: #fafaf8;
    --rose: #a27b5c;
    --rose-light: #fbf7f2;
    --paper: #fffcf8;
    --ink: #2b2826;
    --muted: #8c8179;
    --rule: #e8ded6;
    background: var(--paper);
    color: var(--ink);
    font-family: var(--font-dm-sans), sans-serif;
    overflow-x: hidden;
  }

  html.dark .about-page,
  .dark .about-page {
    --black: #080707;
    --white: #f7f5f2;
    --rose: #ff4d94;
    --rose-light: #181615;
    --paper: #0f0e0d;
    --ink: #f7f5f2;
    --muted: #aba49d;
    --rule: rgba(255, 255, 255, 0.1);
    background: var(--paper) !important;
    color: var(--ink) !important;
  }

  .img-wrap {
    border-radius: 14px;
    overflow: hidden;
    background: #fff;
    position: relative;
  }

  .hero-img {
    height: 480px;
    width: 100%;
    grid-column: span 2;
    margin-top: 2rem;
    box-shadow: 0 10px 30px rgba(0,0,0,0.08);
  }

  .side-img {
    height: 380px;
    width: 100%;
    margin-bottom: 0;
    box-shadow: 0 4px 20px rgba(0,0,0,0.04);
  }

  .img-wrap img {
    width: 100%;
    height: 100%;
    object-fit: cover;
    transition: transform 1.2s cubic-bezier(0.16, 1, 0.3, 1);
  }

  .img-wrap:hover img {
    transform: scale(1.03);
  }

  .hero {
    background: #faf8f5;
    color: var(--ink);
    padding: 4.5rem 2rem 0rem;
    position: relative;
    border-bottom: 1px solid var(--rule);
  }

  html.dark .hero,
  .dark .hero {
    background: var(--black) !important;
    color: var(--white) !important;
    border-bottom-color: rgba(255, 255, 255, 0.1) !important;
  }

  .hero::before {
    content: '';
    position: absolute;
    top: 0; right: 0; width: 50vw; height: 50vw;
    background: radial-gradient(circle, rgba(162,123,92,0.06) 0%, transparent 70%);
    pointer-events: none;
  }

  html.dark .hero::before,
  .dark .hero::before {
    background: radial-gradient(circle, rgba(162,123,92,0.12) 0%, transparent 70%) !important;
  }

  .hero-inner {
    max-width: 1200px;
    margin: 0 auto;
    display: grid;
    grid-template-columns: 1.15fr 0.85fr;
    gap: 2.5rem;
    align-items: start;
    padding-bottom: 2.5rem;
  }

  .eyebrow {
    font-size: 0.68rem;
    letter-spacing: 0.2em;
    text-transform: uppercase;
    color: var(--rose);
    margin-bottom: 1.25rem;
    font-weight: 700;
    display: flex;
    align-items: center;
    gap: 8px;
  }

  .hero h1 {
    font-family: var(--font-playfair), serif;
    font-size: clamp(2.1rem, 7vw, 4.8rem);
    line-height: 1.08;
    font-weight: 700;
    letter-spacing: -0.02em;
    word-break: break-word;
    overflow-wrap: break-word;
    color: #11100f;
  }

  html.dark .hero h1,
  .dark .hero h1 {
    background: linear-gradient(135deg, #ffffff 0%, #d99a8f 50%, #e8d3b5 100%) !important;
    background-size: 200% auto !important;
    -webkit-background-clip: text !important;
    -webkit-text-fill-color: transparent !important;
    animation: shine 6s linear infinite !important;
  }

  .hero h1 span {
    color: var(--rose);
    display: block;
    font-family: var(--font-playfair), serif;
    font-style: normal;
    font-weight: 600;
    font-size: clamp(1.6rem, 5vw, 3.4rem);
    letter-spacing: -0.02em;
    margin-top: 0.5rem;
    line-height: 1.15;
    -webkit-text-fill-color: initial;
  }

  @keyframes shine {
    0% { background-position: 0% center; }
    50% { background-position: 100% center; }
    100% { background-position: 0% center; }
  }

  .hero-copy {
    font-family: var(--font-playfair), serif;
    font-size: 1.25rem;
    line-height: 1.6;
    color: #4a4542;
    margin-bottom: 1.5rem;
    font-style: normal;
  }

  html.dark .hero-copy,
  .dark .hero-copy {
    color: rgba(255,255,255,0.7) !important;
  }

  .strip {
    background: var(--rose);
    color: #fff;
    padding: 0.95rem 1.5rem;
    text-align: center;
    font-size: clamp(0.68rem, 2vw, 0.75rem);
    letter-spacing: clamp(0.12em, 1.5vw, 0.22em);
    text-transform: uppercase;
    font-weight: 700;
    overflow: hidden;
    line-height: 1.5;
  }

  .section {
    padding: 4.5rem 2rem;
  }

  .honesty-section {
    background: #faf8f5;
    color: var(--ink);
    border-top: 1px solid var(--rule);
    border-bottom: 1px solid var(--rule);
  }

  html.dark .honesty-section,
  .dark .honesty-section {
    background: var(--black) !important;
    color: var(--white) !important;
    border-color: rgba(255, 255, 255, 0.08) !important;
  }

  .section.rose {
    background: var(--rose-light);
    color: var(--ink);
  }

  .inner {
    max-width: 1200px;
    margin: 0 auto;
  }

  .two-col {
    display: grid;
    grid-template-columns: 1fr 1fr;
    gap: 3.5rem;
    align-items: center;
  }

  .section-title {
    font-family: var(--font-playfair), serif;
    font-size: clamp(2rem, 5.5vw, 3.4rem);
    line-height: 1.12;
    font-weight: 700;
    margin-bottom: 1.5rem;
    color: #111;
  }

  html.dark .section-title,
  .dark .section-title {
    color: #ffffff !important;
  }

  .section-title span {
    color: var(--rose);
    display: block;
    font-style: normal;
    margin-top: 0.25rem;
  }

  .body-copy p {
    font-size: 1.02rem;
    line-height: 1.75;
    color: var(--muted);
    margin-bottom: 1.5rem;
  }

  .dark .body-copy p {
    color: rgba(255,255,255,0.6);
  }

  .body-copy strong {
    color: var(--ink);
    font-weight: 600;
  }

  .dark .body-copy strong {
    color: var(--white);
  }

  .ecosystem-grid {
    display: grid;
    grid-template-columns: repeat(6, 1fr);
    gap: 1.25rem;
    margin-top: 2.5rem;
  }

  .ecosystem-card {
    background: #fff;
    border: 1px solid var(--rule);
    border-radius: 12px;
    padding: 1.85rem 1.6rem;
    transition: all 0.25s cubic-bezier(0.16, 1, 0.3, 1);
    position: relative;
    overflow: hidden;
    grid-column: span 2;
    box-shadow: 0 1px 3px rgba(0, 0, 0, 0.02);
  }

  html.dark .ecosystem-card,
  .dark .ecosystem-card {
    background: #151413 !important;
    border-color: rgba(255, 255, 255, 0.1) !important;
    color: #f7f5f2 !important;
  }

  html.dark .ecosystem-card h3,
  .dark .ecosystem-card h3 {
    color: #ffffff !important;
  }

  html.dark .ecosystem-card p,
  .dark .ecosystem-card p {
    color: #aba49d !important;
  }

  .ecosystem-card.wide {
    grid-column: span 3;
  }

  .ecosystem-card:hover {
    border-color: rgba(162, 123, 92, 0.35);
    transform: translateY(-2px);
    box-shadow: 0 8px 24px rgba(0, 0, 0, 0.04);
  }

  .eco-icon {
    background: var(--rose-light);
    color: var(--rose);
    width: 48px;
    height: 48px;
    border-radius: 8px;
    display: flex;
    align-items: center;
    justify-content: center;
    margin-bottom: 1.25rem;
  }

  .ecosystem-card h3 {
    font-family: var(--font-playfair), serif;
    font-weight: 700;
    font-size: 1.35rem;
    margin-bottom: 0.75rem;
  }

  .ecosystem-card p {
    color: var(--muted);
    line-height: 1.65;
    font-size: 0.92rem;
  }

  /* Free AI Skin Analysis Metrics */
  .analysis-metrics-list {
    list-style: none;
    padding: 0;
    margin: 1.5rem 0 2rem;
    display: flex;
    flex-direction: column;
    gap: 0.95rem;
  }

  .analysis-metric-item {
    display: flex;
    align-items: flex-start;
    gap: 12px;
    font-size: 0.95rem;
    line-height: 1.5;
  }

  .metric-dot {
    width: 7px;
    height: 7px;
    border-radius: 50%;
    background: var(--rose);
    display: inline-block;
    flex-shrink: 0;
    margin-top: 7px;
  }

  .metric-content {
    display: flex;
    align-items: baseline;
    gap: 8px;
    flex-wrap: wrap;
    color: var(--muted);
  }

  .metric-title {
    color: var(--ink);
    font-weight: 600;
    white-space: nowrap;
  }

  .metric-sep {
    color: var(--muted);
    opacity: 0.6;
  }

  .metric-desc {
    color: var(--muted);
  }

  .how-it-works-card {
    background: var(--rose-light);
    border: 1px solid var(--rule);
    border-radius: 14px;
    padding: 2.25rem;
    display: flex;
    flex-direction: column;
    justifyContent: center;
    box-shadow: 0 1px 3px rgba(0, 0, 0, 0.02);
  }

  html.dark .how-it-works-card,
  .dark .how-it-works-card {
    background: #151413 !important;
    border-color: rgba(255, 255, 255, 0.1) !important;
  }

  .how-it-works-badge {
    display: inline-flex;
    align-items: center;
    gap: 6px;
    font-size: 0.72rem;
    letter-spacing: 0.14em;
    text-transform: uppercase;
    font-weight: 700;
    color: var(--rose);
    margin-bottom: 0.75rem;
  }

  .how-it-works-title {
    font-family: var(--font-playfair), serif;
    font-size: 1.6rem;
    font-weight: 700;
    margin-bottom: 0.75rem;
    color: var(--ink);
  }

  html.dark .how-it-works-title,
  .dark .how-it-works-title {
    color: #ffffff !important;
  }

  .how-it-works-desc {
    font-size: 0.94rem;
    line-height: 1.65;
    color: var(--muted);
    margin-bottom: 1.5rem;
  }

  .how-it-works-steps {
    display: flex;
    flex-direction: column;
    gap: 0.75rem;
    border-top: 1px solid var(--rule);
    padding-top: 1.25rem;
  }

  html.dark .how-it-works-steps,
  .dark .how-it-works-steps {
    border-top-color: rgba(255, 255, 255, 0.08) !important;
  }

  .how-step {
    display: flex;
    align-items: flex-start;
    gap: 12px;
  }

  .step-num {
    font-size: 0.72rem;
    font-weight: 700;
    letter-spacing: 0.08em;
    color: var(--rose);
    background: rgba(162, 123, 92, 0.12);
    padding: 2px 6px;
    border-radius: 4px;
    margin-top: 2px;
    flex-shrink: 0;
  }

  html.dark .step-num,
  .dark .step-num {
    background: rgba(255, 77, 148, 0.15) !important;
    color: #ff4d94 !important;
  }

  .step-name {
    display: block;
    font-size: 0.88rem;
    font-weight: 600;
    color: var(--ink);
  }

  html.dark .step-name,
  .dark .step-name {
    color: #ffffff !important;
  }

  .step-sub {
    font-size: 0.8rem;
    color: var(--muted);
    margin: 0;
    line-height: 1.4;
  }

  /* Founder card */
  .founder-card {
    background: var(--paper);
    border: 1px solid var(--rule);
    border-radius: 14px;
    padding: 2.25rem;
    display: flex;
    gap: 2.25rem;
    align-items: center;
    box-shadow: 0 1px 3px rgba(0,0,0,0.02);
  }

  html.dark .founder-card,
  .dark .founder-card {
    background: #141312 !important;
    border-color: rgba(255, 255, 255, 0.08) !important;
  }

  .founder-avatar {
    width: 76px;
    height: 76px;
    border-radius: 50%;
    overflow: hidden;
    position: relative;
    flex-shrink: 0;
    box-shadow: 0 4px 14px rgba(0, 0, 0, 0.08);
  }

  .honesty-list {
    display: flex;
    flex-direction: column;
    gap: 0.85rem;
  }

  .honesty-card {
    background: #ffffff;
    border: 1px solid #e8e2da;
    border-radius: 12px;
    padding: 1.35rem 1.5rem;
    transition: all 0.25s ease;
    box-shadow: 0 1px 3px rgba(0, 0, 0, 0.02);
    display: flex;
    flex-direction: column;
    gap: 0.5rem;
  }

  html.dark .honesty-card,
  .dark .honesty-card {
    background: #151413 !important;
    border-color: rgba(255, 255, 255, 0.1) !important;
    box-shadow: none !important;
  }

  .honesty-card:hover {
    transform: translateY(-2px);
    box-shadow: 0 6px 20px rgba(0, 0, 0, 0.04);
    border-color: #d1c7bc;
  }

  html.dark .honesty-card:hover,
  .dark .honesty-card:hover {
    border-color: rgba(255, 255, 255, 0.2) !important;
  }

  .honesty-card-header {
    display: flex;
    align-items: center;
    gap: 0.75rem;
  }

  .honesty-badge {
    font-size: 0.72rem;
    font-weight: 700;
    letter-spacing: 0.1em;
    color: var(--rose);
    background: var(--rose-light);
    padding: 0.2rem 0.55rem;
    border-radius: 4px;
  }

  html.dark .honesty-badge,
  .dark .honesty-badge {
    background: rgba(255, 77, 148, 0.15) !important;
    color: #ff4d94 !important;
  }

  .honesty-card h3 {
    font-family: var(--font-playfair), serif;
    font-weight: 700;
    font-size: 1.18rem;
    color: #11100f;
    line-height: 1.3;
    margin: 0;
  }

  html.dark .honesty-card h3,
  .dark .honesty-card h3 {
    color: #ffffff !important;
  }

  .honesty-card p {
    color: #57534e;
    line-height: 1.6;
    font-size: 0.92rem;
    margin: 0;
  }

  html.dark .honesty-card p,
  .dark .honesty-card p {
    color: #aba49d !important;
  }

  .cta {
    padding: 4.5rem 2rem;
    background: var(--rose);
    color: white;
    text-align: center;
  }

  .cta-box {
    max-width: 800px;
    margin: 0 auto;
  }

  .cta-box h2 {
    font-family: var(--font-playfair), serif;
    font-size: clamp(2.2rem, 6.5vw, 4rem);
    font-weight: 700;
    line-height: 1.12;
    margin-bottom: 1.25rem;
  }

  .cta-box p {
    color: rgba(255,255,255,0.88);
    font-size: 1.12rem;
    line-height: 1.6;
    margin-bottom: 2rem;
    font-family: var(--font-playfair), serif;
    font-style: normal;
  }

  .btn-row {
    display: flex;
    gap: 0.85rem;
    justify-content: center;
    flex-wrap: wrap;
  }

  .btn {
    display: inline-flex;
    align-items: center;
    gap: 8px;
    text-decoration: none;
    padding: 0.95rem 1.85rem;
    border-radius: 8px;
    font-size: 0.75rem;
    letter-spacing: 0.12em;
    text-transform: uppercase;
    font-weight: 700;
    transition: all 0.2s ease;
  }

  .btn.primary {
    background: #111;
    color: #fff;
    box-shadow: 0 4px 14px rgba(0,0,0,0.15);
  }

  html.dark .btn.primary,
  .dark .btn.primary {
    background: #ffffff !important;
    color: #0f0e0d !important;
  }

  html.dark .btn.primary:hover,
  .dark .btn.primary:hover {
    background: #e8e4df !important;
  }

  .btn.primary:hover {
    background: #000;
    transform: translateY(-1px);
    box-shadow: 0 6px 20px rgba(0,0,0,0.2);
  }

  .btn.secondary {
    background: rgba(255,255,255,0.12);
    color: #fff;
    border: 1px solid rgba(255,255,255,0.25);
  }

  .btn.secondary:hover {
    background: rgba(255,255,255,0.22);
    transform: translateY(-1px);
  }

  @media (max-width: 900px) {
    .hero-inner,
    .two-col,
    .honesty-row {
      grid-template-columns: 1fr !important;
      gap: 2rem;
    }

    .hero { padding: 3rem 1.25rem 0rem; }
    .section, .cta { padding: 3rem 1.25rem; }

    .ecosystem-grid {
      grid-template-columns: repeat(2, 1fr) !important;
      gap: 1.25rem;
    }
    .ecosystem-card {
      grid-column: span 1 !important;
    }
    .ecosystem-card.wide {
      grid-column: span 1 !important;
    }
    .ecosystem-card:last-child {
      grid-column: span 1 !important;
    }

    .hero-img {
      grid-column: span 1 !important;
      height: 360px;
      margin-top: 1.25rem;
    }

    .side-img {
      height: 260px;
      margin-top: 1.25rem;
    }

    .btn-row {
      flex-direction: column;
      width: 100%;
      gap: 0.75rem;
    }
    .btn { width: 100%; justify-content: center; }
  }

  @media (max-width: 600px) {
    .hero { padding: 2.5rem 1rem 0rem; }
    .section, .cta { padding: 2.75rem 1rem; }

    .ecosystem-grid {
      grid-template-columns: 1fr !important;
      gap: 1rem;
    }
    .ecosystem-card,
    .ecosystem-card.wide,
    .ecosystem-card:last-child {
      grid-column: span 1 !important;
      padding: 1.35rem 1.25rem !important;
    }

    .analysis-metrics-list {
      gap: 0.85rem;
      margin: 1.25rem 0 1.5rem;
    }
    .analysis-metric-item {
      gap: 10px;
      font-size: 0.9rem;
    }
    .metric-dot {
      margin-top: 6px;
    }
    .metric-content {
      display: block;
      line-height: 1.45;
    }
    .metric-title {
      display: inline;
      margin-right: 6px;
      white-space: normal;
    }
    .metric-sep {
      display: inline;
      margin-right: 6px;
    }
    .metric-desc {
      display: inline;
    }

    .how-it-works-card {
      padding: 1.5rem 1.25rem;
    }
    .how-it-works-title {
      font-size: 1.35rem;
    }

    .founder-card {
      flex-direction: column;
      align-items: flex-start;
      gap: 1.25rem;
      padding: 1.5rem 1.25rem;
    }
  }
      `}</style>

      <div className="about-page">
        {/* HERO */}
        <section className="hero">
          <div className="hero-inner">
            <div>
              <p className="eyebrow"><Star size={14}/> About Mirha &amp; Co.</p>
              <h1>
                Intelligence
                <br />
                meets skincare.
                <span>In your climate.</span>
              </h1>
            </div>

            <div>
              <p className="hero-copy">
                Beauty marketing rarely explains how local tap water, humidity, and UV index change what your skin needs. We combine clinical formulation research with free diagnostic tools for readers across the US, UK, Canada, Australia, and India.
              </p>
            </div>
          </div>
        </section>

        <div className="strip">
          Independent Research • 75+ City Water Audits • 70+ Brand Batch Checker • Climate-Aware Routines
        </div>

        {/* ECOSYSTEM */}
        <section className="section rose">
          <div className="inner">
            <div style={{ textAlign: "center", maxWidth: "760px", margin: "0 auto" }}>
              <p className="eyebrow" style={{ justifyContent: "center" }}>The Global Platform</p>
              <h2 className="section-title" style={{ fontSize: "clamp(2rem, 5vw, 3.2rem)" }}>
                Skincare shouldn&apos;t be guesswork.<span>Built for real climates worldwide.</span>
              </h2>
            </div>

            <div className="ecosystem-grid">
              <div className="ecosystem-card">
                <div className="eco-icon"><Droplets size={24} /></div>
                <h3>Global Water Audits</h3>
                <p>
                  Check tap water hardness (PPM), pH, and mineral load across 75+ cities in the US, UK, Canada, Australia, UAE, and India before choosing a cleanser.{" "}
                  <Link href="/water-quality" style={{ color: "var(--rose)", fontWeight: 600, textDecoration: "none" }}>Explore cities →</Link>
                </p>
              </div>

              <div className="ecosystem-card">
                <div className="eco-icon"><ShieldCheck size={24} /></div>
                <h3>Batch &amp; Expiry Lab</h3>
                <p>
                  Decode stamped factory batch codes across 70+ global luxury, K-beauty, and pharmacy brands to verify shelf life and freshness in seconds.{" "}
                  <Link href="/makeup" style={{ color: "var(--rose)", fontWeight: 600, textDecoration: "none" }}>Check a code →</Link>
                </p>
              </div>

              <div className="ecosystem-card">
                <div className="eco-icon"><BookOpen size={24} /></div>
                <h3>Climate Routine Builder</h3>
                <p>
                  A moisturizer built for dry winters will clog pores in coastal humidity. Build a 60-second routine matched to your local weather and water.{" "}
                  <Link href="/tools/routine" style={{ color: "var(--rose)", fontWeight: 600, textDecoration: "none" }}>Build routine →</Link>
                </p>
              </div>

              <div className="ecosystem-card">
                <div className="eco-icon"><Fingerprint size={24} /></div>
                <h3>Ingredient Checker</h3>
                <p>
                  Layering retinoids, acids, and brightening serums shouldn&apos;t cause barrier burns. Catch ingredient clashes before you apply them.{" "}
                  <Link href="/tools/ingredients" style={{ color: "var(--rose)", fontWeight: 600, textDecoration: "none" }}>Check actives →</Link>
                </p>
              </div>

              <div className="ecosystem-card">
                <div className="eco-icon"><Brain size={24} /></div>
                <h3>Clinical Research Desk</h3>
                <p>
                  Plain-English breakdowns of UV filters, retinoids, and barrier repair—written without hype or sponsored spin.{" "}
                  <Link href="/blog" style={{ color: "var(--rose)", fontWeight: 600, textDecoration: "none" }}>Read journal →</Link>
                </p>
              </div>

              <div className="ecosystem-card">
                <div className="eco-icon"><Coins size={24} /></div>
                <h3>Beauty Dupe Finder</h3>
                <p>
                  Compare luxury skincare and makeup formulas against proven pharmacy alternatives with similar active profiles.{" "}
                  <Link href="/tools/dupes" style={{ color: "var(--rose)", fontWeight: 600, textDecoration: "none" }}>Find dupes →</Link>
                </p>
              </div>
            </div>
          </div>
        </section>

        {/* FREE SKIN ANALYSIS */}
        <section className="section" style={{ borderTop: "1px solid var(--rule)" }}>
          <div className="inner two-col">
            <div className="body-copy">
              <p className="eyebrow" style={{ color: "var(--rose)" }}><Fingerprint size={14}/> Instant Diagnostics</p>
              <h2 className="section-title">
                Free AI Skin Analysis.
                <span>Understand your skin, instantly.</span>
              </h2>
              <p>
                Skip the guesswork of trial-and-error products. Upload a single selfie to analyze your skin&apos;s health across four critical metrics:
              </p>

              <ul className="analysis-metrics-list">
                <li className="analysis-metric-item">
                  <span className="metric-dot" aria-hidden="true" />
                  <div className="metric-content">
                    <strong className="metric-title">Moisture Barrier</strong>
                    <span className="metric-sep">—</span>
                    <span className="metric-desc">detects trans-epidermal water loss and flaking</span>
                  </div>
                </li>
                <li className="analysis-metric-item">
                  <span className="metric-dot" aria-hidden="true" />
                  <div className="metric-content">
                    <strong className="metric-title">Pore Congestion</strong>
                    <span className="metric-sep">—</span>
                    <span className="metric-desc">identifies blackheads, whiteheads, and clogged zones</span>
                  </div>
                </li>
                <li className="analysis-metric-item">
                  <span className="metric-dot" aria-hidden="true" />
                  <div className="metric-content">
                    <strong className="metric-title">Inflamed Redness</strong>
                    <span className="metric-sep">—</span>
                    <span className="metric-desc">tracks sensitive areas, flushing, and irritation</span>
                  </div>
                </li>
                <li className="analysis-metric-item">
                  <span className="metric-dot" aria-hidden="true" />
                  <div className="metric-content">
                    <strong className="metric-title">Sebum Levels</strong>
                    <span className="metric-sep">—</span>
                    <span className="metric-desc">measures hyper-secretion and oily T-zone shine</span>
                  </div>
                </li>
              </ul>
            </div>

            <div className="how-it-works-card">
              <div className="how-it-works-badge">
                <Fingerprint size={14} /> How it works
              </div>
              <h3 className="how-it-works-title">
                3-Step Climate Skin Diagnosis
              </h3>
              <p className="how-it-works-desc">
                Upload a clean photo. The AI diagnoses your concerns, calculates your localized environmental factors (like seasonal humidity and water hardness), and generates a custom, pH-balanced routine instantly.
              </p>

              <div className="how-it-works-steps">
                <div className="how-step">
                  <span className="step-num">01</span>
                  <div>
                    <strong className="step-name">Selfie capture</strong>
                    <p className="step-sub">Neutral lighting, zero filters</p>
                  </div>
                </div>
                <div className="how-step">
                  <span className="step-num">02</span>
                  <div>
                    <strong className="step-name">Climate mapping</strong>
                    <p className="step-sub">Local tap water hardness &amp; humidity</p>
                  </div>
                </div>
                <div className="how-step">
                  <span className="step-num">03</span>
                  <div>
                    <strong className="step-name">Barrier regimen</strong>
                    <p className="step-sub">Active conflict-free recommendations</p>
                  </div>
                </div>
              </div>

              <Link href="/tools/analysis" className="btn primary" style={{ display: "inline-flex", justifyContent: "center", width: "100%", marginTop: "1.5rem" }}>
                Start Free Skin Scan →
              </Link>
            </div>
          </div>
        </section>

        {/* WHY THIS EXISTS */}
        <section className="section">
          <div className="inner two-col">
            <div className="body-copy">
              <p className="eyebrow">Why we built this</p>
              <h2 className="section-title">
                Skincare is noisy.
                <span>Buying shouldn&apos;t be.</span>
              </h2>
              <p>
                Every week there is a new active, a new ingredient trend, or a multi-step routine claiming to fix everything. But your skin doesn&apos;t need ten steps. It needs consistency.
              </p>
              <p>
                <strong>Mirha &amp; Co. exists to slow that decision down.</strong> 
              </p>
              <p>
                We look at the formulation details, the price point, and the local environmental factors before curating any product. Our goal is to give you honest, straightforward facts, so you can make decisions that actually make sense for your skin.
              </p>
            </div>
            <div className="img-wrap side-img">
              <Image 
                src="/images/about-lifestyle.png" 
                alt="Personalized skincare routine" 
                fill 
                sizes="(max-width: 900px) 100vw, 40vw"
              />
            </div>
          </div>
        </section>

        {/* MEET THE FOUNDER */}
        {/* HONESTY & ETHICS */}
        <section className="section honesty-section">
          <div className="inner two-col">
            <div>
              <p className="eyebrow">Editorial Standards</p>
              <h2 className="section-title">
                Honest research.
                <span style={{ color: "var(--rose)" }}>No pretending.</span>
              </h2>
              <div className="img-wrap side-img" style={{ height: "300px", marginTop: "1.5rem" }}>
                <Image 
                  src="/images/about-hand.png" 
                  alt="Expertly curated products" 
                  fill 
                  sizes="100vw"
                />
              </div>
            </div>

            <div className="honesty-list">
              <div className="honesty-card">
                <div className="honesty-card-header">
                  <span className="honesty-badge">01</span>
                  <h3>Real Curation, Not Fake Testing</h3>
                </div>
                <p>
                  We don&apos;t pretend to personally test thousands of bottles in a laboratory. Our picks are based on clinical literature, formulation analysis, and verified regional data. We tell you exactly where the facts come from.
                </p>
              </div>

              <div className="honesty-card">
                <div className="honesty-card-header">
                  <span className="honesty-badge">02</span>
                  <h3>Education, Not Medical Advice</h3>
                </div>
                <p>
                  We share skincare science and ingredient analysis to help you understand your products. Persistent acne, rosacea, or medical skin concerns require a licensed dermatologist.
                </p>
              </div>

              <div className="honesty-card">
                <div className="honesty-card-header">
                  <span className="honesty-badge">03</span>
                  <h3>Transparent Disclosures</h3>
                </div>
                <p>
                  Affiliate links and advertising help keep our diagnostic tools free for everyone worldwide. Our editorial picks remain independent—if a popular sunscreen leaves a white cast or clogs pores, we say so.
                </p>
              </div>
            </div>
          </div>
        </section>

        {/* COLLABORATIONS / BRAND PARTNERSHIPS */}
        <section id="collab" className="section rose" style={{ borderTop: "1px solid var(--rule)" }}>
          <div className="inner" style={{ maxWidth: "760px", margin: "0 auto", textAlign: "center" }}>
            <p className="eyebrow" style={{ justifyContent: "center" }}>Brands, Partnerships &amp; Investor Relations</p>
            <h2 className="section-title">
              Feature Your Brand on Mirha &amp; Co.
              <span style={{ fontSize: "clamp(1.35rem, 3.4vw, 2.2rem)" }}>Product listings, global sponsorships &amp; strategic inquiries.</span>
            </h2>
            <p style={{ color: "var(--muted)", marginBottom: "1rem", fontSize: "0.96rem", lineHeight: "1.7" }}>
              Building a skincare or beauty brand? Submit your products for formulation indexing, climate-matched placement, or editorial spotlights reaching readers across the US, UK, Canada, Australia, and India—or explore our{" "}
              <Link href="/b2b" style={{ color: "var(--rose)", fontWeight: 600, textDecoration: "none" }}>climate recommendation API</Link>.
            </p>
            <p style={{ color: "var(--muted)", marginBottom: "1.75rem", fontSize: "0.9rem", lineHeight: "1.6" }}>
              For brand placements, sponsored tool picks, or press inquiries, email{" "}
              <a href="mailto:mirhalabs@gmail.com?subject=Brand%20Collaboration%20Inquiry" style={{ color: "var(--rose)", fontWeight: 700, textDecoration: "none" }}>
                mirhalabs@gmail.com
              </a>{" "}
              or view our{" "}
              <Link href="/collab" style={{ color: "var(--rose)", fontWeight: 600, textDecoration: "underline" }}>
                2026 Media Kit &amp; Rate Card
              </Link>
              .
            </p>
          </div>
        </section>

        {/* FOUNDER NOTE — CLEANLY PLACED AT THE BOTTOM */}
        <section className="section" style={{ borderTop: "1px solid var(--rule)", paddingTop: "3.5rem", paddingBottom: "3.5rem" }}>
          <div className="inner" style={{ maxWidth: "880px", margin: "0 auto" }}>
            <div className="founder-card">
              <div className="founder-avatar">
                <Image 
                  src="/images/tanvir.png" 
                  alt="Tanvir Khan — Founder" 
                  fill 
                  style={{ objectFit: "cover" }}
                  sizes="80px"
                />
              </div>
              <div style={{ flex: 1, minWidth: 0 }}>
                <p className="eyebrow" style={{ marginBottom: "0.25rem" }}>Behind the Platform</p>
                <h3 style={{ 
                  fontFamily: "var(--font-playfair), serif", 
                  fontSize: "1.45rem", 
                  fontWeight: 700, 
                  marginBottom: "0.45rem",
                  color: "var(--ink)"
                }}>
                  Founded by Tanvir Khan
                </h3>
                <p style={{ 
                  fontSize: "0.93rem", 
                  lineHeight: "1.65", 
                  color: "var(--muted)",
                  margin: 0
                }}>
                  Drawing on over 8 years of sourcing and operations experience across beauty brands including MAC, Kama Ayurveda, and Forest Essentials, Tanvir built Mirha &amp; Co. to bring climate-aware, transparent skincare research to readers worldwide.
                </p>
                <div style={{ marginTop: "0.85rem", display: "flex", gap: "1.2rem", fontSize: "0.82rem", flexWrap: "wrap" }}>
                  <a href="mailto:tanizcoldz@gmail.com" style={{ color: "var(--rose)", textDecoration: "none", fontWeight: 600 }}>tanizcoldz@gmail.com</a>
                  <a href="https://www.linkedin.com/in/tanvir-khan-849b003a6/" target="_blank" rel="noopener noreferrer" style={{ color: "var(--rose)", textDecoration: "none", fontWeight: 600 }}>LinkedIn →</a>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* CTA */}
        <section className="cta">
          <div className="cta-box">
            <h2>Your routine, simplified.</h2>
            <p>
              Explore our global skincare guides, check your city&apos;s tap water hardness, or verify product batch codes in seconds.
            </p>

            <div className="btn-row">
              <Link href="/blog" className="btn primary">
                Explore Research Journal
              </Link>
              <Link href="/tools/routine" className="btn secondary">
                Build a Routine
              </Link>
              <Link href="/makeup" className="btn secondary">
                Check Batch Expiry
              </Link>
            </div>
          </div>
        </section>
      </div>
    </main>
  );
}
