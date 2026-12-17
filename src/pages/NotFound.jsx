import React from "react";
import { Link } from "react-router-dom";
import Header from "../components/Header";
import Footer from "../components/Footer";
import Seo from "../components/Seo";

const NotFound = () => (
  <>
    <Seo title="Page not found" path="/404" noIndex />
    <Header />
    <div className="min-h-screen bg-ink text-spark flex items-center justify-center px-6 py-24 text-center">
      <div>
        <p className="font-mono text-ember-hot text-sm mb-4">404</p>
        <h1 className="font-display text-3xl md:text-4xl font-semibold mb-4">
          This page doesn't exist
        </h1>
        <p className="text-steel mb-8 max-w-md mx-auto">
          The link might be broken, or the page may have moved. Try one of these instead.
        </p>
        <div className="flex flex-wrap gap-4 justify-center">
          <Link
            to="/"
            className="px-6 py-3 rounded-lg bg-ember-core hover:bg-ember-core-dim text-spark font-medium transition-colors"
          >
            Go home
          </Link>
          <Link
            to="/courses"
            className="px-6 py-3 rounded-lg border border-line text-steel hover:text-spark hover:border-steel-dim transition-colors"
          >
            Browse courses
          </Link>
        </div>
      </div>
    </div>
    <Footer />
  </>
);

export default NotFound;
