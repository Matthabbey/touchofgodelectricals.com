import type { MetadataRoute } from "next";
import { siteConfig } from "@/lib/site-config";

export const dynamic = "force-static";

export default function manifest(): MetadataRoute.Manifest {
  return {
    name: siteConfig.brandName,
    short_name: "Touch of God",
    description: "Electrical installation, solar & inverter, CCTV and maintenance in Lagos.",
    start_url: "/",
    display: "standalone",
    background_color: "#ffffff",
    theme_color: "#E31E24",
    icons: [
      { src: "/icon.png", sizes: "any", type: "image/png" },
      { src: "/apple-icon.png", sizes: "180x180", type: "image/png" },
    ],
  };
}
