import React, { useEffect, useMemo, useState } from "react";
import { Link, useSearchParams } from "react-router-dom";
import { Search } from "lucide-react";
import Header from "../components/Header";
import Footer from "../components/Footer";
import API from "../api";
import Seo from "../components/Seo";

const AllCourses = () => {
  const [searchParams, setSearchParams] = useSearchParams();
  const [courses, setCourses] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [query, setQuery] = useState(searchParams.get("search") || "");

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

  // Stay in sync if the header search is used to get here with a new term.
  useEffect(() => {
    setQuery(searchParams.get("search") || "");
  }, [searchParams]);

  const filtered = useMemo(() => {
    const term = query.trim().toLowerCase();
    if (!term) return courses;
    return courses.filter(
      (c) =>
        c.title?.toLowerCase().includes(term) ||
        c.shortDescription?.toLowerCase().includes(term)
    );
  }, [courses, query]);

  const handleSearch = (e) => {
    e.preventDefault();
    const term = query.trim();
    setSearchParams(term ? { search: term } : {});
  };

  return (
    <>
      <Seo
        title="All Courses"
        description="Browse every Skill Forge course — full stack, backend, and frontend tracks built around modules, hands-on labs, and graded quizzes."
        path="/courses"
      />
      <Header />

      <div className="min-h-screen bg-ink text-steel px-6 py-16">
        <div className="max-w-7xl mx-auto">
          <div className="flex flex-wrap items-end justify-between gap-6 mb-12">
            <div>
              <h1 className="font-display text-4xl font-semibold text-spark mb-2">
                All courses
              </h1>
              <p className="text-steel">
                {loading ? "Loading..." : `${filtered.length} course${filtered.length === 1 ? "" : "s"}`}
                {query && ` matching "${query}"`}
              </p>
            </div>

            <form onSubmit={handleSearch} className="relative w-full sm:w-72">
              <Search size={16} className="absolute left-3 top-1/2 -translate-y-1/2 text-steel-dim" />
              <input
                type="text"
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder="Search courses..."
                className="w-full pl-9 pr-3 py-2.5 bg-panel border border-line rounded-lg text-spark placeholder-steel-dim focus:outline-none focus:border-ember-core transition-colors"
              />
            </form>
          </div>

          {loading ? (
            <p className="text-steel">Loading courses...</p>
          ) : error ? (
            <p className="text-ember-hot">{error}</p>
          ) : filtered.length === 0 ? (
            <p className="text-steel">
              No courses match "{query}". <button onClick={() => setSearchParams({})} className="underline text-ember-hot">Clear search</button>
            </p>
          ) : (
            <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
              {filtered.map((course) => (
                <Link
                  key={course._id}
                  to={`/courses/${course._id}`}
                  className="group bg-panel border border-line rounded-xl overflow-hidden flex flex-col hover:border-ember-core/60 transition-colors"
                >
                  <div className="h-44 bg-panel-raised overflow-hidden">
                    {course.image && (
                      <img
                        src={course.image}
                        alt={course.title}
                        loading="lazy"
                        decoding="async"
                        className="w-full h-full object-cover"
                      />
                    )}
                  </div>

                  <div className="p-5 flex flex-col flex-1">
                    <h2 className="text-lg font-medium text-spark mb-2">{course.title}</h2>
                    <p className="text-sm text-steel mb-5 line-clamp-3 flex-1">
                      {course.shortDescription}
                    </p>
                    <span className="w-full inline-block text-center bg-ember-core group-hover:bg-ember-core-dim text-spark font-medium py-2.5 rounded-lg transition-colors">
                      View course
                    </span>
                  </div>
                </Link>
              ))}
            </div>
          )}
        </div>
      </div>

      <Footer />
    </>
  );
};

export default AllCourses;
