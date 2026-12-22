import Link from "next/link";
import Image from "next/image";
import { ArrowRight, Layers, Droplet, Flower, Coins, Compass } from "lucide-react";
import { PRODUCTS } from "@/lib/products";

export const revalidate = 86400;
import { Locale, DICTIONARY, RTL_LOCALES } from "@/lib/globalization";
import FaceScannerUI from "@/components/FaceScannerUI";
import heroIndianFace from "@/components/hero_indian_face.png";
import ShopFilterClientLazy from "@/components/ShopFilterClientLazy";
import { DussehraHeroBadge } from "@/components/DussehraVisuals";

const TICKER_HIGHLIGHTS = [
  { label: "1 Free Weekly AI Skin & Barrier Scan", href: "/tools/analysis" },
  { label: "All B2C Skincare Tools 100% Free", href: "/tools" },
  { label: "Winter Barrier & Smog Recovery Guide", href: "/blog/winter-skincare-pollution-routine-india" },
  { label: "Climate & City Hard Water TDS Audit", href: "/tools/hard-water" },
  { label: "AM & PM Climate Routine Builder", href: "/tools/routine" },
  { label: "Ingredient Conflict & Safety Decoder", href: "/tools/ingredients" },
  { label: "Brand Collaborations & Media Kit", href: "/collab" },
  { label: "B2B Skincare Widget & API", href: "/b2b" },
  { label: "Curated K-Beauty Collection", href: "/k-beauty" },
  { label: "100% Independent & Science-Backed", href: "/about" },
];

type Product = {
  id: number;
  name: string;
  brand: string;
  category: string;
  subcat: string;
  mrp: number;
  price: number;
  rating: number;
  reviews: string;
  asin: string;
  badge?: string;
  description: string;
  specs?: Record<string, string | undefined>;
  tags?: string[];
  concerns?: string[];
  skinTypes?: string[];
  ingredients?: string[];
  bestFor?: string[];
  notIdealFor?: string[];
  image: string;
  link?: string;
  hideFromShop?: boolean;
};

const PRODUCT_LIST = (PRODUCTS as unknown as Product[]).filter((p) => !p.hideFromShop);

const EDITOR_PICK_CONFIG = [
  { asin: "B016NRXO06", badge: "GENTLE RESET" },
  { asin: "B00PBX3L7K", badge: "GLASS SKIN" },
  { asin: "B0BNLHLGF9", badge: "BARRIER REPAIR" },
  { asin: "B0B881GN1P", badge: "VIRAL K-BEAUTY" },
  { asin: "B08D3L4BQP", badge: "DEWY SHIELD" },
  { asin: "B0BPC8KG73", badge: "CULT FAVORITE" },
];

function EditorPick({ product }: { product: Product }) {
  return (
    <Link href={`/product/${product.asin}`} className="editor-pick" title={product.name}>
      <div className="editor-pick-img-box">
        <Image src={product.image} alt={product.name} width={300} height={140} style={{ objectFit: 'contain' }} />
      </div>
      <span>{product.badge || product.subcat}</span>
    </Link>
  );
}

export default function BeautyShopPage() {
  const locale = "en" as Locale;
  const isRtl = RTL_LOCALES.includes(locale);
  const t = (key: string) => DICTIONARY[locale]?.[key] || DICTIONARY.en[key] || key;




  const picks = EDITOR_PICK_CONFIG.map((cfg) => {
    const product = PRODUCT_LIST.find((p) => p.asin === cfg.asin);
    return product ? { ...product, badge: cfg.badge || product.badge } : null;
  }).filter(Boolean) as Product[];
  const editorPicks = picks.length ? picks : PRODUCT_LIST.slice(0, 6);

  return (
    <main className="mirha-home">
      <style>{`
        .mirha-home {
          background: transparent;
          color: #161412;
          min-height: 100vh;
          font-family: 'DM Sans', sans-serif;
        }

        .home-shell {
          max-width: 1180px;
          margin: 0 auto;
          padding: 0 24px;
        }

        .hero {
          min-height: 560px;
          display: grid;
          grid-template-columns: minmax(0, 1.05fr) minmax(320px, 0.95fr);
          align-items: center;
          gap: 48px;
          padding: 74px 0 54px;
        }

        .eyebrow {
          color: #fc2779;
          font-size: 10px;
          letter-spacing: 0.28em;
          text-transform: uppercase;
          font-weight: 700;
          margin: 0 0 18px;
        }

        .hero h1 {
          font-family: var(--font-playfair), serif;
          font-size: clamp(46px, 6.5vw, 84px);
          line-height: 0.98;
          letter-spacing: -0.02em;
          font-weight: 600;
          max-width: 760px;
          margin: 0;
          background: linear-gradient(135deg, #161412 0%, #7d5e4b 25%, #bf857b 50%, #7d5e4b 75%, #161412 100%);
          background-size: 200% auto;
          -webkit-background-clip: text;
          -webkit-text-fill-color: transparent;
          animation: textShine 4.5s linear infinite;
        }

        @keyframes textShine {
          0% {
            background-position: 0% center;
          }
          100% {
            background-position: -200% center;
          }
        }

        .hero-copy {
          max-width: 520px;
          color: #756b63;
          font-size: 16px;
          line-height: 1.8;
          margin: 22px 0 28px;
        }

        .hero-actions {
          display: flex;
          gap: 12px;
          flex-wrap: wrap;
        }

        .saas-loop {
          display: grid;
          grid-template-columns: repeat(4, minmax(0, 1fr));
          gap: 10px;
          margin-top: 26px;
          max-width: 660px;
        }

        .saas-loop-item {
          border: 1px solid rgba(227, 216, 206, 0.9);
          background: rgba(255, 255, 255, 0.65);
          backdrop-filter: blur(10px);
          -webkit-backdrop-filter: blur(10px);
          border-radius: 14px;
          padding: 13px 14px;
          transition: border-color 0.25s ease, transform 0.25s ease, box-shadow 0.25s ease;
        }

        .saas-loop-item:hover {
          border-color: rgba(252, 39, 121, 0.35);
          transform: translateY(-2px);
          box-shadow: 0 8px 22px rgba(22, 20, 18, 0.04);
        }

        .saas-loop-item small {
          display: block;
          color: #fc2779;
          font-size: 9px;
          letter-spacing: 0.18em;
          text-transform: uppercase;
          font-weight: 700;
          margin-bottom: 6px;
        }

        .saas-loop-item b {
          display: block;
          color: #161412;
          font-size: 12px;
          line-height: 1.35;
          font-weight: 700;
        }

        .primary-btn,
        .secondary-btn {
          min-height: 48px;
          border-radius: 999px;
          padding: 0 22px;
          display: inline-flex;
          align-items: center;
          justify-content: center;
          gap: 9px;
          font-size: 11px;
          letter-spacing: 0.16em;
          text-transform: uppercase;
          font-weight: 700;
          text-decoration: none;
          transition: transform 0.22s ease, background 0.22s ease, border-color 0.22s ease, box-shadow 0.22s ease;
        }

        .primary-btn {
          background: #161412;
          color: #fff;
          box-shadow: 0 10px 24px rgba(22, 20, 18, 0.12);
        }

        .primary-btn:hover {
          background: #fc2779;
          transform: translateY(-2px);
          box-shadow: 0 14px 28px rgba(252, 39, 121, 0.24);
        }

        .secondary-btn {
          border: 1px solid #d8cdc3;
          color: #161412;
          background: rgba(255,255,255,0.62);
          backdrop-filter: blur(8px);
        }

        .secondary-btn:hover {
          border-color: #fc2779;
          transform: translateY(-2px);
        }

        .hero-visuals {
          position: relative;
          width: 100%;
          min-height: 540px;
          display: flex;
          flex-direction: column;
          align-items: center;
          justify-content: center;
        }

        .ai-stack {
          display: grid;
          grid-template-columns: 1.1fr 0.9fr;
          gap: 20px;
          width: 100%;
          max-width: 640px;
          margin: 0 auto;
          align-items: stretch;
        }

        .ai-stack-left {
          display: flex;
          flex-direction: column;
          gap: 20px;
          order: 1;
        }

        .ai-card {
          box-sizing: border-box;
          position: relative;
          background: rgba(255, 255, 255, 0.7);
          backdrop-filter: blur(16px);
          -webkit-backdrop-filter: blur(16px);
          border: 1px solid rgba(255, 255, 255, 0.8);
          border-radius: 20px;
          box-shadow: 0 24px 60px rgba(0, 0, 0, 0.05), inset 0 1px 0 rgba(255,255,255,1);
          padding: 24px;
          transition: transform 0.4s cubic-bezier(0.16, 1, 0.3, 1), box-shadow 0.4s;
          cursor: pointer;
          width: 100%;
          text-decoration: none !important;
        }

        .ai-card:hover {
          transform: translateY(-4px);
          border-color: rgba(252, 39, 121, 0.28);
          box-shadow: 0 28px 64px rgba(0, 0, 0, 0.07), inset 0 1px 0 rgba(255,255,255,1);
          z-index: 10;
        }

        .ai-card-scanner {
          order: 2;
          width: 100%;
          height: 100%;
          min-height: 440px;
          padding: 0;
          overflow: hidden;
        }

        .ai-card-header {
          display: flex;
          align-items: center;
          gap: 12px;
          margin-bottom: 0;
        }

        .ai-icon {
          width: 40px;
          height: 40px;
          border-radius: 50%;
          background: #ffffff;
          border: 1px solid rgba(22, 20, 18, 0.08);
          box-shadow: 0 4px 12px rgba(0, 0, 0, 0.02);
          display: flex;
          align-items: center;
          justify-content: center;
          color: #fc2779;
          flex-shrink: 0;
          transition: all 0.3s cubic-bezier(0.16, 1, 0.3, 1);
        }

        .ai-card:hover .ai-icon {
          background: #fc2779;
          color: #ffffff;
          border-color: #fc2779;
          box-shadow: 0 8px 20px rgba(252, 39, 121, 0.25);
          transform: scale(1.05);
        }
        
        .ai-card h3 {
          font-family: var(--font-playfair), serif;
          font-size: 17px;
          font-weight: 600;
          margin: 0;
          color: #161412;
          letter-spacing: -0.01em;
        }
        
        .ai-card p {
          font-family: var(--font-dm-sans), sans-serif;
          font-size: 9px;
          color: #8d8178;
          margin: 3px 0 0;
          line-height: 1.2;
          letter-spacing: 0.12em;
          text-transform: uppercase;
          font-weight: 600;
        }

        .trust-row {
          display: flex;
          justify-content: center;
          align-items: center;
          gap: 24px;
          padding: 24px 12px 0;
          flex-wrap: wrap;
          width: 100%;
        }

        .trust-item {
          display: flex;
          align-items: center;
          gap: 8px;
          color: #8d8178;
          font-size: 10px;
          letter-spacing: 0.15em;
          text-transform: uppercase;
          font-weight: 600;
          font-family: var(--font-dm-sans), sans-serif;
        }

        .trust-bullet {
          width: 5px;
          height: 5px;
          border-radius: 50%;
          background: #fc2779;
          flex-shrink: 0;
          display: inline-block;
        }

        /* ── Ticker belt ─────────────────────────── */
        .ticker-belt {
          border-top: 1px solid #e6dcd2;
          border-bottom: 1px solid #e6dcd2;
          overflow: hidden;
          background: #faf6f0;
          padding: 0;
          height: 40px;
          display: flex;
          align-items: center;
        }

        .ticker-belt:hover .ticker-track {
          animation-play-state: paused;
        }

        .ticker-track {
          display: flex;
          gap: 0;
          animation: ticker-scroll 45s linear infinite;
          white-space: nowrap;
          will-change: transform;
        }

        .ticker-item {
          display: inline-flex;
          align-items: center;
          gap: 16px;
          padding: 0 28px;
          font-size: 9.5px;
          letter-spacing: 0.2em;
          text-transform: uppercase;
          font-weight: 700;
          color: #8c8075;
          font-family: 'DM Sans', sans-serif;
          flex-shrink: 0;
          text-decoration: none;
          transition: color 0.2s ease;
        }

        .ticker-item:hover {
          color: #fc2779;
        }

        .ticker-dot {
          width: 4px;
          height: 4px;
          border-radius: 50%;
          background: #fc2779;
          flex-shrink: 0;
        }

        :global(html.dark) .ticker-belt {
          background: rgba(255, 255, 255, 0.03);
          border-top-color: rgba(255, 255, 255, 0.08);
          border-bottom-color: rgba(255, 255, 255, 0.08);
        }

        :global(html.dark) .ticker-item {
          color: #cbbdb2;
        }

        :global(html.dark) .ticker-item:hover {
          color: #fc2779;
        }

        @keyframes ticker-scroll {
          from { transform: translateX(0); }
          to   { transform: translateX(-50%); }
        }

        /* Mobile ticker bleed correction */
        @media (max-width: 640px) {
          .ticker-belt-wrapper { margin: 0 -16px; }
          .ticker-item { padding: 0 18px; gap: 12px; font-size: 9px; }
          .ticker-track { animation-duration: 30s; }
        }

        /* SaaS Flow Strip hover */
        .saas-flow-step {
          transition: background 0.2s ease;
        }
        .saas-flow-step:hover {
          background: #fffaf4;
        }

        .section {
          padding: 46px 0;
          border-top: 1px solid #e6dcd2;
        }

        .section-head {
          display: flex;
          align-items: flex-end;
          justify-content: space-between;
          gap: 20px;
          margin-bottom: 22px;
        }

        .section-head h2 {
          font-family: 'DM Serif Display', serif;
          font-size: clamp(30px, 4vw, 44px);
          font-weight: 400;
          margin: 0;
          line-height: 1.05;
        }

        .section-head p,
        .section-head span {
          color: #93877d;
          font-size: 12px;
          line-height: 1.7;
          margin: 0;
        }

        .ritual-grid {
          display: grid;
          grid-template-columns: repeat(3, minmax(0, 1fr));
          gap: 16px;
        }

        .ritual-card {
          background: #ffffff;
          border: 1px solid #e8ded4;
          border-radius: 20px;
          padding: 26px 24px;
          display: flex;
          flex-direction: column;
          justify-content: space-between;
          text-decoration: none;
          color: inherit;
          transition: transform 0.25s ease, border-color 0.25s ease, box-shadow 0.25s ease;
          box-shadow: 0 4px 14px rgba(22, 20, 18, 0.03);
        }

        .ritual-card:hover {
          transform: translateY(-4px);
          border-color: #fc2779;
          box-shadow: 0 16px 32px rgba(252, 39, 121, 0.08);
        }

        html.dark .ritual-card, .dark .ritual-card {
          background: #181615;
          border-color: rgba(255, 255, 255, 0.1);
          box-shadow: none;
        }

        html.dark .ritual-card:hover, .dark .ritual-card:hover {
          border-color: #fc2779;
        }

        @media (max-width: 900px) {
          .ritual-grid {
            grid-template-columns: 1fr;
            gap: 10px;
          }
          .ritual-card {
            padding: 16px 18px;
            border-radius: 16px;
          }
          .ritual-card h3 {
            font-size: 18px !important;
            margin: 6px 0 4px !important;
          }
          .ritual-card p {
            font-size: 12.5px !important;
            line-height: 1.45 !important;
            margin: 0 0 12px !important;
          }
        }

        .concern-grid {
          display: grid;
          grid-template-columns: repeat(3, minmax(0, 1fr));
          gap: 12px;
        }

        .concern-card {
          background: #ffffff;
          border: 1px solid #e8ded4;
          border-radius: 16px;
          padding: 28px 24px;
          min-height: 160px;
          display: flex;
          flex-direction: column;
          text-align: left;
          cursor: pointer;
          transition: all 0.3s cubic-bezier(0.16, 1, 0.3, 1);
          box-shadow: 0 4px 14px rgba(22, 20, 18, 0.03);
        }

        .concern-card:hover,
        .concern-card.active {
          transform: translateY(-4px);
          border-color: #fc2779;
          background: #fffaf4;
          box-shadow: 0 16px 32px rgba(252, 39, 121, 0.08);
        }

        .concern-card small {
          color: #fc2779;
          font-size: 11px;
          letter-spacing: 0.2em;
          text-transform: uppercase;
          font-weight: 700;
          opacity: 0.8;
        }

        .concern-card h3 {
          margin: 16px 0 10px;
          font-size: 20px;
          font-weight: 600;
          line-height: 1.2;
          color: #161412;
        }

        .concern-card p {
          color: #756b63;
          font-size: 14px;
          line-height: 1.6;
          margin: 0;
          margin-top: auto;
        }

        .desk {
          background: linear-gradient(145deg, #161412 0%, #1f1b18 100%);
          color: #fbf7f1;
          border-radius: 20px;
          border: 1px solid rgba(255, 255, 255, 0.08);
          padding: 28px;
          display: grid;
          grid-template-columns: minmax(0, 1fr) minmax(320px, 0.75fr);
          gap: 28px;
          align-items: center;
          box-shadow: 0 24px 50px rgba(22, 20, 18, 0.14);
        }

        .desk h2 {
          font-family: 'DM Serif Display', serif;
          font-size: clamp(28px, 4vw, 44px);
          line-height: 1.05;
          font-weight: 400;
          margin: 0 0 12px;
        }

        .desk p {
          color: rgba(255,255,255,0.58);
          font-size: 14px;
          line-height: 1.75;
          margin: 0;
          max-width: 600px;
        }

        .desk-actions {
          display: flex;
          flex-direction: column;
          gap: 0;
        }

        .desk-actions a {
          border: none;
          border-bottom: 1px solid rgba(255, 255, 255, 0.08);
          border-radius: 0;
          padding: 16px 8px;
          display: flex;
          justify-content: space-between;
          align-items: center;
          color: rgba(255, 255, 255, 0.85);
          text-decoration: none;
          transition: all 0.3s cubic-bezier(0.16, 1, 0.3, 1);
        }

        .desk-actions a:last-child {
          border-bottom: none;
        }

        .desk-actions a:hover {
          color: #ffffff;
          padding-left: 16px;
          background: rgba(255, 255, 255, 0.02);
        }

        .desk-actions svg {
          transition: transform 0.3s cubic-bezier(0.16, 1, 0.3, 1), color 0.3s;
          color: rgba(255, 255, 255, 0.35);
        }

        .desk-actions a:hover svg {
          transform: translateX(4px) !important;
          color: #fc2779;
        }

        .desk-actions small {
          display: block;
          color: #fc2779;
          font-size: 9px;
          letter-spacing: 0.18em;
          text-transform: uppercase;
          margin-bottom: 4px;
          font-weight: 600;
        }

        .desk-actions b {
          font-size: 15px;
          font-weight: 500;
        }

        .editor-grid {
          display: grid;
          grid-template-columns: repeat(6, minmax(0, 1fr));
          gap: 12px;
        }

        .editor-pick {
          min-height: 194px;
          border-radius: 12px;
          background: #fff;
          border: 1px solid #e8ded4;
          padding: 14px;
          display: flex;
          flex-direction: column;
          justify-content: space-between;
          text-decoration: none;
          transition: transform 0.2s, border-color 0.2s;
        }

        .editor-pick:hover {
          transform: translateY(-2px);
          border-color: #fc2779;
        }

        .editor-pick-img-box {
          background: #fff;
          border: 1px solid #e8ded4;
          border-radius: 8px;
          padding: 8px;
          display: flex;
          align-items: center;
          justify-content: center;
          height: 110px;
          overflow: hidden;
        }

        .editor-pick-img-box img {
          max-width: 100%;
          max-height: 100%;
          object-fit: contain;
        }

        .editor-pick span {
          color: #8c8179;
          font-size: 9px;
          letter-spacing: 0.16em;
          text-transform: uppercase;
          margin-top: 10px;
        }

        .filters {
          display: grid;
          gap: 14px;
          margin-bottom: 24px;
        }

        .search-box {
          background: #fffaf4;
          border: 1px solid #ded3ca;
          border-radius: 10px;
          display: flex;
          align-items: center;
          gap: 12px;
          padding: 0 16px;
        }

        .search-box input {
          flex: 1;
          border: 0;
          outline: 0;
          background: transparent;
          color: #161412;
          padding: 16px 0;
          font-size: 14px;
          min-width: 0;
        }

        .search-box button {
          border: 0;
          background: transparent;
          color: #8c8179;
          cursor: pointer;
          font-size: 18px;
        }

        .filter-row {
          display: flex;
          flex-wrap: wrap;
          gap: 8px;
        }

        .filter-row button {
          border: 1px solid #ded3ca;
          background: #fffaf4;
          color: #756b63;
          border-radius: 999px;
          padding: 9px 14px;
          font-size: 11px;
          cursor: pointer;
          transition: all 0.2s;
        }

        .filter-row button.active {
          border-color: #fc2779;
          background: #fff0e8;
          color: #fc2779;
        }

        .shop-grid {
          display: grid;
          grid-template-columns: repeat(4, minmax(0, 1fr));
          gap: 14px;
        }

        .product-card {
          background: #fffaf4;
          border: 1px solid #e4d9cf;
          border-radius: 12px;
          overflow: hidden;
          color: inherit;
          text-decoration: none;
          display: flex;
          flex-direction: column;
          min-height: 492px;
          transition: transform 0.2s, border-color 0.2s, box-shadow 0.2s;
        }

        .product-card:hover {
          transform: translateY(-3px);
          border-color: #fc2779;
          box-shadow: 0 18px 48px rgba(40, 28, 20, 0.08);
        }

        .product-image {
          background: #fff;
          aspect-ratio: 1 / 1;
          padding: 18px;
          display: flex;
          align-items: center;
          justify-content: center;
          overflow: hidden;
          border-radius: 10px;
          margin: 12px 12px 0 12px;
          border: 1px solid #eee5dd;
        }

        .product-body {
          padding: 16px;
          display: flex;
          flex-direction: column;
          gap: 7px;
          flex: 1;
        }

        .product-kicker {
          display: flex;
          justify-content: space-between;
          align-items: center;
          gap: 10px;
          color: #9c9188;
          font-size: 9px;
          letter-spacing: 0.14em;
          text-transform: uppercase;
        }

        .product-kicker b {
          color: #fc2779;
          font-weight: 700;
        }

        .product-body h3 {
          font-size: 16px;
          line-height: 1.25;
          margin: 0;
          display: -webkit-box;
          -webkit-line-clamp: 2;
          -webkit-box-orient: vertical;
          overflow: hidden;
        }

        .product-brand {
          margin: 0;
          color: #a2968c;
          font-size: 11px;
        }

        .product-use {
          margin: 0;
          color: #756b63;
          font-size: 12px;
          line-height: 1.55;
          display: -webkit-box;
          -webkit-line-clamp: 3;
          -webkit-box-orient: vertical;
          overflow: hidden;
        }

        .product-price-row {
          margin-top: auto;
          display: flex;
          align-items: baseline;
          gap: 9px;
        }

        .product-price-row span {
          font-family: 'Bebas Neue', sans-serif;
          font-size: 28px;
          letter-spacing: 0.02em;
          text-transform: none;
        }

        .product-price-row em {
          color: #2d8a5c;
          font-size: 11px;
          font-style: normal;
        }

        .product-footer {
          border-top: 1px solid #eee5dd;
          padding: 12px 16px;
          display: flex;
          align-items: center;
          justify-content: space-between;
          color: #9a8f86;
          font-size: 10px;
          letter-spacing: 0.14em;
          text-transform: uppercase;
        }

        .empty-state {
          background: #fffaf4;
          border: 1px solid #e4d9cf;
          border-radius: 12px;
          padding: 46px 20px;
          text-align: center;
        }

        .empty-state h3 {
          font-family: 'DM Serif Display', serif;
          font-size: 28px;
          font-weight: 400;
          margin: 0 0 10px;
        }

        .empty-state p {
          color: #756b63;
          margin: 0 0 18px;
        }

        .empty-state button {
          border: 1px solid #fc2779;
          color: #fc2779;
          background: #fff0e8;
          border-radius: 999px;
          padding: 10px 16px;
          cursor: pointer;
        }

        .method-grid {
          display: grid;
          grid-template-columns: repeat(4, minmax(0, 1fr));
          border: 1px solid #e2d7cd;
          border-radius: 12px;
          overflow: hidden;
          background: #fffaf4;
        }

        .method-grid div {
          padding: 20px;
          border-right: 1px solid #e2d7cd;
        }

        .method-grid div:last-child {
          border-right: 0;
        }

        .method-grid small {
          color: #fc2779;
          font-size: 10px;
          letter-spacing: 0.18em;
          text-transform: uppercase;
          font-weight: 700;
        }

        .method-grid p {
          color: #756b63;
          font-size: 13px;
          line-height: 1.65;
          margin: 12px 0 0;
        }

        @media (max-width: 980px) {
          .hide-on-mobile {
            display: none !important;
          }

          .hero {
            grid-template-columns: 1fr;
            min-height: auto;
          }

          .concern-grid,
          .desk,
          .method-grid {
            grid-template-columns: 1fr 1fr;
          }

          .editor-grid,
          .shop-grid {
            grid-template-columns: repeat(3, minmax(0, 1fr));
          }

          .method-grid div:nth-child(2) {
            border-right: 0;
          }

          .method-grid div {
            border-bottom: 1px solid #e2d7cd;
          }

          .method-grid div:nth-child(3),
          .method-grid div:nth-child(4) {
            border-bottom: 0;
          }
        }

        @media (max-width: 640px) {
          .saas-flow-strip {
            grid-template-columns: 1fr !important;
            margin: 18px 0 0 !important;
          }
          .saas-flow-step {
            padding: 15px 16px !important;
            gap: 5px !important;
            border-right: none !important;
            border-bottom: 1px solid #e6dcd2 !important;
          }
          html.dark .saas-flow-strip, .dark .saas-flow-strip {
            background: #181615 !important;
            border-color: rgba(255, 255, 255, 0.1) !important;
          }
          html.dark .saas-flow-step, .dark .saas-flow-step {
            border-bottom-color: rgba(255, 255, 255, 0.08) !important;
          }
          html.dark .saas-flow-step div, .dark .saas-flow-step div {
            color: #f6f3ee !important;
          }
          html.dark .saas-flow-step p, .dark .saas-flow-step p {
            color: #aba49d !important;
          }
          .saas-flow-step:last-child {
            border-bottom: none !important;
          }

          .ritual-grid {
          display: grid;
          grid-template-columns: repeat(3, minmax(0, 1fr));
          gap: 16px;
        }

        .ritual-card {
          background: #ffffff;
          border: 1px solid #e8ded4;
          border-radius: 20px;
          padding: 26px 24px;
          display: flex;
          flex-direction: column;
          justify-content: space-between;
          text-decoration: none;
          color: inherit;
          transition: transform 0.25s ease, border-color 0.25s ease, box-shadow 0.25s ease;
          box-shadow: 0 4px 14px rgba(22, 20, 18, 0.03);
        }

        .ritual-card:hover {
          transform: translateY(-4px);
          border-color: #fc2779;
          box-shadow: 0 16px 32px rgba(252, 39, 121, 0.08);
        }

        html.dark .ritual-card, .dark .ritual-card {
          background: #181615;
          border-color: rgba(255, 255, 255, 0.1);
          box-shadow: none;
        }

        html.dark .ritual-card:hover, .dark .ritual-card:hover {
          border-color: #fc2779;
        }

        @media (max-width: 900px) {
          .ritual-grid {
            grid-template-columns: 1fr;
            gap: 10px;
          }
          .ritual-card {
            padding: 16px 18px;
            border-radius: 16px;
          }
          .ritual-card h3 {
            font-size: 18px !important;
            margin: 6px 0 4px !important;
          }
          .ritual-card p {
            font-size: 12.5px !important;
            line-height: 1.45 !important;
            margin: 0 0 12px !important;
          }
        }

        .concern-grid {
            display: grid;
            grid-template-columns: 1fr 1fr;
            gap: 8px;
          }
          
          .concern-card {
            min-height: 130px;
            padding: 18px 14px;
            border-radius: 12px;
          }
          
          .concern-card small {
            font-size: 9px;
            letter-spacing: 0.16em;
          }
          
          .concern-card h3 {
            font-size: 15px;
            margin: 12px 0 6px;
            line-height: 1.2;
          }
          
          .concern-card p {
            font-size: 12px;
            line-height: 1.4;
          }

          .home-shell {
            padding: 0 16px;
          }

          .hero {
            padding: 44px 0 34px;
            gap: 28px;
          }

          .hero h1 {
            font-size: 44px;
          }

          .hero-copy {
            font-size: 14px;
          }

          .hero-actions {
            flex-direction: column;
          }

          .saas-loop {
            grid-template-columns: 1fr 1fr;
            margin-top: 20px;
          }

          .hero-visuals {
            min-height: auto;
            margin-top: 24px;
          }
          
           .ai-stack {
            display: flex;
            flex-direction: column;
            gap: 16px;
            height: auto;
            align-items: center;
            width: 100%;
          }

          .ai-stack-left {
            display: flex;
            flex-direction: column;
            gap: 16px;
            width: 100%;
            align-items: center;
            order: 2;
          }

          .ai-card {
            position: relative;
            width: 100% !important;
            max-width: 380px;
            top: auto !important;
            left: auto !important;
            right: auto !important;
            bottom: auto !important;
            transform: none !important;
          }

          .ai-card-scanner {
            height: 380px !important;
            order: 1;
            margin-bottom: 8px;
            width: 100% !important;
            max-width: 380px;
          }
          
          .primary-btn,
          .secondary-btn {
            width: 100%;
          }
          
          .filters {
            gap: 10px;
            margin-bottom: 18px;
          }
          
          .search-box input {
            padding: 14px 0;
            font-size: 13px;
          }
          
          .filter-row {
            flex-wrap: nowrap;
            overflow-x: auto;
            padding-bottom: 6px;
            margin-left: -2px;
            -webkit-overflow-scrolling: touch;
            scrollbar-width: none;
          }
          
          .filter-row::-webkit-scrollbar {
            display: none;
          }
          
          .filter-row button {
            width: auto;
            flex: 0 0 auto;
            white-space: nowrap;
            padding: 8px 13px;
          }

          .hero-image {
            min-height: 220px;
          }

          .trust-row {
            flex-direction: column;
            gap: 12px;
            padding: 16px;
            align-items: center;
          }

          .section {
            padding: 34px 0;
          }

          .section-head {
            flex-direction: column;
            align-items: flex-start;
            gap: 8px;
          }

          .desk,
          .method-grid {
            grid-template-columns: 1fr;
          }

          .desk {
            padding: 20px 16px;
            gap: 20px;
          }

          .desk h2 {
            font-size: 26px;
            margin-bottom: 8px;
          }

          .desk p {
            font-size: 13px;
            line-height: 1.6;
            margin-bottom: 16px !important;
          }

          .desk-actions a {
            padding: 12px 4px;
          }

          .desk-actions b {
            font-size: 13.5px;
          }

          .editor-grid,
          .shop-grid {
            grid-template-columns: repeat(2, minmax(0, 1fr));
            gap: 10px;
          }

          .editor-pick {
            min-height: 164px;
          }

          .product-card {
            min-height: 420px;
          }

          .product-image {
            padding: 14px;
          }

          .product-image img {
            width: 78%;
            height: 78%;
            max-width: 150px;
            max-height: 150px;
          }

          .product-body {
            padding: 13px;
          }

          .product-body h3 {
            font-size: 14px;
            -webkit-line-clamp: 3;
          }

          .product-price-row span {
            font-size: 23px;
          }

          .method-grid div {
            border-right: 0;
          }

          .method-grid div:not(:last-child) {
            border-bottom: 1px solid #e2d7cd;
          }

          .method-grid div:last-child {
            border-bottom: 0;
          }

          /* Ticker: correct bleed margin on mobile (home-shell switches to 16px padding) */
          .ticker-belt {
            margin-left: -16px !important;
            margin-right: -16px !important;
          }

          /* Star rating: tighten on 2-col narrow cards */
          .product-star-row {
            font-size: 10px !important;
            letter-spacing: 0 !important;
          }
        }

        /* ── GTA 6 Sleek Spotlight Banner ── */
        .gta-spotlight-section {
          margin: 0 auto;
          max-width: 760px;
          width: 100%;
        }

        .gta-spotlight-card {
          width: 100%;
          position: relative;
          aspect-ratio: 16 / 9;
          border-radius: 14px;
          overflow: hidden;
          background: #09090d;
          border: 1px solid rgba(252, 39, 121, 0.28);
          box-shadow: 0 10px 30px -10px rgba(0, 0, 0, 0.35), 0 0 0 1px rgba(255, 255, 255, 0.04);
          transition: transform 0.25s cubic-bezier(0.16, 1, 0.3, 1), border-color 0.25s ease, box-shadow 0.25s ease;
          display: block;
          text-decoration: none;
        }

        .gta-spotlight-card:hover {
          transform: translateY(-2px);
          border-color: rgba(252, 39, 121, 0.55);
          box-shadow: 0 18px 44px -12px rgba(252, 39, 121, 0.28), 0 0 0 1px rgba(252, 39, 121, 0.3);
        }

        .gta-spotlight-img {
          object-fit: cover;
          transition: transform 0.4s ease;
        }

        .gta-spotlight-card:hover .gta-spotlight-img {
          transform: scale(1.025);
        }

        .gta-spotlight-overlay {
          position: absolute;
          inset: 0;
          background: linear-gradient(
            to top,
            rgba(9, 8, 13, 0.94) 0%,
            rgba(9, 8, 13, 0.72) 40%,
            rgba(9, 8, 13, 0.15) 72%,
            transparent 100%
          );
          display: flex;
          align-items: flex-end;
          justify-content: space-between;
          gap: 16px;
          padding: 24px 28px;
          z-index: 2;
        }

        .gta-spotlight-info {
          display: flex;
          flex-direction: column;
          gap: 6px;
          max-width: 520px;
        }

        .gta-spotlight-badge {
          display: inline-flex;
          align-items: center;
          gap: 7px;
          font-size: 10px;
          font-weight: 800;
          letter-spacing: 0.14em;
          text-transform: uppercase;
          color: #ff4d94;
        }

        .gta-pulse-dot {
          width: 6px;
          height: 6px;
          border-radius: 50%;
          background: #fc2779;
          box-shadow: 0 0 8px #fc2779;
          animation: gtaPulse 2s infinite;
        }

        @keyframes gtaPulse {
          0%, 100% { opacity: 1; transform: scale(1); }
          50% { opacity: 0.35; transform: scale(0.85); }
        }

        .gta-spotlight-title {
          font-family: var(--font-playfair), serif;
          font-size: clamp(1.2rem, 2.2vw, 1.55rem);
          font-weight: 700;
          line-height: 1.25;
          color: #ffffff;
          margin: 0;
        }

        .gta-spotlight-desc {
          font-size: 12.5px;
          line-height: 1.5;
          color: rgba(255, 255, 255, 0.78);
          margin: 0;
        }

        .gta-spotlight-cta {
          flex-shrink: 0;
          background: linear-gradient(135deg, #fc2779, #e01e6a);
          border: 1px solid rgba(255, 255, 255, 0.2);
          color: #ffffff;
          font-size: 11px;
          font-weight: 700;
          letter-spacing: 0.06em;
          text-transform: uppercase;
          padding: 8px 16px;
          border-radius: 8px;
          display: inline-flex;
          align-items: center;
          gap: 6px;
          transition: all 0.2s ease;
          box-shadow: 0 4px 14px rgba(252, 39, 121, 0.35);
        }

        .gta-spotlight-card:hover .gta-spotlight-cta {
          background: linear-gradient(135deg, #ff3d93, #f52977);
          box-shadow: 0 6px 20px rgba(252, 39, 121, 0.5);
          transform: translateX(2px);
        }

        @media (max-width: 640px) {
          .gta-spotlight-overlay {
            flex-direction: column;
            align-items: flex-start;
            gap: 12px;
            padding: 16px 14px;
            background: linear-gradient(
              to top,
              rgba(9, 8, 13, 0.96) 0%,
              rgba(9, 8, 13, 0.82) 55%,
              transparent 100%
            );
          }
          .gta-spotlight-title {
            font-size: 1.15rem;
          }
          .gta-spotlight-desc {
            font-size: 11.5px;
            display: -webkit-box;
            -webkit-line-clamp: 2;
            -webkit-box-orient: vertical;
            overflow: hidden;
          }
          .gta-spotlight-cta {
            font-size: 10px;
            padding: 6px 12px;
            border-radius: 6px;
          }
        }
      `}</style>

      <div
        className="home-shell"
        style={{
          direction: isRtl ? "rtl" : "ltr",
          textAlign: isRtl ? "right" : "left",
        }}
      >
        <section
          className="hero"
          style={{
            gridTemplateColumns: isRtl ? "minmax(320px, 0.95fr) minmax(0, 1.05fr)" : undefined,
          }}
        >
          <div style={{ order: isRtl ? 2 : 1 }}>
            <DussehraHeroBadge />
            <h1>
              {t("hero.title1")} {t("hero.title2")}
            </h1>
            <p className="hero-copy">{t("hero.copy")}</p>
            <div
              className="hero-actions"
              style={{
                flexDirection: isRtl ? "row-reverse" : "row",
              }}
            >
              <Link href="/tools/analysis" className="primary-btn" style={{ background: "#fc2779" }}>
                Try Free Weekly Scan{" "}
                <ArrowRight
                  size={14}
                  style={{
                    transform: isRtl ? "rotate(180deg)" : "none",
                  }}
                />
              </Link>
              <Link href="/register" prefetch={true} className="secondary-btn">
                Create Free Profile
              </Link>
            </div>
            <div className="saas-loop">
              <div className="saas-loop-item">
                <small>01</small>
                <b>1 Free Photo Scan / Week</b>
              </div>
              <div className="saas-loop-item">
                <small>02</small>
                <b>Build and save routines</b>
              </div>
              <div className="saas-loop-item">
                <small>03</small>
                <b>Check conflicts & barrier</b>
              </div>
              <div className="saas-loop-item">
                <small>04</small>
                <b>Track progress monthly</b>
              </div>
            </div>
          </div>

          <div className="hero-visuals" style={{ order: isRtl ? 1 : 2 }}>
            <div className="ai-stack">
              <Link href="/tools/analysis" className="ai-card ai-card-scanner">
                <FaceScannerUI imageSrc={heroIndianFace} showMesh={false} />
              </Link>
              <div className="ai-stack-left">
                <Link href="/dashboard/routines" prefetch={true} className="ai-card ai-card-routine">
                  <div className="ai-card-header">
                    <div className="ai-icon">
                      <Layers size={18} strokeWidth={1.5} />
                    </div>
                    <div>
                      <h3>AI Routine Builder</h3>
                      <p>AM & PM Regimens</p>
                    </div>
                  </div>
                </Link>
                <Link href="/tools/routine" className="ai-card ai-card-water">
                  <div className="ai-card-header">
                    <div className="ai-icon">
                      <Compass size={18} strokeWidth={1.5} />
                    </div>
                    <div>
                      <h3>Routine Quiz</h3>
                      <p>Personalized 4-Step Regimen</p>
                    </div>
                  </div>
                </Link>
                <Link href="/k-beauty" className="ai-card ai-card-kbeauty hide-on-mobile">
                  <div className="ai-card-header">
                    <div className="ai-icon">
                      <Flower size={18} strokeWidth={1.5} />
                    </div>
                    <div>
                      <h3>K-Beauty Collection</h3>
                      <p>Korean Skincare Guide</p>
                    </div>
                  </div>
                </Link>
                <Link href="/tools/dupes" className="ai-card ai-card-dupes hide-on-mobile">
                  <div className="ai-card-header">
                    <div className="ai-icon">
                      <Coins size={18} strokeWidth={1.5} />
                    </div>
                    <div>
                      <h3>Dupe Finder</h3>
                      <p>Calculate your savings</p>
                    </div>
                  </div>
                </Link>
              </div>
            </div>
            <div className="trust-row">
              <div className="trust-item">
                <span className="trust-bullet" />
                <span>{t("trust.independent")}</span>
              </div>
              <div className="trust-item">
                <span className="trust-bullet" />
                <span>{t("trust.backed")}</span>
              </div>
              <div className="trust-item">
                <span className="trust-bullet" />
                <span>{t("trust.zero")}</span>
              </div>
            </div>
          </div>
        </section>

        {/* ── Ticker Belt — full bleed ─────────────────────────── */}
        <div className="ticker-belt" style={{ margin: "0 -24px" }}>
          <div className="ticker-track">
            {[...Array(2)].map((_, i) => (
              <div key={i} style={{ display: "contents" }}>
                {TICKER_HIGHLIGHTS.map((item, idx) => (
                  <Link key={idx} href={item.href} className="ticker-item">
                    <span className="ticker-dot" />
                    <span>{item.label}</span>
                  </Link>
                ))}
              </div>
            ))}
          </div>
        </div>

        {/* ── SaaS Flow Strip: How it works ──────────────────────── */}
        <div className="saas-flow-strip" style={{
          display: "grid",
          gridTemplateColumns: "repeat(3, minmax(0, 1fr))",
          border: "1px solid #e6dcd2",
          borderRadius: "20px",
          overflow: "hidden",
          margin: "32px 0 0",
          background: "#fff",
        }}>
          {[
            { step: "01", label: "Scan", title: "Scan Your Skin Free", desc: "On-device AI camera reads your barrier, hydration & redness. Zero photos stored.", href: "/tools/analysis", cta: "Try Free Scan", border: true },
            { step: "02", label: "Build", title: "Build Your AM/PM Routine", desc: "Tell us your skin type, city & concerns. Get a science-matched morning and evening routine instantly.", href: "/tools/routine", cta: "Build Routine", border: true },
            { step: "03", label: "Track", title: "Track Free Forever", desc: "Save your routine, journal daily compliance, and run unlimited conflict & photo checks—100% free.", href: "/dashboard", cta: "Open Dashboard", border: false },
          ].map((item, i) => (
            <a
              key={i}
              href={item.href}
              className="saas-flow-step"
              style={{
                padding: "28px 24px",
                borderRight: item.border ? "1px solid #e6dcd2" : "none",
                display: "flex",
                flexDirection: "column",
                gap: "10px",
                textDecoration: "none",
              }}
            >
              <span style={{ fontSize: "9px", fontWeight: 800, letterSpacing: "0.22em", textTransform: "uppercase", color: "#fc2779" }}>{item.step} / {item.label}</span>
              <div style={{ fontFamily: "var(--font-playfair), serif", fontSize: "17px", fontWeight: 600, color: "#161412", lineHeight: 1.2 }}>{item.title}</div>
              <p style={{ fontSize: "13px", color: "#756b63", lineHeight: 1.65, margin: 0 }}>{item.desc}</p>
              <span style={{ marginTop: "4px", fontSize: "11px", fontWeight: 700, letterSpacing: "0.1em", textTransform: "uppercase", color: "#fc2779", display: "inline-flex", alignItems: "center", gap: "4px" }}>
                {item.cta} &rarr;
              </span>
            </a>
          ))}
        </div>

        {/* ── Unified Mirha Intelligence Suite: Compact All-in-One Desk ────────────────── */}
        <section className="section" style={{ paddingTop: "28px", paddingBottom: "24px" }}>
          <div
            className="desk"
            style={{
              gridTemplateColumns: isRtl ? "minmax(320px, 0.85fr) minmax(0, 1fr)" : undefined,
            }}
          >
            <div style={{ order: isRtl ? 2 : 1 }}>
              <p className="eyebrow" style={{ color: "#fc2779" }}>Mirha Intelligence Suite</p>
              <h2>Your skincare system, not another product list.</h2>
              <p style={{ marginBottom: "22px" }}>
                From AI camera barrier scans and city water chemistry to 100+ vetted luxury dupes and headless developer APIs. Complete clarity across your routine.
              </p>
              <Link
                href="/tools"
                style={{
                  display: "inline-flex",
                  alignItems: "center",
                  gap: "8px",
                  padding: "10px 22px",
                  borderRadius: "99px",
                  background: "#fc2779",
                  color: "#ffffff",
                  fontSize: "12px",
                  fontWeight: 700,
                  letterSpacing: "0.03em",
                  textDecoration: "none",
                  transition: "all 0.2s ease",
                  width: "fit-content",
                }}
              >
                <span>Explore All Diagnostic Tools</span>
                <ArrowRight size={13} />
              </Link>
            </div>

            <div className="desk-actions" style={{ order: isRtl ? 1 : 2 }}>
              <Link
                href="/tools"
                style={{
                  flexDirection: isRtl ? "row-reverse" : "row",
                }}
              >
                <span style={{ textAlign: isRtl ? "right" : "left" }}>
                  <small>01 / AI Diagnostics &amp; Care</small>
                  <b>Camera Skin Scan &amp; Hard Water Test</b>
                </span>
                <ArrowRight
                  size={15}
                  style={{
                    transform: isRtl ? "rotate(180deg)" : "none",
                  }}
                />
              </Link>

              <Link
                href="/tools/dupes"
                style={{
                  flexDirection: isRtl ? "row-reverse" : "row",
                }}
              >
                <span style={{ textAlign: isRtl ? "right" : "left" }}>
                  <small>02 / Curations &amp; Dupes</small>
                  <b>100+ Science-Backed Formula Dupes</b>
                </span>
                <ArrowRight
                  size={15}
                  style={{
                    transform: isRtl ? "rotate(180deg)" : "none",
                  }}
                />
              </Link>

              <Link
                href="/dashboard"
                prefetch={true}
                style={{
                  flexDirection: isRtl ? "row-reverse" : "row",
                }}
              >
                <span style={{ textAlign: isRtl ? "right" : "left" }}>
                  <small>03 / Member Portal</small>
                  <b>AM/PM Routine Tracker &amp; Skin Journal</b>
                </span>
                <ArrowRight
                  size={15}
                  style={{
                    transform: isRtl ? "rotate(180deg)" : "none",
                  }}
                />
              </Link>

              <Link
                href="/b2b"
                style={{
                  flexDirection: isRtl ? "row-reverse" : "row",
                }}
              >
                <span style={{ textAlign: isRtl ? "right" : "left" }}>
                  <small>04 / For Brands &amp; Developers</small>
                  <b>Headless Routine API &amp; 1-Line Embed</b>
                </span>
                <ArrowRight
                  size={15}
                  style={{
                    transform: isRtl ? "rotate(180deg)" : "none",
                  }}
                />
              </Link>
            </div>
          </div>
        </section>

        <section className="section">
          <div
            className="section-head"
            style={{
              flexDirection: isRtl ? "row-reverse" : "row",
            }}
          >
            <div>
              <p className="eyebrow">Daily Skin Protocols</p>
              <h2>Three science-backed rituals, built around your environment.</h2>
            </div>
            <span>Start with your skin, water, or shelf.</span>
          </div>

          <div className="ritual-grid">
            <Link href="/tools/routine" className="ritual-card">
              <div>
                <small style={{ color: "#fc2779", fontSize: "10px", letterSpacing: "0.2em", textTransform: "uppercase", fontWeight: 700 }}>
                  01 · Climate Calibration
                </small>
                <h3 style={{ fontFamily: "var(--font-playfair), serif", fontSize: "22px", fontWeight: 500, margin: "12px 0 8px" }}>
                  AM Barrier &amp; UV Shield
                </h3>
                <p style={{ fontSize: "13.5px", lineHeight: 1.65, opacity: 0.72, margin: "0 0 20px" }}>
                  Gentle pH-balanced cleanse, hydrating serum on damp skin, and broad-spectrum SPF 50+ tailored to your city&apos;s humidity.
                </p>
              </div>
              <span style={{ display: "inline-flex", alignItems: "center", gap: "6px", fontSize: "11px", fontWeight: 700, letterSpacing: "0.14em", textTransform: "uppercase", color: "#fc2779" }}>
                Build My Routine <ArrowRight size={13} />
              </span>
            </Link>

            <Link href="/tools/hard-water" className="ritual-card">
              <div>
                <small style={{ color: "#fc2779", fontSize: "10px", letterSpacing: "0.2em", textTransform: "uppercase", fontWeight: 700 }}>
                  02 · Tap Water Audit
                </small>
                <h3 style={{ fontFamily: "var(--font-playfair), serif", fontSize: "22px", fontWeight: 500, margin: "12px 0 8px" }}>
                  Hard Water &amp; Scalp Detox
                </h3>
                <p style={{ fontSize: "13.5px", lineHeight: 1.65, opacity: 0.72, margin: "0 0 20px" }}>
                  Check your city&apos;s calcium &amp; magnesium PPM and neutralize mineral soap scum causing breakouts, dryness, and hair fall.
                </p>
              </div>
              <span style={{ display: "inline-flex", alignItems: "center", gap: "6px", fontSize: "11px", fontWeight: 700, letterSpacing: "0.14em", textTransform: "uppercase", color: "#fc2779" }}>
                Check City Water <ArrowRight size={13} />
              </span>
            </Link>

            <Link href="/tools/ingredients" className="ritual-card">
              <div>
                <small style={{ color: "#fc2779", fontSize: "10px", letterSpacing: "0.2em", textTransform: "uppercase", fontWeight: 700 }}>
                  03 · Formulation Safety
                </small>
                <h3 style={{ fontFamily: "var(--font-playfair), serif", fontSize: "22px", fontWeight: 500, margin: "12px 0 8px" }}>
                  Actives &amp; Conflict Check
                </h3>
                <p style={{ fontSize: "13.5px", lineHeight: 1.65, opacity: 0.72, margin: "0 0 20px" }}>
                  Audit Retinol, Vitamin C, AHAs, and Niacinamide in seconds so your evening actives never clash or burn your barrier.
                </p>
              </div>
              <span style={{ display: "inline-flex", alignItems: "center", gap: "6px", fontSize: "11px", fontWeight: 700, letterSpacing: "0.14em", textTransform: "uppercase", color: "#fc2779" }}>
                Check Ingredients <ArrowRight size={13} />
              </span>
            </Link>
          </div>
        </section>

        <ShopFilterClientLazy />

        {/* ── Global Clinical Field Guides ── */}
        <section className="section" style={{ paddingTop: "28px", paddingBottom: "28px" }}>
          <div
            className="section-head"
            style={{
              flexDirection: isRtl ? "row-reverse" : "row",
              marginBottom: "20px",
            }}
          >
            <div>
              <p className="eyebrow" style={{ color: "#fc2779" }}>Clinical Field Guides</p>
              <h2>Global Skincare &amp; Climate Protocols.</h2>
            </div>
            <span>Evidence-based guides for hard water, daily UV filters &amp; clinical actives.</span>
          </div>

          <div
            style={{
              display: "grid",
              gridTemplateColumns: "repeat(auto-fit, minmax(240px, 1fr))",
              gap: "16px",
              marginTop: "12px",
            }}
          >
            {[
              {
                href: "/blog/christmas-holiday-party-skincare-guide-india-global",
                img: "https://azsofabirbgovazlfzvn.supabase.co/storage/v1/object/public/blog-images/christmas-skincare-2026.jpg",
                tag: "HOLIDAY · INDIA & GLOBAL",
                title: "Christmas Skincare Guide: Glow Without Breaking Out",
              },
              {
                href: "/blog/chelating-shampoos-hard-water-hair-us-uk-canada-australia",
                img: "https://azsofabirbgovazlfzvn.supabase.co/storage/v1/object/public/blog-images/chelating_shampoo_hard_water_editorial.jpg",
                tag: "US · UK · CA · AU",
                title: "Best Chelating Shampoos for Hard Water Hair Loss",
              },
              {
                href: "/blog/azelaic-acid-vs-niacinamide-redness-post-acne-marks",
                img: "https://azsofabirbgovazlfzvn.supabase.co/storage/v1/object/public/blog-images/azelaic_niacinamide_redness_editorial.jpg",
                tag: "ACTIVES & REDNESS",
                title: "Azelaic Acid vs. Niacinamide for Redness & Post-Acne Marks",
              },
            ].map((guide) => (
              <Link
                key={guide.href}
                href={guide.href}
                style={{
                  display: "flex",
                  flexDirection: "column",
                  borderRadius: "14px",
                  overflow: "hidden",
                  border: "1px solid rgba(155, 126, 107, 0.22)",
                  background: "rgba(255, 255, 255, 0.04)",
                  textDecoration: "none",
                }}
              >
                <div style={{ position: "relative", width: "100%", aspectRatio: "16 / 9" }}>
                  <Image
                    src={guide.img}
                    alt={guide.title}
                    fill
                    loading="lazy"
                    sizes="(max-width: 640px) 100vw, 360px"
                    style={{ objectFit: "cover" }}
                  />
                </div>
                <div style={{ padding: "14px 16px" }}>
                  <span
                    style={{
                      display: "inline-block",
                      fontSize: "10px",
                      fontWeight: 700,
                      letterSpacing: "0.08em",
                      textTransform: "uppercase",
                      color: "#fc2779",
                      marginBottom: "6px",
                    }}
                  >
                    {guide.tag}
                  </span>
                  <h3
                    style={{
                      margin: 0,
                      fontSize: "15px",
                      lineHeight: 1.35,
                      fontWeight: 600,
                      color: "inherit",
                    }}
                  >
                    {guide.title}
                  </h3>
                </div>
              </Link>
            ))}
          </div>
        </section>

        <section className="section">
          <div className="section-head">
            <div>
              <p className="eyebrow">Mirha Method</p>
              <h2>Why a product gets picked.</h2>
            </div>
          </div>
          <div className="method-grid">
            <div>
              <small>Ingredient context</small>
              <p>We look at actives, texture and routine fit before the label hype.</p>
            </div>
            <div>
              <small>Climate reality</small>
              <p>Humidity, UV index, tap water hardness, budget and availability matter here.</p>
            </div>
            <div>
              <small>Avoid-if notes</small>
              <p>Good picks still have limits. Product detail pages say who should skip.</p>
            </div>
            <div>
              <small>Clear disclosure</small>
              <p>Amazon links may earn commission at no extra cost. The pick still has to make sense.</p>
            </div>
          </div>
        </section>
      </div>
    </main>
  );
}
