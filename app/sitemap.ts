import type { MetadataRoute } from "next";
import { siteConfig } from "@/lib/site-config";
import { aboutContent } from "@/lib/content";

export const dynamic = "force-static";

const base = siteConfig.siteUrl.replace(/\/$/, "");
const lastModified = new Date();

export default function sitemap(): MetadataRoute.Sitemap {
  return [
    {
      url: `${base}/`,
      lastModified,
      images: [`${base}/images/og-image.jpg`, `${base}/images/logo-full.jpg`],
      changeFrequency: "monthly",
      priority: 1,
    },
    {
      url: `${base}/about/`,
      lastModified,
      images: aboutContent.gallery.map((p) => `${base}${p.src}`),
      changeFrequency: "monthly",
      priority: 0.7,
    },
  ];
}
