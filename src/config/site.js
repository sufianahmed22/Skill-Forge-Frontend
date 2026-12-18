// Central site metadata used across SEO tags (title templates, canonical
// URLs, Open Graph/Twitter cards, JSON-LD). Update SITE_URL here once a
// production domain is chosen — every page's canonical/OG URL and the
// sitemap derive from it.
//
// VITE_SITE_URL can also be set in .env.local / your hosting provider's
// env vars to override this without touching code.
export const SITE_URL = (
  import.meta.env.VITE_SITE_URL || "https://skillforge.sufianahmed.dev"
).replace(/\/+$/, "");

export const SITE_NAME = "Skill Forge";

export const DEFAULT_TITLE = "Skill Forge — Learn to build, not just watch";

export const DEFAULT_DESCRIPTION =
  "Skill Forge teaches full stack, backend, and frontend development through structured modules, hands-on labs, and graded quizzes — every lesson ends with something real for your portfolio.";

// Used for Open Graph / Twitter card previews when a page has no image of
// its own (e.g. a course with no cover image). Left unset until a real
// social-preview image exists — Seo omits the og:image/twitter:image tags
// entirely rather than point at a file that 404s, which is worse than no
// image at all.
export const DEFAULT_OG_IMAGE = null;
