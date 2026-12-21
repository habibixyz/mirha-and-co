import type { Metadata } from "next";
import Link from "next/link";
import { CollabEmailButton } from "@/components/CollabEmailButton";
import { POSTS } from "@/lib/posts";
import { PRODUCTS } from "@/lib/products";
import { CITY_DATA } from "@/lib/water-data";

export const metadata: Metadata = {
  title: "Brand Partnerships, Media Kit & Rate Card | Mirha & Co.",
  description:
    "Partner with Mirha & Co. for vetted D2C skincare guide placements, sponsored tool picks, and our embeddable Shopify Routine Widget.",
  alternates: {
    canonical: "https://www.mirhaandco.com/collab",
  },
};

export default function CollabPage() {
  const totalGuides = POSTS.length;
  const totalProducts = PRODUCTS.length;
  const totalCities = Object.keys(CITY_DATA).length;

  return (
    <main className="min-h-screen bg-[#fffcf8] px-4 py-14 text-[#2b2826] sm:px-6 sm:py-20 dark:bg-[#0f0e0d] dark:text-[#f7f5f2]">
      <div className="mx-auto max-w-4xl text-center">
        <p className="text-[11px] font-bold uppercase tracking-[0.22em] text-[#fc2779]">
          Media Kit &amp; Brand Partnerships
        </p>
        <h1 className="mt-2 font-serif text-3xl font-normal tracking-tight sm:text-5xl">
          Reach High-Intent Skincare Shoppers
        </h1>
        <p className="mx-auto mt-4 max-w-2xl text-sm leading-relaxed text-[#756b63] sm:text-base dark:text-[#aba49d]">
          Mirha &amp; Co. is an unbiased skincare science &amp; diagnostic platform. Consumers come to us to decode ingredients, audit tap water hardness, and build climate-calibrated routines—making our editorial guides and tools ideal for vetted D2C brands.
        </p>

        {/* Live Platform Footprint */}
        <div className="mt-8 grid grid-cols-2 gap-3 sm:grid-cols-4">
          <div className="rounded-xl border border-[#eae2d8] bg-white p-4 dark:border-white/10 dark:bg-[#181716]">
            <div className="font-serif text-2xl text-[#1a1714] dark:text-[#f7f5f2]">{totalGuides}+</div>
            <div className="mt-1 text-[11px] font-semibold uppercase tracking-wider text-[#8c8179] dark:text-[#aba49d]">
              Clinical &amp; D2C Guides
            </div>
          </div>
          <div className="rounded-xl border border-[#eae2d8] bg-white p-4 dark:border-white/10 dark:bg-[#181716]">
            <div className="font-serif text-2xl text-[#1a1714] dark:text-[#f7f5f2]">7</div>
            <div className="mt-1 text-[11px] font-semibold uppercase tracking-wider text-[#8c8179] dark:text-[#aba49d]">
              Free Diagnostic Tools
            </div>
          </div>
          <div className="rounded-xl border border-[#eae2d8] bg-white p-4 dark:border-white/10 dark:bg-[#181716]">
            <div className="font-serif text-2xl text-[#1a1714] dark:text-[#f7f5f2]">{totalCities}+</div>
            <div className="mt-1 text-[11px] font-semibold uppercase tracking-wider text-[#8c8179] dark:text-[#aba49d]">
              City Water Audits
            </div>
          </div>
          <div className="rounded-xl border border-[#eae2d8] bg-white p-4 dark:border-white/10 dark:bg-[#181716]">
            <div className="font-serif text-2xl text-[#1a1714] dark:text-[#f7f5f2]">{totalProducts}+</div>
            <div className="mt-1 text-[11px] font-semibold uppercase tracking-wider text-[#8c8179] dark:text-[#aba49d]">
              Audited Formulations
            </div>
          </div>
        </div>
      </div>

      {/* Rate Card */}
      <section className="mx-auto mt-14 max-w-5xl">
        <div className="mb-6 text-center">
          <p className="text-[11px] font-bold uppercase tracking-[0.2em] text-[#fc2779]">
            2026 Rate Card
          </p>
          <h2 className="mt-1 font-serif text-2xl font-normal sm:text-3xl">
            Partnership &amp; Distribution Packages
          </h2>
        </div>

        <div className="grid gap-5 md:grid-cols-2 lg:grid-cols-4">
          {/* Tier 1 */}
          <div className="flex flex-col justify-between rounded-2xl border border-[#eae2d8] bg-white p-6 dark:border-white/10 dark:bg-[#181716]">
            <div>
              <span className="inline-block rounded-full bg-[#fdf0f6] px-3 py-1 text-[10px] font-bold uppercase tracking-wider text-[#fc2779] dark:bg-[#fc2779]/15">
                Editorial SEO
              </span>
              <h3 className="mt-3 font-serif text-xl">Vetted D2C Guide Inclusion</h3>
              <div className="mt-2 flex items-baseline gap-1.5">
                <span className="font-serif text-3xl text-[#1a1714] dark:text-[#f7f5f2]">₹4,500</span>
                <span className="text-xs text-[#8c8179] dark:text-[#aba49d]">/ one-time</span>
              </div>
              <p className="mt-3 text-xs leading-relaxed text-[#756b63] dark:text-[#aba49d]">
                Contextual placement inside an existing high-intent Mirha &amp; Co. skincare guide after full INCI ingredient review.
              </p>
              <ul className="mt-4 space-y-2 text-xs text-[#4a433d] dark:text-[#d6d0c8]">
                <li>• Full INCI &amp; active percentage check</li>
                <li>• Contextual write-up &amp; brand link</li>
                <li>• Permanent placement in ranking guide</li>
              </ul>
            </div>
            <CollabEmailButton
              subject="Vetted D2C Guide Inclusion (₹4,500) — Mirha & Co."
              label="Email to Book →"
              className="mt-6 block rounded-xl border border-[#1a1714] py-2.5 text-center text-xs font-bold uppercase tracking-wider text-[#1a1714] transition hover:bg-[#1a1714] hover:text-white dark:border-white/25 dark:text-[#f7f5f2] dark:hover:bg-white dark:hover:text-[#1a1714]"
            />
          </div>

          {/* Tier 2 */}
          <div className="flex flex-col justify-between rounded-2xl border-2 border-[#fc2779] bg-white p-6 shadow-sm dark:bg-[#181716]">
            <div>
              <span className="inline-block rounded-full bg-[#fc2779] px-3 py-1 text-[10px] font-bold uppercase tracking-wider text-white">
                Most Popular · India
              </span>
              <h3 className="mt-3 font-serif text-xl">Guide + Sponsored Tool Pick</h3>
              <div className="mt-2 flex items-baseline gap-1.5">
                <span className="font-serif text-3xl text-[#1a1714] dark:text-[#f7f5f2]">₹8,000</span>
                <span className="text-xs text-[#8c8179] dark:text-[#aba49d]">/ campaign</span>
              </div>
              <p className="mt-3 text-xs leading-relaxed text-[#756b63] dark:text-[#aba49d]">
                Combine editorial SEO with high-intent product discovery inside our Routine Builder and Water Quality tools for India (INR) shoppers.
              </p>
              <ul className="mt-4 space-y-2 text-xs text-[#4a433d] dark:text-[#d6d0c8]">
                <li>• Everything in Vetted Guide Inclusion</li>
                <li>• Sponsored &quot;Editor&apos;s Pick&quot; inside /tools/routine</li>
                <li>• Dedicated /product breakdown page</li>
                <li>• Direct D2C storefront or Amazon IN link</li>
              </ul>
            </div>
            <CollabEmailButton
              subject="Guide + Sponsored Editor's Pick (₹8,000) — Mirha & Co."
              label="Email to Reserve →"
              className="mt-6 block rounded-xl bg-[#fc2779] py-2.5 text-center text-xs font-bold uppercase tracking-wider text-white transition hover:opacity-90"
            />
          </div>

          {/* Tier 3: Homepage Banner */}
          <div className="flex flex-col justify-between rounded-2xl border border-[#eae2d8] bg-white p-6 dark:border-white/10 dark:bg-[#181716]">
            <div>
              <span className="inline-block rounded-full bg-[#fef3c7] px-3 py-1 text-[10px] font-bold uppercase tracking-wider text-[#b45309] dark:bg-amber-500/15 dark:text-amber-300">
                Exclusive · 1 Brand
              </span>
              <h3 className="mt-3 font-serif text-xl">Homepage Hero Banner</h3>
              <div className="mt-2 flex items-baseline gap-1.5">
                <span className="font-serif text-3xl text-[#1a1714] dark:text-[#f7f5f2]">₹20,000</span>
                <span className="text-xs text-[#8c8179] dark:text-[#aba49d]">/ month</span>
              </div>
              <p className="mt-1 text-[11px] font-medium text-[#8c8179] dark:text-[#aba49d]">
                or ₹7,500 / week for product launches
              </p>
              <p className="mt-3 text-xs leading-relaxed text-[#756b63] dark:text-[#aba49d]">
                Prime above-the-fold homepage banner visibility across every visitor entering Mirha &amp; Co.
              </p>
              <ul className="mt-4 space-y-2 text-xs text-[#4a433d] dark:text-[#d6d0c8]">
                <li>• Exclusive 1-brand homepage slot</li>
                <li>• Direct link to your store or launch page</li>
                <li>• Includes 1 Guide + Tool Pick bonus</li>
              </ul>
            </div>
            <CollabEmailButton
              subject="Homepage Hero Banner Sponsorship (₹20,000/mo or ₹7,500/wk) — Mirha & Co."
              label="Email to Book Banner →"
              className="mt-6 block rounded-xl border border-[#b45309] py-2.5 text-center text-xs font-bold uppercase tracking-wider text-[#b45309] transition hover:bg-[#b45309] hover:text-white dark:border-amber-400 dark:text-amber-300 dark:hover:bg-amber-400 dark:hover:text-[#0f0e0d]"
            />
          </div>

          {/* Tier 4 */}
          <div className="flex flex-col justify-between rounded-2xl border border-[#eae2d8] bg-white p-6 dark:border-white/10 dark:bg-[#181716]">
            <div>
              <span className="inline-block rounded-full bg-[#eef6ff] px-3 py-1 text-[10px] font-bold uppercase tracking-wider text-[#0284c7] dark:bg-[#0284c7]/15 dark:text-[#38bdf8]">
                Shopify &amp; D2C SaaS
              </span>
              <h3 className="mt-3 font-serif text-xl">Embeddable Routine Widget</h3>
              <div className="mt-2 flex items-baseline gap-1.5">
                <span className="font-serif text-3xl text-[#1a1714] dark:text-[#f7f5f2]">₹4,999</span>
                <span className="text-xs text-[#8c8179] dark:text-[#aba49d]">/ month</span>
              </div>
              <p className="mt-3 text-xs leading-relaxed text-[#756b63] dark:text-[#aba49d]">
                Embed our 30-second Climate + Hard Water Skin Quiz directly on your Shopify or D2C store to convert single-item browsers into 3-step routine buyers.
              </p>
              <ul className="mt-4 space-y-2 text-xs text-[#4a433d] dark:text-[#d6d0c8]">
                <li>• 1-line script embed (/api/v1/widget)</li>
                <li>• Live city weather &amp; water-hardness API</li>
                <li>• Instant free trial via b2b_trial_key</li>
              </ul>
            </div>
            <Link
              href="/b2b"
              className="mt-6 block rounded-xl border border-[#0284c7] py-2.5 text-center text-xs font-bold uppercase tracking-wider text-[#0284c7] transition hover:bg-[#0284c7] hover:text-white dark:border-[#38bdf8] dark:text-[#38bdf8] dark:hover:bg-[#38bdf8] dark:hover:text-[#0f0e0d]"
            >
              Try Live B2B Widget →
            </Link>
          </div>
        </div>
      </section>

      {/* Direct Email Collab Box */}
      <section id="collab-inquiry" className="mx-auto mt-14 max-w-2xl scroll-mt-20">
        <div className="rounded-2xl border border-[#eae2d8] bg-white p-8 text-center shadow-sm dark:border-white/10 dark:bg-[#181716]">
          <p className="text-[11px] font-bold uppercase tracking-[0.2em] text-[#fc2779]">
            Direct Brand Desk
          </p>
          <h2 className="mt-2 font-serif text-2xl font-normal sm:text-3xl">
            Pitch Your Brand Directly
          </h2>
          <p className="mx-auto mt-3 max-w-lg text-sm leading-relaxed text-[#756b63] dark:text-[#aba49d]">
            To ensure zero missed inquiries, we handle all brand collaborations, sponsored placements, and INCI reviews directly via email. Send your product link, full INCI ingredient list, and preferred package to:
          </p>
          <div className="mt-6 flex flex-col items-center justify-center gap-3 sm:flex-row">
            <CollabEmailButton
              subject="Brand Collaboration Inquiry — Mirha & Co."
              label="Email mirhalabs@gmail.com →"
              className="inline-flex items-center justify-center rounded-xl bg-[#fc2779] px-6 py-3 text-sm font-bold text-white shadow-sm transition hover:opacity-90"
            />
          </div>
          <p className="mt-4 text-xs text-[#8c8179] dark:text-[#aba49d]">
            Typical response time: within 24 hours · Founder &amp; general press:{" "}
            <a href="mailto:tanizcoldz@gmail.com" className="underline underline-offset-2 hover:text-[#fc2779]">
              tanizcoldz@gmail.com
            </a>
          </p>
        </div>
      </section>

      <div className="mt-8 text-center text-xs text-[#8c8179] dark:text-[#aba49d]">
        Collab desk:{" "}
        <a
          href="mailto:mirhalabs@gmail.com"
          className="font-semibold text-[#fc2779] underline underline-offset-2"
        >
          mirhalabs@gmail.com
        </a>{" "}
        ·{" "}
        <Link href="/b2b" className="underline underline-offset-2 hover:text-[#fc2779]">
          Explore B2B Widget &amp; API
        </Link>{" "}
        ·{" "}
        <Link href="/about" className="underline underline-offset-2 hover:text-[#fc2779]">
          Read about Mirha &amp; Co.
        </Link>
      </div>
    </main>
  );
}
