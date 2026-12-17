import React from "react";
import { Link } from "react-router-dom";
import Header from "../components/Header";
import Footer from "../components/Footer";
import Seo from "../components/Seo";
import TeamSection from "../components/TeamSection";

const pillars = [
  {
    title: "Structured, not scattered",
    detail:
      "Every course is modules, labs, and quizzes in a fixed order — not a pile of videos you have to figure out how to sequence yourself.",
  },
  {
    title: "Built, not just watched",
    detail:
      "Each module ends with a hands-on lab and a graded quiz, so finishing a course means you actually did the work, not just pressed play.",
  },
  {
    title: "Open to who teaches",
    detail:
      "Courses come from independent teachers who build and manage their own tracks, not only from one in-house team — so the catalog can grow past what any single author could write alone.",
  },
];

const About = () => {
  return (
    <>
      <Seo
        title="About"
        description="Why Skill Forge exists, how its courses are structured, and who's behind it."
        path="/about"
      />
      <Header />

      <section className="bg-ink px-6 pt-16 pb-20">
        <div className="max-w-3xl mx-auto text-center">
          <h1 className="font-display text-4xl md:text-5xl font-semibold text-spark mb-6 leading-tight">
            Learning that ends with
            <br />
            something you built.
          </h1>
          <p className="text-steel text-lg leading-relaxed">
            Skill Forge started from a simple frustration: most course platforms measure
            progress in minutes watched. We measure it in labs shipped and quizzes passed —
            modules you actually finish, not just scroll past.
          </p>
        </div>
      </section>

      <section className="px-6 py-20 border-t border-line bg-panel/30">
        <div className="max-w-6xl mx-auto grid grid-cols-1 md:grid-cols-3 gap-8">
          {pillars.map((pillar) => (
            <div key={pillar.title} className="bg-panel border border-line rounded-2xl p-6">
              <h2 className="text-spark font-medium text-lg mb-3">{pillar.title}</h2>
              <p className="text-steel text-sm leading-relaxed">{pillar.detail}</p>
            </div>
          ))}
        </div>
      </section>

      <TeamSection />

      <section className="px-6 py-20 border-t border-line">
        <div className="max-w-3xl mx-auto bg-gradient-to-br from-panel to-panel-raised border border-line rounded-2xl px-10 py-14 text-center">
          <h2 className="font-display text-2xl md:text-3xl font-semibold text-spark mb-4">
            Want to teach on Skill Forge?
          </h2>
          <p className="text-steel mb-8 max-w-xl mx-auto">
            Register as a teacher, build your course, and keep your share of every sale.
          </p>
          <Link
            to="/signup"
            className="inline-block px-8 py-3.5 rounded-lg bg-ember-core hover:bg-ember-core-dim text-spark font-medium transition-colors"
          >
            Create your account
          </Link>
        </div>
      </section>

      <Footer />
    </>
  );
};

export default About;
