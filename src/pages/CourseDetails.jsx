import React, { useState, useEffect } from "react";
import { useParams } from "react-router-dom";
import Header from "../components/Header";
import Footer from "../components/Footer";
import CourseSidebar from "../components/course/CourseSidebar";
import CourseHeader from "../components/course/CourseHeader";
import { FaVideo, FaFileAlt, FaChevronDown, FaChevronUp } from "react-icons/fa";
import API from "../api";

const CourseDetails = () => {
  const { category } = useParams();
  const decodedCategory = decodeURIComponent(category);

  const [categoryData, setCategoryData] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [openIndex, setOpenIndex] = useState(null);
  const [activeTab, setActiveTab] = useState("personal");

  const getImageUrl = (imagePath) => {
    if (!imagePath) return '';
    return API.defaults.baseURL.replace(/\/api$/, '') + imagePath;
  };

  useEffect(() => {
    const fetchCourse = async () => {
      try {
        const res = await API.get(`/courses/${decodedCategory}`);
        setCategoryData(res.data);
      } catch (err) {
        console.error(err);
        setError(err?.response?.data?.message || err?.message || "Course not found");
      } finally {
        setLoading(false);
      }
    };
    fetchCourse();
  }, [decodedCategory]);

  const toggleAccordion = (index) => setOpenIndex(openIndex === index ? null : index);

  if (loading) return (
    <>
      <Header />
      <div className="text-center text-gray-900 py-20 bg-gray-50 min-h-screen">
        <p className="text-2xl font-semibold">Loading course...</p>
      </div>
      <Footer />
    </>
  );

  if (error || !categoryData) return (
    <>
      <Header />
      <div className="text-center text-red-600 py-20 bg-gray-50 min-h-screen">
        <p className="text-2xl font-semibold">{error || "Course not found"}</p>
      </div>
      <Footer />
    </>
  );

  const subCourses = categoryData.modules || [];

  return (
    <>
      <Header />
      <section className="bg-gray-50 text-gray-900 px-6 py-8 min-h-screen">
        <div className="max-w-7xl mx-auto">
          <div className="grid lg:grid-cols-12 gap-8">
            {/* Main Content */}
            <div className="lg:col-span-8">
              <CourseHeader />

              {/* Course Content */}
              <div className="bg-white border border-gray-200 rounded-xl shadow-md mb-8">
                <div className="p-6 border-b border-gray-200">
                  <h2 className="text-2xl font-bold mb-2">Course Content</h2>
                  <p className="text-gray-500">
                    {subCourses.length} modules •{" "}
                    {subCourses.reduce(
                      (acc, mod) =>
                        acc +
                        (mod.videos?.length || 0) +
                        (mod.pdfs?.length || 0) +
                        (mod.quiz ? 1 : 0),
                      0
                    )}{" "}
                    lectures/quizzes
                  </p>
                </div>
                <div className="divide-y divide-gray-200">
                  {subCourses.map((mod, idx) => (
                    <div key={idx}>
                      <button
                        onClick={() => toggleAccordion(idx)}
                        className="w-full flex justify-between items-center px-6 py-4 text-left hover:bg-gray-100 transition-all duration-200 rounded-lg"
                      >
                        <div>
                          <h3 className="font-semibold text-gray-900 text-base">{mod.title}</h3>
                          <p className="text-sm text-gray-500">
                            {mod.videos?.length || 0} videos • {mod.pdfs?.length || 0} PDFs{" "}
                            {mod.quiz ? "• 1 Quiz" : ""}
                          </p>
                        </div>
                        {openIndex === idx ? (
                          <FaChevronUp className="text-gray-500" size={18} />
                        ) : (
                          <FaChevronDown className="text-gray-500" size={18} />
                        )}
                      </button>

                      {openIndex === idx && (
                        <div className="px-6 pb-6 mt-1 bg-gray-50 text-sm text-gray-700 rounded-b-lg">
                          {(mod.videos?.length > 0 || mod.pdfs?.length > 0 || mod.quiz) ? (
                            <ul className="space-y-2 mt-3">
                              {mod.videos?.map((video, i) => (
                                <li key={`vid-${i}`} className="p-2 flex items-center gap-2 border border-gray-100 rounded hover:bg-gray-100">
                                  <FaVideo className="text-blue-500" /> {video.label || `Video ${i + 1}`}
                                </li>
                              ))}
                              {mod.pdfs?.map((pdf, i) => (
                                <li key={`pdf-${i}`} className="p-2 flex items-center gap-2 border border-gray-100 rounded hover:bg-gray-100">
                                  <FaFileAlt className="text-green-500" /> {pdf.label || `PDF ${i + 1}`}
                                </li>
                              ))}
                              {mod.quiz && (
                                <li className="p-2 flex items-center gap-2 font-semibold text-purple-600">
                                  Quiz: {mod.quiz.title}
                                </li>
                              )}
                            </ul>
                          ) : (
                            <p className="text-gray-400 italic mt-2">No content available.</p>
                          )}
                        </div>
                      )}
                    </div>
                  ))}
                </div>
              </div>

              {/* Long Description */}
              <div className="mb-8">
                <h2 className="text-3xl font-bold mb-4">Description</h2>
                <p className="text-gray-700 whitespace-pre-line leading-relaxed">{categoryData.longDescription}</p>
              </div>

              {/* Requirements */}
              <div className="mb-8">
                <h2 className="text-xl font-semibold mb-2 text-gray-900">Requirements</h2>
                <ul className="list-disc pl-6 text-gray-700 space-y-1">
                  {categoryData.requirements?.map((item, index) => (
                    <li key={index}>{item}</li>
                  ))}
                </ul>
              </div>

              {/* Instructor */}
              <div className="flex flex-col md:flex-row gap-6 items-start my-8 bg-white border border-gray-200 p-6 rounded-xl shadow-md">
                <img
                  src={getImageUrl(categoryData.instructor?.image)}
                  alt={categoryData.instructor?.name}
                  className="w-32 h-32 rounded-full object-cover bg-gray-100"
                  onError={(e) => e.target.src = '/placeholder-instructor.jpg'}
                />
                <div className="flex-1">
                  <h3 className="text-2xl font-semibold text-gray-900">{categoryData.instructor?.name}</h3>
                  <div className="text-sm text-gray-500 mt-1 mb-3">
                    {categoryData.instructor?.coursesCount} Courses •{" "}
                    {categoryData.instructor?.students} Students •{" "}
                    {categoryData.instructor?.reviews} Reviews • ⭐{" "}
                    {categoryData.instructor?.rating}
                  </div>
                  {categoryData.instructor?.bio?.map((paragraph, index) => (
                    <p key={index} className="mb-2 text-gray-700">{paragraph}</p>
                  ))}
                </div>
              </div>
            </div>

            {/* Sidebar */}
            <CourseSidebar
              decodedCategory={decodedCategory}
              courseId={categoryData._id}
              activeTab={activeTab}
              setActiveTab={setActiveTab}
            />
          </div>
        </div>
      </section>
      <Footer />
    </>
  );
};

export default CourseDetails;
