import type { Metadata } from "next";
import Link from "next/link";
import CollabForm from "@/components/CollabForm";

export const metadata: Metadata = {
  title: "Brand Collaborations & Partnerships | Mirha & Co.",
  description:
    "Partner with Mirha & Co. for editorial product features, routine placements, and skincare brand campaigns.",
  alternates: {
    canonical: "https://www.mirhaandco.com/collab",
  },
};

export default function CollabPage() {
  return (
    <main className="min-h-screen bg-[#fffcf8] px-4 py-14 text-[#2b2826] sm:px-6 sm:py-20 dark:bg-[#0f0e0d] dark:text-[#f7f5f2]">
      <div className="mx-auto max-w-2xl text-center">
        <p className="text-[11px] font-bold uppercase tracking-[0.22em] text-[#fc2779]">
          Brand Partnerships
        </p>
        <h1 className="mt-2 font-serif text-3xl font-normal tracking-tight sm:text-4xl">
          Collaborate With Mirha &amp; Co.
        </h1>
        <p className="mx-auto mt-3 max-w-xl text-sm leading-relaxed text-[#756b63] dark:text-[#aba49d]">
          Want your skincare, haircare, or beauty brand featured in our routine guides, comparisons, or product tools? Submit your brand details below and we&apos;ll get back to you within 2–3 business days.
        </p>
      </div>

      <div className="mx-auto mt-10 max-w-xl">
        <CollabForm />
      </div>

      <div className="mt-8 text-center text-xs text-[#8c8179] dark:text-[#aba49d]">
        Prefer email? Reach us directly at{" "}
        <a
          href="mailto:tanizcoldz@gmail.com"
          className="font-semibold text-[#fc2779] underline underline-offset-2"
        >
          tanizcoldz@gmail.com
        </a>{" "}
        ·{" "}
        <Link href="/about" className="underline underline-offset-2 hover:text-[#fc2779]">
          Read about Mirha &amp; Co.
        </Link>
      </div>
    </main>
  );
}
