"use client";

import React, { useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { CITIES, GLOBAL_CITIES, CONCERNS } from "@/lib/programmatic-posts";

export default function RegionalGuidesSelector({ currency = "INR" }: { currency?: string }) {
  const router = useRouter();
  const [selectedCity, setSelectedCity] = useState("");
  const [selectedConcern, setSelectedConcern] = useState("");
  const [showAllLinks, setShowAllLinks] = useState(false);

  const handleNavigate = () => {
    if (selectedCity && selectedConcern) {
      router.push(`/blog/best-moisturizer-for-${selectedConcern}-in-${selectedCity}`);
    }
  };

  const featuredGlobal = GLOBAL_CITIES.slice(0, 8);
  const featuredIndia = CITIES.slice(0, 8);
  const topCities = currency === "INR" ? [...featuredIndia, ...featuredGlobal.slice(0, 4)] : [...featuredGlobal, ...featuredIndia.slice(0, 4)];

  return (
    <div className="regional-selector-box">
      <style>{`
        .regional-selector-box {
          background: #ffffff;
          padding: 2.2rem 1.5rem;
          border-radius: 20px;
          border: 1px solid #e6dcd2;
          max-width: 840px;
          margin: 0 auto 3rem;
          text-align: center;
          box-shadow: 0 4px 24px rgba(0, 0, 0, 0.02);
        }
        .regional-selector-title {
          font-family: var(--font-playfair), serif;
          font-size: 1.35rem;
          margin: 0 0 0.5rem;
          font-weight: 600;
          color: #1a1714;
        }
        .regional-selector-sub {
          font-size: 0.85rem;
          color: #6b6560;
          margin: 0 0 1.5rem;
        }
        .regional-select {
          padding: 0.75rem 1.2rem;
          border-radius: 999px;
          border: 1px solid #ded7cf;
          background: #faf8f5;
          color: #1a1714;
          outline: none;
          font-size: 0.85rem;
          min-width: 210px;
          font-family: var(--font-dm-sans), sans-serif;
        }
        .regional-city-pill {
          padding: 0.35rem 0.75rem;
          background: #faf8f5;
          border: 1px solid #e3ded8;
          border-radius: 999px;
          font-size: 0.75rem;
          color: #4a4540;
          text-decoration: none;
          transition: all 0.15s ease;
        }
        .regional-city-pill:hover {
          border-color: #fc2779;
          color: #fc2779;
        }
        html.dark .regional-selector-box, .dark .regional-selector-box {
          background: #181615 !important;
          border-color: rgba(255, 255, 255, 0.12) !important;
        }
        html.dark .regional-selector-title, .dark .regional-selector-title {
          color: #f6f3ee !important;
        }
        html.dark .regional-selector-sub, .dark .regional-selector-sub {
          color: #aba49d !important;
        }
        html.dark .regional-select, .dark .regional-select {
          background: #0f0e0d !important;
          border-color: rgba(255, 255, 255, 0.16) !important;
          color: #f6f3ee !important;
        }
        html.dark .regional-city-pill, .dark .regional-city-pill {
          background: rgba(255, 255, 255, 0.05) !important;
          border-color: rgba(255, 255, 255, 0.12) !important;
          color: #e6dcd2 !important;
        }
        html.dark .regional-city-pill:hover, .dark .regional-city-pill:hover {
          border-color: #fc2779 !important;
          color: #fc2779 !important;
        }
      `}</style>

      <h3 className="regional-selector-title">
        Regional Skincare &amp; Climate Guides
      </h3>
      <p className="regional-selector-sub">
        Select your city and primary skin concern for a customized climate intelligence analysis.
      </p>

      {/* Interactive Select Controls */}
      <div
        style={{
          display: "flex",
          gap: "0.85rem",
          justifyContent: "center",
          flexWrap: "wrap",
          marginBottom: "1.5rem",
        }}
      >
        <select
          value={selectedCity}
          onChange={(e) => setSelectedCity(e.target.value)}
          className="regional-select"
        >
          <option value="">Select City</option>
          <optgroup label="Global Cities">
            {GLOBAL_CITIES.map((city) => (
              <option key={city.slug} value={city.slug}>
                {city.name} ({city.state})
              </option>
            ))}
          </optgroup>
          <optgroup label="India">
            {CITIES.map((city) => (
              <option key={city.slug} value={city.slug}>
                {city.name}
              </option>
            ))}
          </optgroup>
        </select>

        <select
          value={selectedConcern}
          onChange={(e) => setSelectedConcern(e.target.value)}
          className="regional-select"
        >
          <option value="">Select Concern</option>
          {CONCERNS.map((concern) => (
            <option key={concern.slug} value={concern.slug}>
              {concern.name}
            </option>
          ))}
        </select>

        <button
          onClick={handleNavigate}
          disabled={!selectedCity || !selectedConcern}
          style={{
            background: selectedCity && selectedConcern ? "#fc2779" : "#c7bfb7",
            color: "#fff",
            border: "none",
            padding: "0.75rem 2rem",
            borderRadius: "999px",
            cursor: selectedCity && selectedConcern ? "pointer" : "not-allowed",
            fontSize: "0.8rem",
            fontWeight: 700,
            letterSpacing: "0.08em",
            textTransform: "uppercase",
            transition: "all 0.2s ease",
            boxShadow: selectedCity && selectedConcern ? "0 4px 12px rgba(252, 39, 121, 0.2)" : "none",
          }}
        >
          View Guide
        </button>
      </div>

      {/* Crawlable Link Directory for SEO & Accessibility */}
      <div style={{ borderTop: "1px solid rgba(155, 126, 107, 0.22)", paddingTop: "1.25rem", marginTop: "1rem" }}>
        <button
          onClick={() => setShowAllLinks(!showAllLinks)}
          style={{
            background: "none",
            border: "none",
            color: "#8c8179",
            fontSize: "0.8rem",
            fontWeight: 600,
            cursor: "pointer",
            display: "inline-flex",
            alignItems: "center",
            gap: "0.4rem",
          }}
        >
          <span>{showAllLinks ? "Hide Regional Index" : "Browse Popular City Guides"}</span>
          <span>{showAllLinks ? "▲" : "▼"}</span>
        </button>

        {showAllLinks && (
          <div style={{ marginTop: "1.25rem", textAlign: "left" }}>
            {CONCERNS.map((concern) => (
              <div key={concern.slug} style={{ marginBottom: "1.25rem" }}>
                <div style={{ fontSize: "0.75rem", fontWeight: 700, textTransform: "uppercase", color: "#fc2779", letterSpacing: "0.05em", marginBottom: "0.5rem" }}>
                  {concern.name} Guides by City
                </div>
                <div style={{ display: "flex", flexWrap: "wrap", gap: "0.5rem" }}>
                  {topCities.map((city) => (
                    <Link
                      key={`${concern.slug}-${city.slug}`}
                      href={`/blog/best-moisturizer-for-${concern.slug}-in-${city.slug}`}
                      className="regional-city-pill"
                    >
                      {city.name}
                    </Link>
                  ))}
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
