import { defineConfig, fontProviders } from "astro/config";
import tailwindcss from "@tailwindcss/vite";
import sitemap from "@astrojs/sitemap";
import robotsTxt from "astro-robots-txt";

export default defineConfig({
  site: "https://sidagrawal.com",
  integrations: [
    sitemap({
      changefreq: "monthly",
      priority: 0.7,
      lastmod: new Date(),
      serialize(item) {
        const path = new URL(item.url).pathname;
        if (path === "/") {
          item.priority = 1.0;
          item.changefreq = "weekly";
        } else if (/^\/(projects|about|blog)\/$/.test(path)) {
          item.priority = 0.9;
        }
        return item;
      },
    }),
    robotsTxt({
      policy: [
        { userAgent: "*", allow: "/" },
        // Answer / AI engines are welcome to read and cite the site.
        ...[
          "GPTBot", "OAI-SearchBot", "ChatGPT-User", "ClaudeBot", "Claude-User",
          "Claude-SearchBot", "anthropic-ai", "PerplexityBot", "Perplexity-User",
          "Google-Extended", "Applebot-Extended", "CCBot", "cohere-ai", "Bingbot",
        ].map((userAgent) => ({ userAgent, allow: "/" })),
      ],
      sitemap: true,
      host: false,
    }),
  ],
  vite: {
    plugins: [tailwindcss()],
  },
  fonts: [
    {
      provider: fontProviders.google(),
      name: "Space Grotesk",
      cssVariable: "--font-display",
      weights: [500, 600, 700],
    },
    {
      provider: fontProviders.google(),
      name: "Inter",
      cssVariable: "--font-body",
      weights: [400, 500, 600, 700],
    },
    {
      provider: fontProviders.google(),
      name: "Rubik",
      cssVariable: "--font-name",
      weights: ["400 900"],
    },
    {
      provider: fontProviders.google(),
      name: "Caveat",
      cssVariable: "--font-hand",
      weights: [600],
    },
  ],
});
