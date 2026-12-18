// Runs as an npm "prebuild" hook (see package.json) — before every
// `npm run build`, so before every Netlify deploy. Regenerates
// public/sitemap.xml with the fixed static routes plus one <url> per
// active course, fetched live from the backend.
//
// Deliberately resilient to the backend being asleep (Render's free tier
// spins a service down after ~15 min idle and can take 30-60s to wake
// back up): a generous timeout + one retry ride out a cold start, and if
// the fetch still fails, this falls back to the static-only sitemap
// instead of failing the whole Netlify build. A missing dynamic sitemap
// for one deploy is a much smaller problem than a broken deploy.
import { writeFileSync } from "node:fs";
import { fileURLToPath } from "node:url";
import path from "node:path";

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const OUT_PATH = path.join(__dirname, "..", "public", "sitemap.xml");

const SITE_URL = (process.env.VITE_SITE_URL || "https://skillforge.sufianahmed.dev").replace(/\/+$/, "");
const API_URL = (process.env.VITE_API_URL || "http://localhost:5000/api").replace(/\/+$/, "");

const STATIC_ROUTES = [
  { path: "/", changefreq: "weekly", priority: "1.0" },
  { path: "/courses", changefreq: "daily", priority: "0.9" },
  { path: "/pricing", changefreq: "monthly", priority: "0.7" },
  { path: "/signup", changefreq: "monthly", priority: "0.5" },
  { path: "/login", changefreq: "monthly", priority: "0.3" },
  { path: "/about", changefreq: "monthly", priority: "0.5" },
  { path: "/privacy", changefreq: "yearly", priority: "0.2" },
  { path: "/terms", changefreq: "yearly", priority: "0.2" },
  { path: "/refund-policy", changefreq: "yearly", priority: "0.2" },
];

async function fetchCourses() {
  const controller = new AbortController();
  const timeout = setTimeout(() => controller.abort(), 60_000);
  try {
    const res = await fetch(`${API_URL}/courses`, { signal: controller.signal });
    if (!res.ok) throw new Error(`HTTP ${res.status}`);
    return await res.json();
  } finally {
    clearTimeout(timeout);
  }
}

async function getCoursesWithRetry() {
  for (let attempt = 1; attempt <= 2; attempt++) {
    try {
      return await fetchCourses();
    } catch (err) {
      console.warn(
        `[sitemap] fetching courses failed (attempt ${attempt}/2): ${err.message}`
      );
      if (attempt === 2) return null;
    }
  }
  return null;
}

function buildXml(courses) {
  const urls = [...STATIC_ROUTES];

  if (courses) {
    for (const course of courses) {
      if (course.status === "removed") continue; // belt and suspenders — API already excludes these
      urls.push({
        path: `/courses/${course._id}`,
        changefreq: "weekly",
        priority: "0.8",
        lastmod: course.updatedAt ? new Date(course.updatedAt).toISOString().slice(0, 10) : undefined,
      });
    }
  }

  const body = urls
    .map((u) => {
      const lastmod = u.lastmod ? `\n    <lastmod>${u.lastmod}</lastmod>` : "";
      return `  <url>
    <loc>${SITE_URL}${u.path}</loc>${lastmod}
    <changefreq>${u.changefreq}</changefreq>
    <priority>${u.priority}</priority>
  </url>`;
    })
    .join("\n");

  const generatedNote = courses
    ? `Static routes + ${courses.length} course page(s), generated at build time from ${API_URL}/courses.`
    : `Static routes only — fetching courses from ${API_URL}/courses failed during this build, so course pages are not listed this time. They'll reappear on the next successful build.`;

  return `<?xml version="1.0" encoding="UTF-8"?>
<!-- ${generatedNote} -->
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${body}
</urlset>
`;
}

const courses = await getCoursesWithRetry();
writeFileSync(OUT_PATH, buildXml(courses));
console.log(
  courses
    ? `[sitemap] wrote ${STATIC_ROUTES.length + courses.length} URLs to public/sitemap.xml`
    : `[sitemap] wrote ${STATIC_ROUTES.length} static URLs to public/sitemap.xml (course fetch failed — see warnings above)`
);
