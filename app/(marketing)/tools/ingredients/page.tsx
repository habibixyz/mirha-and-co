import type { Metadata } from "next";
import IngredientCheckerLoader from "./IngredientCheckerLoader";
import AdSlot from "@/components/AdSlot";

// IngredientChecker is loaded lazily via IngredientCheckerLoader (a Client Component).
// `ssr: false` must live in a Client Component — see IngredientCheckerLoader.tsx.

// --- SEO METADATA ---
export const metadata: Metadata = {
  title: "Skincare Ingredient Compatibility Checker — Mirha & Co.",
  description:
    "Find out if your skincare actives are safe to layer together. Check conflicts between Retinol, Vitamin C, AHAs, BHAs, Niacinamide, Peptides, and 20+ more ingredients. Get a personalized AM/PM routine schedule instantly.",
  keywords: [
    "skincare ingredient checker",
    "ingredient compatibility",
    "can I use retinol with vitamin c",
    "niacinamide and vitamin c together",
    "skincare layering guide",
    "AHA BHA retinol combination",
    "skincare conflict checker",
    "active ingredients routine",
    "skincare routine builder",
  ],
  alternates: {
    canonical: "https://www.mirhaandco.com/tools/ingredients",
  },
  openGraph: {
    title: "Skincare Ingredient Compatibility Checker",
    description:
      "Stop guessing what actives to layer. Get instant compatibility analysis for 20+ skincare ingredients — from Retinol to Copper Peptides — plus a safe AM/PM routine schedule.",
    url: "https://www.mirhaandco.com/tools/ingredients",
    type: "website",
    images: [
      {
        url: "https://mirhaandco.com/og/ingredient-checker.jpg",
        width: 1200,
        height: 630,
        alt: "Mirha & Co. Skincare Ingredient Compatibility Checker",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Skincare Ingredient Compatibility Checker — Mirha & Co.",
    description:
      "Find out if your skincare actives are safe to use together. Instant AM/PM routine advice for Retinol, Vitamin C, AHAs, Niacinamide, Peptides & more.",
    images: ["https://mirhaandco.com/og/ingredient-checker.jpg"],
  },
};

// --- JSON-LD STRUCTURED DATA (WebApplication + FAQPage) ---
const jsonLd = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "WebApplication",
      name: "Skincare Ingredient Compatibility Checker",
      url: "https://www.mirhaandco.com/tools/ingredients",
      applicationCategory: "HealthApplication",
      description:
        "An interactive skincare tool that checks chemical compatibility between active ingredients like Retinol, Vitamin C, AHAs, BHAs, Niacinamide and more. It generates a safe AM/PM routine schedule based on your selection.",
      offers: {
        "@type": "Offer",
        price: "0",
        priceCurrency: "INR",
      },
      operatingSystem: "Any",
      browserRequirements: "Requires JavaScript",
      creator: {
        "@type": "Organization",
        name: "Mirha & Co.",
        url: "https://www.mirhaandco.com",
      },
    },
    {
      "@type": "FAQPage",
      mainEntity: [
        {
          "@type": "Question",
          name: "Can I use Retinol and Vitamin C together?",
          acceptedAnswer: {
            "@type": "Answer",
            text: "Using Retinol and Vitamin C together is generally a caution. Their opposing pH levels can decrease each ingredient's efficacy. The best practice is to apply Vitamin C in the morning under your SPF, and Retinol in the evening.",
          },
        },
        {
          "@type": "Question",
          name: "Can I use Niacinamide with Vitamin C?",
          acceptedAnswer: {
            "@type": "Answer",
            text: "Yes! Niacinamide and Vitamin C are a highly synergistic pairing. Vitamin C neutralizes free radicals while Niacinamide repairs the skin barrier and evens tone. Layer them together in the morning, applying Vitamin C first, then Niacinamide, then SPF.",
          },
        },
        {
          "@type": "Question",
          name: "Can I mix AHA and BHA?",
          acceptedAnswer: {
            "@type": "Answer",
            text: "AHAs (like Glycolic or Lactic Acid) and BHAs (like Salicylic Acid) can be used together but with caution, as layering multiple exfoliants increases the risk of irritation and a damaged skin barrier. It is safer to alternate them — using one in the morning and the other at night, or on different days.",
          },
        },
        {
          "@type": "Question",
          name: "Can I use Retinol with Salicylic Acid?",
          acceptedAnswer: {
            "@type": "Answer",
            text: "Retinol and Salicylic Acid are a high-conflict combination. Layering them risks severe irritation, flaking, and a damaged skin barrier. Use Salicylic Acid in the morning and Retinol in the evening, or alternate them on different nights.",
          },
        },
        {
          "@type": "Question",
          name: "What skincare ingredients should not be mixed?",
          acceptedAnswer: {
            "@type": "Answer",
            text: "Key combinations to avoid include: Retinol + AHAs/BHAs (risk of over-exfoliation), Vitamin C + Copper Peptides (Copper degrades Vitamin C), and Retinol + Benzoyl Peroxide (Benzoyl Peroxide oxidizes Retinol). Always use the Ingredient Compatibility Checker for personalized advice.",
          },
        },
      ],
    },
  ],
};

export default function IngredientsPage() {
  const adSlot = process.env.NEXT_PUBLIC_ADSENSE_TOOLS_SLOT || process.env.NEXT_PUBLIC_ADSENSE_BLOG_SLOT;
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />
      <IngredientCheckerLoader />

      <section
        style={{
          maxWidth: "1000px",
          margin: "0 auto",
          padding: "0 20px 48px",
        }}
      >
        <div
          className="rounded-2xl border border-[#e6dcd2] bg-white/80 p-6 sm:p-8 dark:border-white/10 dark:bg-[#181615]"
        >
          <p className="text-[10px] font-bold uppercase tracking-[0.2em] text-[#fc2779]">
            How It Works · FAQ
          </p>
          <h2 className="mt-1 font-serif text-2xl font-normal text-[#1a1714] dark:text-[#f6f3ee]">
            Using the Ingredient Compatibility Checker
          </h2>

          <div className="mt-5 grid gap-5 sm:grid-cols-3">
            <div>
              <h3 className="text-sm font-bold text-[#1a1714] dark:text-[#f6f3ee]">
                1. What does this tool do?
              </h3>
              <p className="mt-1.5 text-xs leading-relaxed text-[#6b625a] dark:text-[#aba49d]">
                It checks whether your serums, acids, and retinoids are safe to layer together—spotting chemical conflicts (like Retinol + AHA/BHA) before they irritate your skin barrier.
              </p>
            </div>

            <div>
              <h3 className="text-sm font-bold text-[#1a1714] dark:text-[#f6f3ee]">
                2. How do I use it?
              </h3>
              <p className="mt-1.5 text-xs leading-relaxed text-[#6b625a] dark:text-[#aba49d]">
                Optionally tap your Skin Type or Concern to filter matching actives, then select <strong>2 or more ingredients</strong> (or a Quick Template) to generate your AM/PM schedule in the Routine Report.
              </p>
            </div>

            <div>
              <h3 className="text-sm font-bold text-[#1a1714] dark:text-[#f6f3ee]">
                3. Why split AM and PM?
              </h3>
              <p className="mt-1.5 text-xs leading-relaxed text-[#6b625a] dark:text-[#aba49d]">
                Some actives work best in the morning (like Vitamin C + SPF) while others increase sun sensitivity or clash if layered at once (like Retinol and exfoliating acids), so spacing them keeps your barrier calm.
              </p>
            </div>
          </div>
        </div>
      </section>

      {adSlot ? (
        <div style={{ maxWidth: "1000px", margin: "0 auto", padding: "0 20px 24px" }}>
          <AdSlot slot={adSlot} format="auto" minHeight={100} />
        </div>
      ) : null}
    </>
  );
}
