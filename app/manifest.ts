import type { MetadataRoute } from "next";

export default function manifest(): MetadataRoute.Manifest {
  return {
    name: "Mirha & Co. — Skincare Intelligence",
    short_name: "Mirha & Co.",
    description:
      "Free weekly AI skin scans, climate-calibrated AM/PM routines, ingredient conflict checks, and city hard-water audits.",
    start_url: "/",
    display: "standalone",
    background_color: "#fdf6f0",
    theme_color: "#b57763",
    orientation: "portrait",
    icons: [
      {
        src: "https://azsofabirbgovazlfzvn.supabase.co/storage/v1/object/public/blog-images/mirha-pwa-192.png?v=2",
        sizes: "192x192",
        type: "image/png",
        purpose: "any",
      },
      {
        src: "https://azsofabirbgovazlfzvn.supabase.co/storage/v1/object/public/blog-images/mirha-pwa-512.png?v=2",
        sizes: "512x512",
        type: "image/png",
        purpose: "maskable",
      },
    ],
  };
}
