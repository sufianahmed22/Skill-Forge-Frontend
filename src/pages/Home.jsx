import React, { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { FaChevronDown } from "react-icons/fa";
import Header from "../components/Header";
import Footer from "../components/Footer";
import TeamSection from "../components/TeamSection";
import API from "../api";
import Seo from "../components/Seo";

const steps = [
  { title: "Pick a course", detail: "Full stack, backend, or frontend tracks — built around real tools, not slides." },
  { title: "Work through modules", detail: "Each module pairs a short lesson with a hands-on lab you actually build." },
  { title: "Prove it in a lab", detail: "Ship the deliverable, then check your understanding with a graded quiz." },
  { title: "Earn your certificate", detail: "Finish the track and the final project to unlock a certificate of completion." },
];

const faqs = [
  {
    q: "Do I need to subscribe to buy a single course?",
    a: "No — each course can be bought on its own. The all-access subscription is only worth it once you're working through more than one or two tracks.",
  },
  {
    q: "Is the certificate tied to a specific course?",
    a: "Yes — a certificate is issued per course, once you've completed every module and its final project. It isn't a generic platform badge.",
  },
  {
    q: "Who teaches the courses?",
    a: "Courses come from independent teachers who build and manage their own tracks on Skill Forge, alongside tracks from the Skill Forge team itself.",
  },
  {
    q: "Can I get a refund?",
    a: "Reach out through the contact details in the team section below and we'll sort it out on a case-by-case basis.",
  },
];

const Home = () => {
  const [courses, setCourses] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [openFaq, setOpenFaq] = useState(null);

  useEffect(() => {
    const fetchCourses = async () => {
      try {
        const res = await API.get("/courses");
        setCourses(res.data);
      } catch (err) {
        console.error(err);
        setError("Couldn't load courses right now — try refreshing.");
      } finally {
        setLoading(false);
      }
    };
    fetchCourses();
  }, []);

  const moduleCount = courses.reduce((sum, c) => sum + (c.modules?.length || 0), 0);
  const labCount = courses.reduce(
    (sum, c) => sum + (c.modules?.reduce((s, m) => s + (m.labs?.length || 0), 0) || 0),
    0
  );
  const certCount = courses.filter((c) => c.certificate).length;

  const heroModules =
    courses[0]?.modules?.slice(0, 4).map((m) => m.title).filter(Boolean) || [
      "Foundations",
      "Core concepts",
      "Hands-on lab",
      "Graded quiz",
    ];

  return (
    <>
      <Seo
        title="Skill Forge — Full Stack, Backend & Frontend Courses"
        description="Structured modules, hands-on labs, and graded quizzes for full stack, backend, and frontend development — build a real portfolio project in every course."
        path="/"
      />
      <Header />

      {/* Hero */}
      <section className="bg-ink px-6 pt-16 pb-24">
        <div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-[1.1fr_0.9fr] gap-16 items-center">
          <div>
            <h1 className="font-display text-5xl md:text-6xl font-semibold text-spark leading-[1.05] mb-6">
              Learn to build.
              <br />
              Not just watch.
            </h1>
            <p className="text-lg text-steel max-w-xl mb-10 leading-relaxed">
              Skill Forge courses are structured as modules, labs, and quizzes —
              every lesson ends with something you built yourself, graded, and
              ready for your portfolio.
            </p>
            <div className="flex flex-wrap gap-4">
              <Link
                to="/courses"
                className="px-7 py-3.5 rounded-lg bg-ember-core hover:bg-ember-core-dim text-spark font-medium transition-colors"
              >
                Browse courses
              </Link>
              <Link
                to="/pricing"
                className="px-7 py-3.5 rounded-lg border border-line text-steel hover:text-spark hover:border-steel-dim transition-colors"
              >
                View pricing
              </Link>
            </div>
          </div>

          {/* Module stack visual — built from the first real course's modules */}
          <div className="relative h-80 hidden sm:block" aria-hidden="true">
            <div className="absolute inset-0 bg-ember-core/20 blur-3xl rounded-full" />
            {heroModules.map((title, i) => (
              <div
                key={i}
                className="absolute left-0 right-0 bg-panel border border-line rounded-xl px-5 py-4 shadow-xl"
                style={{
                  top: `${i * 56}px`,
                  transform: `translateX(${i * 18}px) rotate(${i % 2 === 0 ? -1.5 : 1.5}deg)`,
                  zIndex: 10 - i,
                }}
              >
                <span className="font-mono text-xs text-ember-hot">Module 0{i + 1}</span>
                <p className="text-spark font-medium mt-1 truncate">{title}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Stats — computed from real course data, not placeholder marketing numbers */}
      <section className="border-y border-line bg-panel/40">
        <div className="max-w-7xl mx-auto px-6 py-10 grid grid-cols-2 md:grid-cols-4 gap-8">
          {[
            { value: courses.length, label: "Courses" },
            { value: moduleCount, label: "Modules" },
            { value: labCount, label: "Hands-on labs" },
            { value: certCount, label: "Certificate tracks" },
          ].map((stat) => (
            <div key={stat.label}>
              <p className="font-mono text-3xl md:text-4xl text-spark">{stat.value}</p>
              <p className="text-sm text-steel-dim mt-1">{stat.label}</p>
            </div>
          ))}
        </div>
      </section>

      {/* Featured courses */}
      <section className="px-6 py-20">
        <div className="max-w-7xl mx-auto">
          <div className="flex items-end justify-between mb-10 gap-4 flex-wrap">
            <div>
              <h2 className="font-display text-3xl font-semibold text-spark mb-2">Featured courses</h2>
              <p className="text-steel">A few of the tracks students start with most.</p>
            </div>
            <Link to="/courses" className="text-ember-hot hover:text-spark transition-colors font-medium">
              View all courses
            </Link>
          </div>

          {loading ? (
            <p className="text-steel">Loading courses...</p>
          ) : error ? (
            <p className="text-ember-hot">{error}</p>
          ) : courses.length === 0 ? (
            <p className="text-steel">No courses published yet — check back soon.</p>
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {courses.slice(0, 3).map((course) => (
                <Link
                  key={course._id}
                  to={`/courses/${course._id}`}
                  className="group bg-panel border border-line rounded-xl overflow-hidden hover:border-ember-core/60 transition-colors"
                >
                  <div className="h-40 bg-panel-raised overflow-hidden">
                    {course.image && (
                      <img
                        src={course.image}
                        alt={course.title}
                        loading="lazy"
                        decoding="async"
                        className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                      />
                    )}
                  </div>
                  <div className="p-5">
                    <h3 className="text-spark font-medium mb-1">{course.title}</h3>
                    <p className="text-sm text-steel-dim">
                      {course.instructor?.name || "Skill Forge"} · {course.modules?.length || 0} modules
                    </p>
                  </div>
                </Link>
              ))}
            </div>
          )}
        </div>
      </section>

      {/* How it works — genuinely sequential, so numbering earns its place */}
      <section className="px-6 py-20 border-t border-line bg-panel/30">
        <div className="max-w-7xl mx-auto">
          <h2 className="font-display text-3xl font-semibold text-spark mb-12">How a course works</h2>
          <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
            {steps.map((step, i) => (
              <div key={step.title} className="relative pl-0">
                <p className="font-mono text-ember-hot text-sm mb-3">0{i + 1}</p>
                <h3 className="text-spark font-medium mb-2">{step.title}</h3>
                <p className="text-sm text-steel leading-relaxed">{step.detail}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <TeamSection />

      {/* FAQ */}
      <section className="px-6 py-20 border-t border-line bg-panel/30">
        <div className="max-w-3xl mx-auto">
          <h2 className="font-display text-3xl font-semibold text-spark mb-10">Frequently asked questions</h2>
          <div className="space-y-3">
            {faqs.map((item, i) => {
              const isOpen = openFaq === i;
              return (
                <div key={item.q} className="bg-panel border border-line rounded-xl overflow-hidden">
                  <button
                    onClick={() => setOpenFaq(isOpen ? null : i)}
                    className="w-full flex items-center justify-between gap-4 px-5 py-4 text-left"
                    aria-expanded={isOpen}
                  >
                    <span className="text-spark font-medium">{item.q}</span>
                    <FaChevronDown
                      size={14}
                      className={`text-steel-dim shrink-0 transition-transform duration-200 ${isOpen ? "rotate-180" : ""}`}
                    />
                  </button>
                  {isOpen && (
                    <p className="px-5 pb-4 text-sm text-steel leading-relaxed">{item.a}</p>
                  )}
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="px-6 py-20">
        <div className="max-w-7xl mx-auto bg-gradient-to-br from-panel to-panel-raised border border-line rounded-2xl px-10 py-14 text-center">
          <h2 className="font-display text-3xl md:text-4xl font-semibold text-spark mb-4">
            Start building your first module today
          </h2>
          <p className="text-steel mb-8 max-w-xl mx-auto">
            Create a free account, pick a track, and ship your first lab this week.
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

export default Home;
