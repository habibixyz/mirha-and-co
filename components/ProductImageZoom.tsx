"use client";

import { useState, useEffect } from "react";
import { createPortal } from "react-dom";
import { ZoomIn, ZoomOut, X } from "lucide-react";

interface ProductImageZoomProps {
  src: string;
  alt: string;
}

export default function ProductImageZoom({ src, alt }: ProductImageZoomProps) {
  const [canHover, setCanHover] = useState(false);
  const [isHovering, setIsHovering] = useState(false);
  const [origin, setOrigin] = useState({ x: 50, y: 50 });
  const [lightboxOpen, setLightboxOpen] = useState(false);
  const [lightboxZoomed, setLightboxZoomed] = useState(false);

  useEffect(() => {
    setCanHover(window.matchMedia("(hover: hover) and (pointer: fine)").matches);
  }, []);

  useEffect(() => {
    if (!lightboxOpen) return;

    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";

    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        setLightboxOpen(false);
        setLightboxZoomed(false);
      }
    };
    window.addEventListener("keydown", onKeyDown);

    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener("keydown", onKeyDown);
    };
  }, [lightboxOpen]);

  const handleMouseMove = (e: React.MouseEvent<HTMLElement>) => {
    if (!canHover) return;
    const rect = e.currentTarget.getBoundingClientRect();
    const x = Math.max(0, Math.min(100, ((e.clientX - rect.left) / rect.width) * 100));
    const y = Math.max(0, Math.min(100, ((e.clientY - rect.top) / rect.height) * 100));
    setOrigin({ x, y });
  };

  const closeLightbox = () => {
    setLightboxOpen(false);
    setLightboxZoomed(false);
  };

  const lightbox =
    lightboxOpen && typeof document !== "undefined"
      ? createPortal(
          <div
            role="dialog"
            aria-modal="true"
            aria-label={`Magnified view of ${alt}`}
            onClick={closeLightbox}
            style={{
              position: "fixed",
              inset: 0,
              zIndex: 999999,
              background: "rgba(10, 9, 8, 0.94)",
              backdropFilter: "blur(10px)",
              WebkitBackdropFilter: "blur(10px)",
              display: "flex",
              flexDirection: "column",
              alignItems: "center",
              justifyContent: "center",
              padding:
                "max(72px, calc(env(safe-area-inset-top) + 60px)) 16px max(24px, calc(env(safe-area-inset-bottom) + 16px))",
              boxSizing: "border-box",
            }}
          >
            {/* Top Controls Bar */}
            <div
              onClick={(e) => e.stopPropagation()}
              style={{
                position: "fixed",
                top: "max(14px, env(safe-area-inset-top))",
                left: "16px",
                right: "16px",
                display: "flex",
                alignItems: "center",
                justifyContent: "flex-end",
                gap: "10px",
                zIndex: 1000000,
              }}
            >
              <button
                type="button"
                onClick={() => setLightboxZoomed((z) => !z)}
                style={{
                  display: "inline-flex",
                  alignItems: "center",
                  gap: "6px",
                  padding: "9px 15px",
                  borderRadius: "999px",
                  border: "1px solid rgba(255,255,255,0.22)",
                  background: "#1c1917",
                  color: "#ffffff",
                  fontSize: "13px",
                  fontWeight: 600,
                  cursor: "pointer",
                  boxShadow: "0 4px 16px rgba(0,0,0,0.4)",
                }}
              >
                {lightboxZoomed ? <ZoomOut size={15} /> : <ZoomIn size={15} />}
                {lightboxZoomed ? "Reset (1x)" : "Zoom (2.5x)"}
              </button>
              <button
                type="button"
                aria-label="Close zoom view"
                onClick={closeLightbox}
                style={{
                  display: "inline-flex",
                  alignItems: "center",
                  justifyContent: "center",
                  width: "38px",
                  height: "38px",
                  borderRadius: "999px",
                  border: "1px solid rgba(255,255,255,0.22)",
                  background: "#1c1917",
                  color: "#ffffff",
                  cursor: "pointer",
                  boxShadow: "0 4px 16px rgba(0,0,0,0.4)",
                }}
              >
                <X size={18} />
              </button>
            </div>

            {/* White Product Canvas */}
            <div
              onClick={(e) => e.stopPropagation()}
              style={{
                width: "min(92vw, 720px)",
                height: "min(74dvh, 680px)",
                background: "#ffffff",
                borderRadius: "16px",
                overflow: lightboxZoomed ? "auto" : "hidden",
                WebkitOverflowScrolling: "touch",
                display: "flex",
                alignItems: lightboxZoomed ? "flex-start" : "center",
                justifyContent: lightboxZoomed ? "flex-start" : "center",
                padding: "16px",
                boxSizing: "border-box",
                boxShadow: "0 24px 64px rgba(0, 0, 0, 0.55)",
              }}
            >
              <img
                src={src}
                alt={alt}
                onClick={() => setLightboxZoomed((z) => !z)}
                style={{
                  display: "block",
                  maxWidth: lightboxZoomed ? "none" : "100%",
                  maxHeight: lightboxZoomed ? "none" : "100%",
                  width: lightboxZoomed ? "220%" : "auto",
                  height: "auto",
                  margin: lightboxZoomed ? "0" : "auto",
                  objectFit: "contain",
                  cursor: lightboxZoomed ? "zoom-out" : "zoom-in",
                  touchAction: "pinch-zoom pan-x pan-y",
                }}
              />
            </div>

            <span
              style={{
                marginTop: "12px",
                fontSize: "12px",
                color: "rgba(255,255,255,0.68)",
                textAlign: "center",
                pointerEvents: "none",
              }}
            >
              {lightboxZoomed ? "Drag to inspect · Tap image to reset" : "Tap image or Zoom button to inspect label"}
            </span>
          </div>,
          document.body
        )
      : null;

  return (
    <>
      <figure
        className="product-zoom-wrap"
        onMouseEnter={() => {
          if (canHover) setIsHovering(true);
        }}
        onMouseLeave={() => setIsHovering(false)}
        onMouseMove={handleMouseMove}
        onClick={() => setLightboxOpen(true)}
        title="Tap or hover to magnify product"
        style={{
          position: "relative",
          width: "100%",
          height: "100%",
          margin: 0,
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          overflow: "hidden",
          cursor: canHover && isHovering ? "zoom-in" : "pointer",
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
            transform: canHover && isHovering ? "scale(2.15)" : "scale(1)",
            transformOrigin: `${origin.x}% ${origin.y}%`,
            transition: canHover && isHovering ? "transform 0.08s ease-out" : "transform 0.25s ease",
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
          {canHover ? (isHovering ? "Magnifying · Click to expand" : "Hover or tap to zoom") : "Tap to zoom"}
        </span>
      </figure>

      {lightbox}
    </>
  );
}
