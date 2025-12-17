import React, { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import Header from "../components/Header";
import Footer from "../components/Footer";
import ImageCarousel from "../components/home/ImageCarousel";
import axios from "axios";
import API from "../api"; // your axios instance

const Home = () => {
  const [courses, setCourses] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    const fetchCourses = async () => {
      try {
        const res = await API.get("/courses");
        setCourses(res.data);
      } catch (err) {
        console.error(err);
        setError("Failed to load courses");
      } finally {
        setLoading(false);
      }
    };
    fetchCourses();
  }, []);

  return (
    <>
      <Header />

      {/* Hero Section */}
      <section
  className="relative text-white px-6 py-24 h-[100vh] flex items-center justify-center"
  style={{
    backgroundImage: 'url("/new-img/hero.jpg")',
    backgroundSize: 'cover',
    backgroundPosition: 'center'
  }}
>
  {/* Dark Overlay */}
  <div className="absolute inset-0 bg-black/60 backdrop-blur-[2px]"></div>

  {/* CONTENT (Centered) */}
  <div className="relative z-10 max-w-4xl text-center">
    <h1 className="text-5xl md:text-6xl font-extrabold leading-tight mb-6">
      Master Software Development & AI — From Zero to Pro
    </h1>

    <p className="text-lg md:text-xl text-gray-200 mb-10 max-w-2xl mx-auto">
      Access professionally built courses on Web Development, AI, Machine Learning, Data Science, DevOps, Blockchain and more. Learn from beginner to expert level.
    </p>

    <div className="flex justify-center flex-wrap gap-4">
      <Link
        to="/signup"
        className="bg-blue-600 hover:bg-blue-700 text-white font-semibold px-8 py-3 rounded-lg shadow-lg transition duration-300"
      >
        Get Started
      </Link>

      <Link
        to="/login"
        className="bg-white/10 backdrop-blur border border-white/20 text-white hover:bg-white/20 px-8 py-3 rounded-lg font-semibold transition duration-300"
      >
        Login
      </Link>
    </div>
  </div>
</section>


      {/* Featured Courses Section */}
      <section className="py-16 px-6 bg-gray-50 text-gray-900">
        <div className="max-w-7xl mx-auto">
          <p className="text-lg text-blue-600 mb-2">Featured Tracks</p>
          <h2 className="text-4xl mb-6 font-bold">Top Software Courses</h2>
          <p className="text-base text-gray-700 mb-10">
            Explore our most popular courses and accelerate your journey into software engineering and AI.
          </p>

          {loading ? (
            <p className="text-blue-600">Loading courses...</p>
          ) : error ? (
            <p className="text-red-500">{error}</p>
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
              {courses.slice(0, 3).map((course, idx) => (
                <div
                  key={idx}
                  className="bg-white border border-gray-200 rounded-2xl overflow-hidden shadow-lg hover:shadow-xl transition-transform duration-300 hover:scale-105"
                >
                  <img
                    src={course.image}
                    alt={course.title}
                    className="w-full h-48 object-cover border-b border-gray-200"
                  />
                  <div className="p-6">
                    <h3 className="text-xl font-semibold text-gray-900 mb-2 tracking-tight">
                      {course.title}
                    </h3>
                    <p className="text-sm text-gray-600 mb-4">
                      Instructor: {course?.instructor?.name || course?.instructor}
                    </p>
                    <Link
                      to={`/courses/${encodeURIComponent(course.title)}`}
                      className="inline-block px-6 py-2 font-medium rounded-lg text-white bg-blue-600 hover:bg-blue-700 transition duration-300 text-center"
                    >
                      View Course →
                    </Link>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>
      </section>

      {/* Image Carousel / Why Choose Us */}
      <section className="py-20 px-6 bg-white text-gray-900">
        <div className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-2 items-center gap-12">
          <div>
            <h2 className="text-3xl font-extrabold mb-4 leading-tight">
              Why Choose SkillForge
            </h2>
            <p className="text-gray-700 text-lg mb-6">
              Learn at your own pace, get real-world projects, and build a portfolio that employers love.
            </p>
            <Link
              to="/courses"
              className="inline-block mt-2 px-6 py-2 font-medium rounded-lg text-white bg-blue-600 hover:bg-blue-700 transition duration-300"
            >
              Explore All Courses →
            </Link>
          </div>

          <div className="w-full h-64 md:h-80 rounded-xl overflow-hidden shadow-lg">
            <ImageCarousel />
          </div>
        </div>
      </section>


      {/* ---------------- WHY CHOOSE US ---------------- */}
      <section className="py-20 bg-gradient-to-b from-gray-50 to-white">
        <div className="max-w-7xl mx-auto px-6">
          <h2 className="text-4xl font-extrabold text-center text-gray-900 mb-14">
            Why Choose <span className="text-blue-600">SkillForge?</span>
          </h2>

          <div className="grid md:grid-cols-3 gap-10">

            {[
              {
                title: "Expert Instructors",
                desc: "Learn directly from industry veterans and certified professionals.",
                icon: "🎓",
              },
              {
                title: "Flexible Learning",
                desc: "Study anytime, anywhere — with easy access on all devices.",
                icon: "⏳",
              },
              {
                title: "Certified Courses",
                desc: "Receive globally recognized certifications to boost your career.",
                icon: "📜",
              },
            ].map((item, idx) => (
              <div
                key={idx}
                className="bg-white p-10 rounded-2xl shadow-lg hover:shadow-2xl transition-all cursor-pointer border border-gray-100 hover:scale-[1.03]"
              >
                <div className="text-5xl mb-4">{item.icon}</div>
                <h4 className="text-xl font-bold mb-2 text-gray-900">{item.title}</h4>
                <p className="text-gray-600">{item.desc}</p>
              </div>
            ))}

          </div>
        </div>
      </section>

      {/* ---------------- STATS ---------------- */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-6">
          <div className="grid grid-cols-2 md:grid-cols-4 text-center gap-10">

            {[
              { value: "10k+", label: "Students" },
              { value: "500+", label: "Courses" },
              { value: "120+", label: "Instructors" },
              { value: "98%", label: "Satisfaction Rate" },
            ].map((stat, idx) => (
              <div key={idx} className="group">
                <h3 className="text-5xl font-extrabold text-gray-900 group-hover:text-blue-600 transition">
                  {stat.value}
                </h3>
                <p className="text-gray-600 mt-1">{stat.label}</p>
              </div>
            ))}

          </div>
        </div>
      </section>





      {/* Call-to-Action / Subscribe */}
      <section className="bg-blue-600 text-white py-20 px-6">
        <div className="max-w-7xl mx-auto text-center">
          <h2 className="text-3xl font-extrabold mb-4 leading-tight">
            Ready to build your future in tech?
          </h2>
          <p className="text-lg mb-8">
            Join SkillForge today — get access to all courses, real-world projects, and community support.
          </p>
          <Link
            to="/signup"
            className="inline-block px-8 py-3 bg-white text-blue-600 font-medium rounded-lg hover:bg-gray-100 transition duration-300"
          >
            Get Started Now
          </Link>
        </div>
      </section>

      <Footer />
    </>
  );
};

export default Home;
