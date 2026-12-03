#!/usr/bin/env node
// Writes public/sitemap.xml before every build, including one <url> per
// live AKTU notice. This is a plain client-rendered SPA (no SSR/prerender),
// so without this a crawler would only ever discover "/" and "/notification"
// by executing JS -- a static sitemap lets search engines find every
// individual notice page directly.
//
// Network/env failures here must never fail the production build: on any
// problem this falls back to the static routes only and logs a warning.
import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";

const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");

function loadDotEnv(file) {
  if (!fs.existsSync(file)) return;
  for (const rawLine of fs.readFileSync(file, "utf8").split(/\r?\n/)) {
    const line = rawLine.trim();
    if (!line || line.startsWith("#")) continue;
    const idx = line.indexOf("=");
    if (idx === -1) continue;
    const key = line.slice(0, idx).trim();
    let value = line.slice(idx + 1).trim();
    if ((value.startsWith('"') && value.endsWith('"')) || (value.startsWith("'") && value.endsWith("'"))) {
      value = value.slice(1, -1);
    }
    // A real hosting-platform env var always wins over the .env file.
    if (!(key in process.env)) process.env[key] = value;
  }
}

loadDotEnv(path.join(ROOT, ".env"));

const SITE_URL = (process.env.VITE_SITE_URL || "https://www.engineersataktu.in").replace(/\/+$/, "");
const API_BASE_URL = (process.env.VITE_EAA_API_BASE_URL || "").replace(/\/+$/, "");

const STATIC_ROUTES = [
  { path: "/", changefreq: "daily", priority: "1.0" },
  { path: "/notification", changefreq: "hourly", priority: "0.9" },
  { path: "/privacypolicy", changefreq: "yearly", priority: "0.2" },
];

async function fetchNoticeRoutes() {
  if (!API_BASE_URL) {
    console.warn("[sitemap] VITE_EAA_API_BASE_URL not set -- skipping per-notice URLs");
    return [];
  }
  try {
    const res = await fetch(`${API_BASE_URL}/api/v1/notices`);
    if (!res.ok) throw new Error(`HTTP ${res.status}`);
    const data = await res.json();
    return (data.items || []).map((notice) => ({
      path: `/notification/${notice.id}`,
      changefreq: "weekly",
      priority: "0.7",
      lastmod: notice.posted_on || undefined,
    }));
  } catch (err) {
    console.warn(`[sitemap] Could not fetch notices (${err.message}) -- writing static routes only`);
    return [];
  }
}

function buildXml(routes) {
  const urls = routes
    .map((route) => {
      const lastmod = route.lastmod ? `\n    <lastmod>${route.lastmod}</lastmod>` : "";
      return (
        `  <url>\n    <loc>${SITE_URL}${route.path}</loc>${lastmod}\n` +
        `    <changefreq>${route.changefreq}</changefreq>\n    <priority>${route.priority}</priority>\n  </url>`
      );
    })
    .join("\n");
  return `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${urls}\n</urlset>\n`;
}

const noticeRoutes = await fetchNoticeRoutes();
const xml = buildXml([...STATIC_ROUTES, ...noticeRoutes]);
fs.writeFileSync(path.join(ROOT, "public", "sitemap.xml"), xml, "utf8");
console.log(`[sitemap] wrote ${STATIC_ROUTES.length + noticeRoutes.length} URLs to public/sitemap.xml`);
