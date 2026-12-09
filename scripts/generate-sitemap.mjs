import { createClient } from "@sanity/client";
import { loadEnv } from "vite";
import { mkdir, writeFile } from "node:fs/promises";
import { projects } from "../src/data/projects.js";

const SITE_URL = "https://sarshaparisdigital.tech";

// Load existing environment variables
const env = loadEnv("production", process.cwd(), "VITE_");

// Sanity client for build-time queries
const client = createClient({
  projectId: env.VITE_SANITY_PROJECT_ID,
  dataset: env.VITE_SANITY_DATASET,
  apiVersion: env.VITE_SANITY_API_VERSION,
  useCdn: false,
  perspective: "published",
});

// Static website pages
const staticPages = [
  "/",
  "/about",
  "/projects",
  "/journal",
  "/university",
  "/contact",
];

// Generate project URLs
const projectPages = projects
  .filter((project) => project.slug)
  .map((project) => ({
    path: `/projects/${encodeURIComponent(project.slug)}`,
  }));

// Escape XML special characters
const escapeXml = (value) =>
  String(value)
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&apos;");

async function generateSitemap() {
  try {
    console.log("Generating sitemap...");

    // Fetch published journal articles
    const articles = await client.fetch(`
      *[_type == "article" && defined(slug.current)] {
        "slug": slug.current,
        "lastModified": _updatedAt
      }
    `);

    const articlePages = articles.map((article) => ({
      path: `/journal/${encodeURIComponent(article.slug)}`,
      lastModified: article.lastModified,
    }));

    // Combine all website pages
    const pages = [
      ...staticPages.map((path) => ({ path })),
      ...projectPages,
      ...articlePages,
    ];

    const uniquePages = [
      ...new Map(pages.map((page) => [page.path, page])).values(),
    ];

    // Generate XML
    const sitemap = `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${uniquePages
  .map(
    (page) => `  <url>
    <loc>${escapeXml(`${SITE_URL}${page.path}`)}</loc>${
      page.lastModified
        ? `\n    <lastmod>${escapeXml(page.lastModified)}</lastmod>`
        : ""
    }
  </url>`
  )
  .join("\n")}
</urlset>
`;

    await mkdir("public", { recursive: true });
    await writeFile("public/sitemap.xml", sitemap, "utf8");

    console.log("Sitemap generated successfully!");
    console.log(`Static pages: ${staticPages.length}`);
    console.log(`Project pages: ${projectPages.length}`);
    console.log(`Journal articles: ${articlePages.length}`);
    console.log(`Total unique URLs: ${uniquePages.length}`);
  } catch (error) {
    console.error("Failed to generate sitemap:", error);
    process.exitCode = 1;
  }
}

generateSitemap();