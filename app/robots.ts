import type { MetadataRoute } from "next";
import { siteConfig } from "@/lib/site-config";

export const dynamic = "force-static";

export default function robots(): MetadataRoute.Robots {
  return {
    rules: [
      { userAgent: "*", allow: "/" },
      // Answer engines / AI assistants: explicitly welcome so the business can be cited in AI answers.
      {
        userAgent: [
          "GPTBot",
          "OAI-SearchBot",
          "ChatGPT-User",
          "PerplexityBot",
          "Perplexity-User",
          "ClaudeBot",
          "Claude-SearchBot",
          "Claude-User",
          "Google-Extended",
          "Applebot-Extended",
          "Bingbot",
          "CCBot",
        ],
        allow: "/",
      },
    ],
    sitemap: `${siteConfig.siteUrl.replace(/\/$/, "")}/sitemap.xml`,
  };
}
