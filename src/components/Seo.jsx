import { useEffect } from "react";
import { SITE_URL, SITE_NAME, DEFAULT_TITLE, DEFAULT_DESCRIPTION, DEFAULT_OG_IMAGE } from "../config/site";

// Sets per-page <title>, meta description, canonical link, Open Graph /
// Twitter card tags, robots directive, and (optionally) a JSON-LD script —
// all via direct DOM updates on mount/update, since this app has no
// server-side rendering to inject them into the initial HTML response.
//
// Honest limitation: Google's crawler executes JavaScript and will pick
// these up, but scrapers that *don't* run JS (most social-media link
// previews, some SEO tools) only ever see index.html's static defaults.
// That's the ceiling for a client-only SPA without a prerendering/SSR
// step — this covers everything achievable short of that larger change.
//
// path: route path starting with "/", used to build the canonical URL.
// noIndex: true for pages that shouldn't be indexed (checkout flows,
// account-specific pages, a 404).
const Seo = ({
  title,
  description = DEFAULT_DESCRIPTION,
  path = "/",
  image = DEFAULT_OG_IMAGE,
  noIndex = false,
  jsonLd = null,
}) => {
  useEffect(() => {
    const fullTitle = title ? `${title} | ${SITE_NAME}` : DEFAULT_TITLE;
    document.title = fullTitle;

    const canonicalUrl = `${SITE_URL}${path}`;

    const setMeta = (attr, key, value) => {
      let el = document.head.querySelector(`meta[${attr}="${key}"]`);
      if (!el) {
        el = document.createElement("meta");
        el.setAttribute(attr, key);
        document.head.appendChild(el);
      }
      el.setAttribute("content", value);
      return el;
    };

    const managed = [];
    managed.push(setMeta("name", "description", description));
    managed.push(setMeta("name", "robots", noIndex ? "noindex, nofollow" : "index, follow"));
    managed.push(setMeta("property", "og:title", fullTitle));
    managed.push(setMeta("property", "og:description", description));
    managed.push(setMeta("property", "og:url", canonicalUrl));
    managed.push(setMeta("property", "og:type", "website"));
    managed.push(setMeta("property", "og:site_name", SITE_NAME));
    managed.push(setMeta("name", "twitter:card", image ? "summary_large_image" : "summary"));
    managed.push(setMeta("name", "twitter:title", fullTitle));
    managed.push(setMeta("name", "twitter:description", description));
    if (image) {
      managed.push(setMeta("property", "og:image", image));
      managed.push(setMeta("name", "twitter:image", image));
    }

    let canonicalLink = document.head.querySelector('link[rel="canonical"]');
    if (!canonicalLink) {
      canonicalLink = document.createElement("link");
      canonicalLink.setAttribute("rel", "canonical");
      document.head.appendChild(canonicalLink);
    }
    canonicalLink.setAttribute("href", canonicalUrl);

    let jsonLdScript = null;
    if (jsonLd) {
      jsonLdScript = document.createElement("script");
      jsonLdScript.type = "application/ld+json";
      jsonLdScript.textContent = JSON.stringify(jsonLd);
      jsonLdScript.dataset.seoJsonld = "true";
      document.head.appendChild(jsonLdScript);
    }

    return () => {
      if (jsonLdScript) jsonLdScript.remove();
      // Meta/canonical tags are intentionally left in place (not removed)
      // so the next page's Seo call just overwrites them in place rather
      // than flashing back to index.html's defaults between route changes.
    };
  }, [title, description, path, image, noIndex, jsonLd]);

  return null;
};

export default Seo;
