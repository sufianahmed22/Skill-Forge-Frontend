import React, { useState, useEffect } from "react";
import { useParams } from "react-router-dom";
import Header from "../components/Header";
import Footer from "../components/Footer";
import CourseSidebar from "../components/course/CourseSidebar";
import CourseHeader from "../components/course/CourseHeader";
import { FaVideo, FaFileAlt, FaChevronDown, FaChevronUp } from "react-icons/fa";
import API from "../api";
import Seo from "../components/Seo";
import { SITE_URL } from "../config/site";

const CourseDetails = () => {
  const { category } = useParams();
  const decodedCategory = decodeURIComponent(category);

  const [categoryData, setCategoryData] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [openIndex, setOpenIndex] = useState(null);

  const getImageUrl = (imagePath) => {
    if (!imagePath) return '';
    if (/^https?:\/\//i.test(imagePath)) return imagePath;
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
      <Seo title="Loading course..." path={`/courses/${category}`} noIndex />
      <Header />
      <div className="text-center text-steel py-20 bg-ink min-h-screen">
        <p className="text-xl">Loading course...</p>
      </div>
      <Footer />
    </>
  );

  if (error || !categoryData) return (
    <>
      <Seo title="Course not found" path={`/courses/${category}`} noIndex />
      <Header />
      <div className="text-center text-ember-hot py-20 bg-ink min-h-screen">
        <p className="text-xl">{error || "Course not found"}</p>
      </div>
      <Footer />
    </>
  );

  const subCourses = categoryData.modules || [];
  const totalItems = subCourses.reduce(
    (acc, mod) => acc + (mod.videos?.length || 0) + (mod.pdfs?.length || 0) + (mod.quiz ? 1 : 0),
    0
  );

  const courseJsonLd = {
    "@context": "https://schema.org",
    "@type": "Course",
    name: categoryData.title,
    description: categoryData.shortDescription || categoryData.longDescription,
    provider: {
      "@type": "Organization",
      name: "Skill Forge",
      sameAs: SITE_URL,
    },
    ...(categoryData.instructor?.name && {
      hasCourseInstance: {
        "@type": "CourseInstance",
        courseMode: "online",
        instructor: {
          "@type": "Person",
          name: categoryData.instructor.name,
        },
      },
    }),
    ...(typeof categoryData.finalPrice === "number" && {
      offers: {
        "@type": "Offer",
        price: categoryData.finalPrice,
        priceCurrency: "USD",
        url: `${SITE_URL}/courses/${categoryData._id}`,
      },
    }),
  };

  return (
    <>
      <Seo
        title={categoryData.title}
        description={
          categoryData.shortDescription ||
          (categoryData.longDescription || "").slice(0, 160) ||
          undefined
        }
        path={`/courses/${categoryData._id}`}
        image={categoryData.image || undefined}
        jsonLd={courseJsonLd}
      />
      <Header />
      <section className="bg-ink text-steel px-6 py-8 min-h-screen">
        <div className="max-w-7xl mx-auto">
          <div className="grid lg:grid-cols-12 gap-8">
            {/* Main Content */}
            <div className="lg:col-span-8">
              <CourseHeader />

              {/* Course Content */}
              <div className="bg-panel border border-line rounded-xl mb-8">
                <div className="p-6 border-b border-line">
                  <h2 className="text-2xl font-semibold text-spark mb-1">Course content</h2>
                  <p className="text-steel-dim text-sm">
                    {subCourses.length} modules · {totalItems} lectures & quizzes
                  </p>
                </div>
                <div className="divide-y divide-line">
                  {subCourses.map((mod, idx) => (
                    <div key={idx}>
                      <button
                        onClick={() => toggleAccordion(idx)}
                        className="w-full flex justify-between items-center px-6 py-4 text-left hover:bg-panel-raised transition-colors"
                      >
                        <div>
                          <h3 className="font-medium text-spark">{mod.title}</h3>
                          <p className="text-sm text-steel-dim">
                            {mod.videos?.length || 0} videos · {mod.pdfs?.length || 0} PDFs{" "}
                            {mod.quiz ? "· 1 quiz" : ""}
                          </p>
                        </div>
                        {openIndex === idx ? (
                          <FaChevronUp className="text-steel-dim" size={16} />
                        ) : (
                          <FaChevronDown className="text-steel-dim" size={16} />
                        )}
                      </button>

                      {openIndex === idx && (
                        <div className="px-6 pb-6 bg-panel-raised/40 text-sm">
                          {(mod.videos?.length > 0 || mod.pdfs?.length > 0 || mod.quiz) ? (
                            <ul className="space-y-2 pt-3">
                              {mod.videos?.map((video, i) => (
                                <li key={`vid-${i}`} className="p-2.5 flex items-center gap-2 border border-line rounded-lg">
                                  <FaVideo className="text-ember-hot shrink-0" /> <span className="text-steel">{video.label || `Video ${i + 1}`}</span>
                                </li>
                              ))}
                              {mod.pdfs?.map((pdf, i) => (
                                <li key={`pdf-${i}`} className="p-2.5 flex items-center gap-2 border border-line rounded-lg">
                                  <FaFileAlt className="text-ember-core shrink-0" /> <span className="text-steel">{pdf.label || `PDF ${i + 1}`}</span>
                                </li>
                              ))}
                              {mod.quiz && (
                                <li className="p-2.5 flex items-center gap-2 font-medium text-spark">
                                  Quiz: {mod.quiz.title}
                                </li>
                              )}
                            </ul>
                          ) : (
                            <p className="text-steel-dim italic pt-3">No content available yet.</p>
                          )}
                        </div>
                      )}
                    </div>
                  ))}
                </div>
              </div>

              {/* Long Description */}
              <div className="mb-8">
                <h2 className="text-2xl font-semibold text-spark mb-4">Description</h2>
                <p className="text-steel whitespace-pre-line leading-relaxed">{categoryData.longDescription}</p>
              </div>

              {/* Requirements */}
              {categoryData.requirements?.length > 0 && (
                <div className="mb-8">
                  <h2 className="text-xl font-semibold text-spark mb-3">Requirements</h2>
                  <ul className="list-disc pl-6 text-steel space-y-1">
                    {categoryData.requirements.map((item, index) => (
                      <li key={index}>{item}</li>
                    ))}
                  </ul>
                </div>
              )}

              {/* Instructor */}
              {categoryData.instructor?.name && (
                <div className="flex flex-col md:flex-row gap-6 items-start my-8 bg-panel border border-line p-6 rounded-xl">
                  <img
                    src={getImageUrl(categoryData.instructor?.image)}
                    alt={categoryData.instructor?.name}
                    loading="lazy"
                    decoding="async"
                    className="w-28 h-28 rounded-full object-cover bg-panel-raised"
                    onError={(e) => { e.target.style.visibility = 'hidden'; }}
                  />
                  <div className="flex-1">
                    <h3 className="text-xl font-medium text-spark">{categoryData.instructor.name}</h3>
                    <div className="text-sm text-steel-dim mt-1 mb-3">
                      {[
                        categoryData.instructor.coursesCount && `${categoryData.instructor.coursesCount} courses`,
                        categoryData.instructor.students && `${categoryData.instructor.students} students`,
                        categoryData.instructor.rating && `★ ${categoryData.instructor.rating}`,
                      ].filter(Boolean).join(" · ")}
                    </div>
                    {categoryData.instructor.bio?.map((paragraph, index) => (
                      <p key={index} className="mb-2 text-steel">{paragraph}</p>
                    ))}
                  </div>
                </div>
              )}
            </div>

            {/* Sidebar */}
            <CourseSidebar
              decodedCategory={decodedCategory}
              courseId={categoryData._id}
              finalPrice={categoryData.finalPrice}
              originalPrice={categoryData.originalPrice}
            />
          </div>
        </div>
      </section>
      <Footer />
    </>
  );
};

export default CourseDetails;
