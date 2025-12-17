import React, { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import Header from "../components/Header";
import Footer from "../components/Footer";
import API from "../api";

const AllCourses = () => {
  const navigate = useNavigate();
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

  const handleViewCourse = (courseId) => {
    navigate(`/courses/${encodeURIComponent(courseId)}`);
  };

  if (loading) {
    return (
      <>
        <Header />
        <div className="min-h-screen flex items-center justify-center text-gray-600 text-2xl">
          Loading courses...
        </div>
        <Footer />
      </>
    );
  }

  if (error) {
    return (
      <>
        <Header />
        <div className="min-h-screen flex items-center justify-center text-red-600 text-2xl">
          {error}
        </div>
        <Footer />
      </>
    );
  }

  return (
    <>
      <Header />

      <div className="min-h-screen bg-white text-gray-800 py-16 px-6">
        <h1 className="text-4xl font-bold text-center mb-14 text-gray-900">
          Explore Our Courses
        </h1>

        <div className="grid sm:grid-cols-2 md:grid-cols-3 gap-10 max-w-7xl mx-auto">
          {courses.map((course) => (
            <div
              key={course._id}
              className="bg-gradient-to-br from-gray-50 to-gray-100 border-l-4 border-blue-500 rounded-xl shadow-lg hover:shadow-2xl transition-all duration-300 p-6 flex flex-col"
            >
              <img
                src={course.image}
                alt={course.title}
                className="rounded-lg w-full h-44 object-cover mb-4 shadow-sm"
              />

              <h2 className="text-xl font-semibold text-gray-900 mb-2">
                {course.title}
              </h2>

              <p className="text-gray-700 text-sm mb-6 line-clamp-3">
                {course.shortDescription}
              </p>

              <button
                onClick={() => handleViewCourse(course._id)}
                className="mt-auto w-full bg-blue-600 hover:bg-blue-700 text-white font-medium py-2 rounded-lg transition duration-300"
              >
                View Course →
              </button>
            </div>
          ))}
        </div>
      </div>

      <Footer />
    </>
  );
};

export default AllCourses;
