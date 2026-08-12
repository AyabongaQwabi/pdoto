import type { MetadataRoute } from "next";
import { SITE_URL } from "@/lib/seo";

// PdotO is a working musician promoting his own catalogue, so this policy
// deliberately allows the major AI answer-engine crawlers (GPTBot, ClaudeBot,
// PerplexityBot, Google-Extended, etc.) in addition to standard search
// crawlers — visibility in AI-generated answers is treated as upside, not
// a risk to defend against. Only checkout/order/API routes are disallowed,
// since they carry no indexable content and gate real purchase flows.
export default function robots(): MetadataRoute.Robots {
  const disallow = ["/api/", "/music/thank-you"];

  return {
    rules: [
      {
        userAgent: "*",
        allow: "/",
        disallow
      },
      // Search + AI answer engine crawlers explicitly allowed for visibility.
      { userAgent: "Googlebot", allow: "/", disallow },
      { userAgent: "Bingbot", allow: "/", disallow },
      { userAgent: "GPTBot", allow: "/", disallow },
      { userAgent: "ChatGPT-User", allow: "/", disallow },
      { userAgent: "OAI-SearchBot", allow: "/", disallow },
      { userAgent: "ClaudeBot", allow: "/", disallow },
      { userAgent: "Claude-Web", allow: "/", disallow },
      { userAgent: "anthropic-ai", allow: "/", disallow },
      { userAgent: "PerplexityBot", allow: "/", disallow },
      { userAgent: "Perplexity-User", allow: "/", disallow },
      { userAgent: "Google-Extended", allow: "/", disallow },
      { userAgent: "Applebot", allow: "/", disallow },
      { userAgent: "Applebot-Extended", allow: "/", disallow },
      { userAgent: "meta-externalagent", allow: "/", disallow },
      { userAgent: "CCBot", allow: "/", disallow },
      { userAgent: "Bytespider", allow: "/", disallow }
    ],
    sitemap: `${SITE_URL}/sitemap.xml`,
    host: SITE_URL
  };
}
