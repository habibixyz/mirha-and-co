import type { Metadata } from "next";
import ShopFilterClientLazy from "@/components/ShopFilterClientLazy";

export const metadata: Metadata = {
  title: "Curated Skincare & Haircare Shop | Mirha & Co.",
  description:
    "Browse dermatologist-backed cleansers, sunscreens, barrier creams, and hard-water haircare filtered by skin concern, budget, and climate.",
  alternates: {
    canonical: "https://www.mirhaandco.com/shop",
  },
};

export default function ShopPage() {
  return (
    <main className="min-h-screen bg-[var(--bg,#fffcf8)] py-6">
      <div className="mx-auto max-w-6xl px-4">
        <ShopFilterClientLazy />
      </div>
    </main>
  );
}
