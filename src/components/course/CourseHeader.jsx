import React, { useEffect, useState } from "react";
import { useParams } from "react-router-dom";
import { Star, BookOpenCheck, Users } from "lucide-react";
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

  if (loading) return <p className="text-steel py-6">Loading...</p>;
  if (!course) return <p className="text-steel py-6">Course not found</p>;

  return (
    <div className="py-10">
      <h1 className="font-display text-4xl md:text-5xl font-semibold text-spark leading-tight">
        {course.title}
      </h1>
      <p className="text-lg text-steel mt-4">{course.shortDescription}</p>

      <div className="flex flex-wrap items-center gap-6 mt-6 text-sm text-steel">
        {course.instructor?.rating ? (
          <div className="flex items-center gap-1">
            <span className="font-medium text-spark">{course.instructor.rating}</span>
            <Star className="w-4 h-4 text-ember-hot fill-ember-hot" />
            <span>({course.instructor.reviews} ratings)</span>
          </div>
        ) : null}
        {course.studentCount ? (
          <div className="flex items-center gap-1">
            <Users className="w-4 h-4" />
            <span>{course.studentCount} students</span>
          </div>
        ) : null}
        {course.instructor?.name ? (
          <span>Instructor: <span className="text-spark font-medium">{course.instructor.name}</span></span>
        ) : null}
      </div>

      {course.learn?.length > 0 && (
        <div className="bg-panel border border-line rounded-xl p-8 mt-8">
          <h2 className="text-2xl font-semibold mb-6 text-spark">What you'll learn</h2>
          <div className="grid md:grid-cols-2 gap-4">
            {course.learn.map((item, idx) => (
              <div key={idx} className="flex items-start gap-3">
                <BookOpenCheck className="w-5 h-5 text-ember-hot mt-0.5 shrink-0" />
                <p className="text-steel text-sm">{item}</p>
              </div>
            ))}
          </div>
        </div>
      )}
    </div>
  );
};

export default CourseHeader;
