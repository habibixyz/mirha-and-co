import type { Metadata } from "next";
import Link from "next/link";

export const metadata: Metadata = {
  title: "Contact | Mirha & Co.",
  description:
    "Get in touch with the Mirha & Co. team. We'd love to hear from you — whether it's a question, a B2B collaboration, or just a hello.",
  alternates: {
    canonical: "https://www.mirhaandco.com/contact",
  },
  openGraph: {
    title: "Contact | Mirha & Co.",
    description:
      "Get in touch with the Mirha & Co. team. We'd love to hear from you — whether it's a question, a B2B collaboration, or just a hello.",
    url: "https://www.mirhaandco.com/contact",
    type: "website",
    images: [
      {
        url: "https://azsofabirbgovazlfzvn.supabase.co/storage/v1/object/public/blog-images/mirha-og-2026.jpg",
        width: 1200,
        height: 630,
        alt: "Mirha & Co. Contact Support",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Contact | Mirha & Co.",
    description: "Get in touch with the Mirha & Co. team.",
    images: ["https://azsofabirbgovazlfzvn.supabase.co/storage/v1/object/public/blog-images/mirha-og-2026.jpg"],
  },
};

const contactStructuredData = {
  "@context": "https://schema.org",
  "@type": "Organization",
  name: "Mirha & Co.",
  url: "https://www.mirhaandco.com",
  contactPoint: {
    "@type": "ContactPoint",
    email: "mirhalabs@gmail.com",
    contactType: "customer support",
    availableLanguage: "English"
  }
};

export default function ContactPage() {
  return (
    <main className="contact-page min-h-screen">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(contactStructuredData) }}
      />
      {/* Hero */}
      <section className="contact-hero">
        <p className="contact-eyebrow">
          Get In Touch
        </p>
        <h1 className="contact-title">
          CONTACT US
        </h1>
        <p className="contact-desc">
          Questions about our free skincare tools, D2C brand collaborations, or our B2B routine widget? Reach us directly by email—no forms lost in spam.
        </p>
      </section>

      {/* Cards */}
      <section className="contact-grid">
        {/* Brand Collabs & Sponsorships */}
        <div className="contact-card">
          <p className="card-eyebrow">
            Brand Collabs &amp; Media Kit
          </p>
          <h2 className="card-title">
            Work With Us
          </h2>
          <p className="card-desc">
            Interested in vetted D2C guide placements, homepage banners, or sponsored slots? Email{" "}
            <a href="mailto:mirhalabs@gmail.com?subject=Brand%20Collaboration%20-%20Mirha%20%26%20Co." style={{ color: "var(--rose)", fontWeight: 600 }}>
              mirhalabs@gmail.com
            </a>{" "}
            or view our rate card.
          </p>
          <Link href="/collab" className="card-link">
            View Media Kit &amp; Rate Card →
          </Link>
        </div>

        {/* B2B Widget & API */}
        <div className="contact-card">
          <p className="card-eyebrow">
            B2B Skincare Tech
          </p>
          <h2 className="card-title">
            Widget &amp; API
          </h2>
          <p className="card-desc">
            Want to embed our climate-calibrated routine widget or skin intelligence API on your Shopify or D2C store?
          </p>
          <Link href="/b2b" className="card-link">
            Explore B2B Widget &amp; API →
          </Link>
        </div>

        {/* Reader Questions & Support */}
        <div className="contact-card">
          <p className="card-eyebrow">
            Support &amp; Founder Desk
          </p>
          <h2 className="card-title">
            Need Help?
          </h2>
          <p className="card-desc">
            Questions about your Free Weekly AI Skin Scan, Ingredient Checker, Hard Water Test, or account? Email{" "}
            <a href="mailto:mirhalabs@gmail.com?subject=Mirha%20%26%20Co.%20Support" style={{ color: "var(--rose)", fontWeight: 600 }}>
              mirhalabs@gmail.com
            </a>{" "}
            or reach the founder directly below.
          </p>
          <a
            href="mailto:tanizcoldz@gmail.com?subject=Mirha%20%26%20Co.%20Founder%20Enquiry"
            className="card-link"
          >
            Founder: tanizcoldz@gmail.com →
          </a>
        </div>
      </section>

      {/* Social */}
      <section className="contact-social">
        <p className="contact-social-eyebrow">
          Follow Along
        </p>
        <div className="social-links-container">
          <a
            href="https://www.instagram.com/mirha_andco/"
            target="_blank"
            rel="noopener noreferrer"
            className="social-link"
          >
            Instagram ↗
          </a>
          <a
            href="https://www.linkedin.com/company/mirhaandco/"
            target="_blank"
            rel="noopener noreferrer"
            className="social-link"
          >
            LinkedIn ↗
          </a>
          <a
            href="https://www.facebook.com/profile.php?id=61597896930950"
            target="_blank"
            rel="noopener noreferrer"
            className="social-link"
          >
            Facebook ↗
          </a>
        </div>
      </section>
    </main>
  );
}
