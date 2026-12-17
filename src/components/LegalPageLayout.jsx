import React from "react";
import Header from "./Header";
import Footer from "./Footer";
import Seo from "./Seo";

// Shared shell for the legal pages (Privacy, Terms, Refund Policy) — plain
// semantic markup (h2/p/ul/a) inside, styled generically here via
// Tailwind's arbitrary-variant selectors so each page's own JSX stays
// readable prose rather than a wall of repeated utility classes.
const LegalPageLayout = ({ title, description, path, lastUpdated, children }) => (
  <>
    <Seo title={title} description={description} path={path} />
    <Header />
    <section className="bg-ink px-6 py-16">
      <div className="max-w-3xl mx-auto">
        <h1 className="font-display text-4xl font-semibold text-spark mb-2">{title}</h1>
        <p className="text-steel-dim text-sm font-mono mb-12">Last updated: {lastUpdated}</p>
        <div
          className="text-steel leading-relaxed
            [&_h2]:text-spark [&_h2]:font-display [&_h2]:text-xl [&_h2]:font-semibold [&_h2]:mb-3 [&_h2]:mt-10 [&_h2:first-child]:mt-0
            [&_p]:mb-4
            [&_ul]:list-disc [&_ul]:pl-6 [&_ul]:space-y-1.5 [&_ul]:mb-4
            [&_a]:text-ember-hot [&_a:hover]:text-spark"
        >
          {children}
        </div>
      </div>
    </section>
    <Footer />
  </>
);

export default LegalPageLayout;
