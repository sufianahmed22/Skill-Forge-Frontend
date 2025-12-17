import React, { useEffect, useState } from "react";
import { useParams, Link } from "react-router-dom";
import { Star, BookOpenCheck, Users, Globe, CalendarDays, User } from "lucide-react";
import API from "../../api";

const CourseHeader = () => {
  const { category } = useParams();
  const decodedCategory = decodeURIComponent(category).trim();

  const [course, setCourse] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchCourse = async () => {
      try {
        const res = await API.get(`/courses/${decodedCategory}`);
        setCourse(res.data);
      } catch (err) {
        console.error(err);
      } finally {
        setLoading(false);
      }
    };
    fetchCourse();
  }, [decodedCategory]);

  if (loading) return <p className="text-gray-700 py-6">Loading...</p>;
  if (!course) return <p className="text-gray-700 py-6">Course not found</p>;

  return (
    <div className="py-10">
      {/* Breadcrumb */}
      <p className="text-sm text-gray-500 font-semibold">{decodedCategory}</p>

      {/* Title */}
      <h1 className="text-4xl md:text-5xl font-extrabold mt-2 text-gray-900">{course.title}</h1>
      <p className="text-lg md:text-xl text-gray-700 mt-4">{course.shortDescription}</p>

      {/* Stats */}
      <div className="flex flex-wrap items-center gap-6 mt-6 text-sm text-gray-600">
        <div className="flex items-center gap-1">
          <span className="font-bold text-yellow-500">{course.instructor.rating}</span>
          <Star className="w-4 h-4 text-yellow-500" />
          <Link to="#" className="underline hover:text-gray-800 ml-1">
            ({course.instructor.reviews} ratings)
          </Link>
        </div>
        <div className="flex items-center gap-1">
          <Users className="w-4 h-4" />
          <span className="font-medium">{course.studentCount} students</span>
        </div>
      </div>

      {/* Instructor */}
      <div className="flex flex-wrap gap-4 text-sm text-gray-600 mt-6">
        <p className="flex items-center gap-1">
          <User className="w-4 h-4" />
          Instructor:{" "}
          <Link to="#" className="underline text-gray-900 font-medium hover:text-gray-700">
            {course.instructor.name}
          </Link>
        </p>
      </div>

      {/* Details */}
      <div className="flex flex-wrap gap-4 text-sm text-gray-500 mt-4">
        <p className="flex items-center gap-1">
          <CalendarDays className="w-4 h-4" /> Last updated 01/2025
        </p>
        <p className="flex items-center gap-1">
          <Globe className="w-4 h-4" /> English · English [Auto], Portuguese [Auto], +1 more
        </p>
      </div>

      {/* What you'll learn */}
      {course.learn?.length > 0 && (
        <div className="bg-white border border-gray-200 rounded-xl shadow-md p-8 mt-6">
          <h2 className="text-2xl md:text-3xl font-semibold mb-6 text-gray-900">What you'll learn</h2>
          <div className="grid md:grid-cols-2 gap-4">
            {course.learn.map((item, idx) => (
              <div key={idx} className="flex items-start gap-3">
                <BookOpenCheck className="w-5 h-5 text-blue-500 mt-1" />
                <p className="text-gray-700 text-sm">{item}</p>
              </div>
            ))}
          </div>
        </div>
      )}
    </div>
  );
};

export default CourseHeader;
