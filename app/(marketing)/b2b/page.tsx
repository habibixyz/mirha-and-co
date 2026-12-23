"use client";

import React, { useState } from "react";
import Link from "next/link";
import { Droplets, Code2, Sparkles as _UnusedSparkles, Check, Copy, ArrowRight, ShieldCheck, Zap, Mail } from "lucide-react";
import { B2BApiSandbox } from "@/components/B2BApiSandbox";
import { CollabEmailButton } from "@/components/CollabEmailButton";
import { useGlobalization } from "@/components/GlobalizationContext";

const WIDGET_SNIPPET = `<div id="mirha-climate-widget"></div>
<script src="https://www.mirhaandco.com/api/v1/widget?apiKey=YOUR_API_KEY&skinType=oily&mainConcern=acne"></script>`;

export default function B2BPage() {
  const [copiedSnippet, setCopiedSnippet] = useState(false);
  const { currency } = useGlobalization();
  const isIndia = currency === "INR";
  const sandboxPrice = isIndia ? "₹0" : "$0";
  const pilotPrice = isIndia ? "₹4,999" : "$59";

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(WIDGET_SNIPPET);
      setCopiedSnippet(true);
      setTimeout(() => setCopiedSnippet(false), 2000);
    } catch {
      // ignore
    }
  };

  return (
    <main className="min-h-screen overflow-x-hidden bg-[#fffcf8] px-4 py-12 text-[#1a1714] sm:px-6 sm:py-16 dark:bg-[#0b0d12] dark:text-[#f7f5f2]">
      <div className="mx-auto max-w-4xl">
        {/* Hero */}
        <section className="text-center">
          <span className="inline-flex items-center gap-1.5 rounded-full border border-[#fc2779]/30 bg-[#fc2779]/10 px-3.5 py-1 text-[11px] font-bold uppercase tracking-[0.16em] text-[#fc2779]">
            <Droplets size={12} /> For Shopify &amp; D2C Skincare Brands
          </span>

          <h1 className="mt-4 font-serif text-3xl font-normal leading-tight tracking-tight sm:text-5xl">
            Recommend the Right Product for Every Customer&apos;s City &amp; Water
          </h1>

          <p className="mx-auto mt-4 max-w-2xl text-sm leading-relaxed text-[#6b625a] sm:text-base dark:text-[#aba49d]">
            Drop one lightweight script onto your product page. Mirha detects your shopper&apos;s local tap water hardness (PPM) and weather in real time—and recommends the right products from your catalog.
          </p>

          <div className="mt-7 flex flex-col items-center justify-center gap-3 sm:flex-row">
            <a
              href="#live-demo"
              className="inline-flex w-full items-center justify-center gap-2 rounded-xl bg-[#fc2779] px-6 py-3 text-sm font-bold text-white shadow-sm transition hover:opacity-90 sm:w-auto"
            >
              Try Live Demo <ArrowRight size={15} />
            </a>
            <CollabEmailButton
              subject="B2B Widget Pilot — Mirha & Co."
              label="Email mirhalabs@gmail.com →"
              className="inline-flex w-full items-center justify-center gap-2 rounded-xl border border-[#d8cfc5] bg-white px-6 py-3 text-sm font-semibold text-[#1a1714] transition hover:border-[#fc2779] sm:w-auto dark:border-white/15 dark:bg-[#151821] dark:text-[#f7f5f2]"
            />
          </div>

          <div className="mt-4 text-xs text-[#8c8179] dark:text-[#aba49d]">
            Already have an API key?{" "}
            <Link href="/b2b/dashboard" className="font-semibold text-[#fc2779] underline underline-offset-2">
              Open Partner Dashboard →
            </Link>
          </div>
        </section>

        {/* 3 Simple Steps */}
        <section className="mt-14 grid gap-4 sm:grid-cols-3">
          <div className="rounded-2xl border border-[#eae2d8] bg-white p-5 dark:border-white/10 dark:bg-[#141720]">
            <div className="inline-flex h-8 w-8 items-center justify-center rounded-lg bg-[#fc2779]/10 text-xs font-bold text-[#fc2779]">
              1
            </div>
            <h2 className="mt-3 font-serif text-lg">Paste 1 Script Tag</h2>
            <p className="mt-1.5 text-xs leading-relaxed text-[#6b625a] dark:text-[#aba49d]">
              Works on Shopify, WooCommerce, or custom React stores in under 2 minutes with zero backend setup.
            </p>
          </div>

          <div className="rounded-2xl border border-[#eae2d8] bg-white p-5 dark:border-white/10 dark:bg-[#141720]">
            <div className="inline-flex h-8 w-8 items-center justify-center rounded-lg bg-[#fc2779]/10 text-xs font-bold text-[#fc2779]">
              2
            </div>
            <h2 className="mt-3 font-serif text-lg">Live Water &amp; Climate Check</h2>
            <p className="mt-1.5 text-xs leading-relaxed text-[#6b625a] dark:text-[#aba49d]">
              Reads the shopper&apos;s city tap-water mineral hardness (PPM), temperature, and humidity automatically.
            </p>
          </div>

          <div className="rounded-2xl border border-[#eae2d8] bg-white p-5 dark:border-white/10 dark:bg-[#141720]">
            <div className="inline-flex h-8 w-8 items-center justify-center rounded-lg bg-[#fc2779]/10 text-xs font-bold text-[#fc2779]">
              3
            </div>
            <h2 className="mt-3 font-serif text-lg">Show Your Best-Fit SKUs</h2>
            <p className="mt-1.5 text-xs leading-relaxed text-[#6b625a] dark:text-[#aba49d]">
              Matches your own brand catalog so shoppers buy the right cleanser, barrier cream, or SPF for their city.
            </p>
          </div>
        </section>

        {/* 1-Line Embed Snippet */}
        <section className="mt-12 rounded-2xl border border-[#eae2d8] bg-white p-5 sm:p-6 dark:border-white/10 dark:bg-[#141720]">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-[#fc2779]">
              <Code2 size={15} /> Quick Embed (Replace <code className="rounded bg-[#fc2779]/10 px-1.5 py-0.5">YOUR_API_KEY</code> with your partner key)
            </div>
            <button
              type="button"
              onClick={handleCopy}
              className="inline-flex items-center gap-1.5 rounded-lg border border-[#d8cfc5] px-3 py-1.5 text-xs font-semibold transition hover:border-[#fc2779] dark:border-white/15"
            >
              {copiedSnippet ? <Check size={13} className="text-emerald-500" /> : <Copy size={13} />}
              {copiedSnippet ? "Copied" : "Copy Embed"}
            </button>
          </div>

          <pre className="mt-3 overflow-x-auto rounded-xl bg-[#0d1017] p-4 text-xs leading-relaxed text-[#e2e8f0]">
            <code>{WIDGET_SNIPPET}</code>
          </pre>
        </section>

        {/* Live API Sandbox */}
        <section id="live-demo" className="mt-12 scroll-mt-16">
          <div className="mb-4 text-center">
            <p className="text-[11px] font-bold uppercase tracking-[0.18em] text-[#fc2779]">
              Interactive Test
            </p>
            <h2 className="mt-1 font-serif text-2xl sm:text-3xl">
              Test Any City &amp; Skin Concern Live
            </h2>
          </div>
          <B2BApiSandbox defaultApiKey="b2b_trial_key" />
        </section>

        {/* Simple Pilot Pricing */}
        <section className="mt-12 grid gap-5 sm:grid-cols-2">
          <div className="rounded-2xl border border-[#eae2d8] bg-white p-6 dark:border-white/10 dark:bg-[#141720]">
            <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-[#6b625a] dark:text-[#aba49d]">
              <Zap size={14} className="text-[#fc2779]" /> Free Sandbox
            </div>
            <div className="mt-2 font-serif text-3xl">{sandboxPrice}</div>
            <p className="mt-2 text-xs leading-relaxed text-[#6b625a] dark:text-[#aba49d]">
              Test the widget and JSON API immediately using <code className="font-semibold">b2b_trial_key</code>.
            </p>
            <ul className="mt-4 space-y-2 text-xs text-[#4a433d] dark:text-[#d6d0c8]">
              <li>• Live water hardness &amp; weather lookup</li>
              <li>• Instant widget &amp; REST API testing</li>
            </ul>
          </div>

          <div className="rounded-2xl border-2 border-[#fc2779] bg-white p-6 dark:bg-[#141720]">
            <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-[#fc2779]">
              <ShieldCheck size={14} /> Brand Pilot
            </div>
            <div className="mt-2 flex items-baseline gap-1.5">
              <span className="font-serif text-3xl">{pilotPrice}</span>
              <span className="text-xs text-[#8c8179] dark:text-[#aba49d]">/ month</span>
            </div>
            <p className="mt-2 text-xs leading-relaxed text-[#6b625a] dark:text-[#aba49d]">
              Custom-mapped to your brand&apos;s SKUs, domain-locked API key, and light/dark theme matching.
            </p>
            <CollabEmailButton
              subject={`Start B2B Widget Pilot (${pilotPrice}/mo) — Mirha & Co.`}
              label="Start Pilot via Email →"
              className="mt-5 block rounded-xl bg-[#fc2779] py-2.5 text-center text-xs font-bold uppercase tracking-wider text-white transition hover:opacity-90"
            />
          </div>
        </section>

        <div className="mt-10 text-center text-xs text-[#8c8179] dark:text-[#aba49d]">
          Looking for editorial guide placements instead?{" "}
          <Link href="/collab" className="font-semibold text-[#fc2779] underline underline-offset-2">
            View Brand Collab Rate Card →
          </Link>
        </div>
      </div>
    </main>
  );
}
