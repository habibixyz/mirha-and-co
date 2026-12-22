"use client";

import { useState, useEffect } from "react";
import { ZoomIn, ZoomOut, X } from "lucide-react";

interface ProductImageZoomProps {
  src: string;
  alt: string;
}

export default function ProductImageZoom({ src, alt }: ProductImageZoomProps) {
  const [isHovering, setIsHovering] = useState(false);
  const [origin, setOrigin] = useState({ x: 50, y: 50 });
  const [lightboxOpen, setLightboxOpen] = useState(false);
  const [lightboxZoomed, setLightboxZoomed] = useState(false);

  useEffect(() => {
    if (!lightboxOpen) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        setLightboxOpen(false);
        setLightboxZoomed(false);
      }
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [lightboxOpen]);

  const handleMouseMove = (e: React.MouseEvent<HTMLElement>) => {
    const rect = e.currentTarget.getBoundingClientRect();
    const x = Math.max(0, Math.min(100, ((e.clientX - rect.left) / rect.width) * 100));
    const y = Math.max(0, Math.min(100, ((e.clientY - rect.top) / rect.height) * 100));
    setOrigin({ x, y });
  };

  return (
    <>
      <figure
        className="product-zoom-wrap"
        onMouseEnter={() => setIsHovering(true)}
        onMouseLeave={() => setIsHovering(false)}
        onMouseMove={handleMouseMove}
        onClick={() => setLightboxOpen(true)}
        title="Hover or tap to magnify product"
        style={{
          position: "relative",
          width: "100%",
          height: "100%",
          margin: 0,
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          overflow: "hidden",
          cursor: isHovering ? "zoom-in" : "pointer",
          borderRadius: "10px",
        }}
      >
        <img
          src={src}
          alt={alt}
          style={{
            width: "82%",
            height: "82%",
            maxHeight: "380px",
            objectFit: "contain",
            objectPosition: "center",
            transform: isHovering ? "scale(2.15)" : "scale(1)",
            transformOrigin: `${origin.x}% ${origin.y}%`,
            transition: isHovering ? "transform 0.08s ease-out" : "transform 0.25s ease",
            willChange: "transform",
          }}
        />
        <span
          style={{
            position: "absolute",
            bottom: "10px",
            right: "10px",
            display: "inline-flex",
            alignItems: "center",
            gap: "5px",
            padding: "5px 10px",
            borderRadius: "999px",
            background: "rgba(26, 23, 20, 0.78)",
            color: "#ffffff",
            fontSize: "11px",
            fontWeight: 600,
            letterSpacing: "0.03em",
            pointerEvents: "none",
            backdropFilter: "blur(6px)",
          }}
        >
          <ZoomIn size={13} />
          {isHovering ? "Magnifying · Click to expand" : "Hover or tap to zoom"}
        </span>
      </figure>

      {lightboxOpen && (
        <aside
          role="dialog"
          aria-modal="true"
          aria-label={`Magnified view of ${alt}`}
          onClick={() => {
            setLightboxOpen(false);
            setLightboxZoomed(false);
          }}
          style={{
            position: "fixed",
            inset: 0,
            zIndex: 99999,
            background: "rgba(12, 10, 9, 0.88)",
            backdropFilter: "blur(8px)",
            display: "flex",
            flexDirection: "column",
            alignItems: "center",
            justifyContent: "center",
            padding: "20px",
          }}
        >
          <div
            onClick={(e) => e.stopPropagation()}
            style={{
              position: "relative",
              width: "min(92vw, 760px)",
              height: "min(82vh, 720px)",
              background: "#ffffff",
              borderRadius: "16px",
              overflow: lightboxZoomed ? "auto" : "hidden",
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              padding: "24px",
              boxShadow: "0 24px 60px rgba(0, 0, 0, 0.5)",
            }}
          >
            <div
              style={{
                position: "fixed",
                top: "20px",
                right: "20px",
                display: "flex",
                gap: "8px",
                zIndex: 100000,
              }}
            >
              <button
                type="button"
                onClick={() => setLightboxZoomed((z) => !z)}
                style={{
                  display: "inline-flex",
                  alignItems: "center",
                  gap: "6px",
                  padding: "9px 14px",
                  borderRadius: "999px",
                  border: "1px solid rgba(255,255,255,0.2)",
                  background: "#1a1714",
                  color: "#ffffff",
                  fontSize: "12px",
                  fontWeight: 600,
                  cursor: "pointer",
                }}
              >
                {lightboxZoomed ? <ZoomOut size={15} /> : <ZoomIn size={15} />}
                {lightboxZoomed ? "Reset (1x)" : "Zoom (2.5x)"}
              </button>
              <button
                type="button"
                aria-label="Close zoom view"
                onClick={() => {
                  setLightboxOpen(false);
                  setLightboxZoomed(false);
                }}
                style={{
                  display: "inline-flex",
                  alignItems: "center",
                  justifyContent: "center",
                  width: "38px",
                  height: "38px",
                  borderRadius: "999px",
                  border: "1px solid rgba(255,255,255,0.2)",
                  background: "#1a1714",
                  color: "#ffffff",
                  cursor: "pointer",
                }}
              >
                <X size={18} />
              </button>
            </div>

            <img
              src={src}
              alt={alt}
              onClick={() => setLightboxZoomed((z) => !z)}
              style={{
                maxWidth: lightboxZoomed ? "none" : "100%",
                maxHeight: lightboxZoomed ? "none" : "100%",
                width: lightboxZoomed ? "180%" : "auto",
                height: "auto",
                objectFit: "contain",
                cursor: lightboxZoomed ? "zoom-out" : "zoom-in",
                transition: "width 0.2s ease",
              }}
            />
          </div>
        </aside>
      )}
    </>
  );
}
