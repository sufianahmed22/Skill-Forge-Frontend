import React from "react";
import { useSelector } from "react-redux";
import { useNavigate, Link } from "react-router-dom";
import { FaShoppingCart } from "react-icons/fa";

const CourseSidebar = ({
  activeTab,
  setActiveTab,
  decodedCategory,
  courseId,
}) => {
  const navigate = useNavigate();

  const user = useSelector((state) => state.auth.currentUser);
  const purchasedCourses = user?.purchasedCourses || [];
  const isPurchased = purchasedCourses.includes(courseId);

  return (
    <div className="lg:col-span-4">
      <div className="sticky top-20">
        <div className="bg-white border border-purple-300 rounded-2xl overflow-hidden shadow-[0_0_15px_rgba(168,85,247,0.15)] transition-transform duration-300">
          <div className="p-6">
            
            {/* Tabs */}
            <div className="flex mb-6 border-b border-gray-200">
              {["personal", "teams"].map((tab) => (
                <button
                  key={tab}
                  onClick={() => setActiveTab(tab)}
                  className={`px-4 py-3 font-medium transition-all duration-200 ${
                    activeTab === tab
                      ? "text-purple-600 border-b-2 border-purple-600"
                      : "text-gray-600 hover:text-purple-500"
                  }`}
                >
                  {tab === "personal" ? "Personal" : "Teams"}
                </button>
              ))}
            </div>

            {/* Personal Tab */}
            {activeTab === "personal" && (
              <div className="text-center border-t border-gray-200 pt-6">
                <h3 className="text-lg font-semibold text-gray-900 mb-2">
                  Subscribe to top courses
                </h3>
                <p className="text-sm text-gray-600 mb-4">
                  Get this course plus 26,000+ more with Personal Plan.
                </p>

                <button className="w-full py-4 px-6 font-medium rounded-lg text-purple-700 border border-purple-300 bg-purple-50 hover:bg-purple-100 hover:scale-105 transition duration-300 mb-4 shadow-sm">
                  Try Personal Plan for free
                </button>

                <div className="flex items-center gap-4 text-gray-500 text-sm mb-4">
                  <div className="flex-1 h-px bg-gray-300"></div>
                  <span>or</span>
                  <div className="flex-1 h-px bg-gray-300"></div>
                </div>

                <div className="text-4xl font-bold text-gray-900 mb-6">
                  $59.99
                </div>

                <div className="space-y-3">
                  {isPurchased ? (
                    <button
                      onClick={() =>
                        navigate(`/student/${encodeURIComponent(decodedCategory)}`)
                      }
                      className="w-full bg-green-500 text-white py-4 px-6 rounded-lg font-semibold border border-green-400 hover:bg-green-600 transition-all duration-200 shadow-md"
                    >
                      Go to Dashboard →
                    </button>
                  ) : (
                    <>
                      <button className="w-full bg-purple-600 text-white py-4 px-6 rounded-lg font-semibold hover:bg-purple-700 transition-all duration-200 flex items-center justify-center gap-2 shadow-md">
                        <FaShoppingCart />
                        Add to cart
                      </button>

                      <Link to={`/billing/${courseId}`}>
                        <button className="w-full border-2 border-gray-800 text-gray-800 py-4 px-6 rounded-lg font-semibold hover:bg-gray-800 hover:text-white transition-all duration-200">
                          Buy now
                        </button>
                      </Link>
                    </>
                  )}
                </div>
              </div>
            )}

            {/* Teams Tab */}
            {activeTab === "teams" && (
              <div className="text-center text-gray-600 py-8">
                <h3 className="text-xl font-semibold text-gray-900 mb-2">
                  Teams
                </h3>
                <p className="mb-4">
                  Give your team access to thousands of top 1 Million courses.
                </p>
                <button className="w-full bg-purple-600 text-white py-4 px-6 rounded-lg font-semibold hover:bg-purple-700 transition-all duration-200 shadow-md">
                  Try 1 Million Business
                </button>
              </div>
            )}

          </div>
        </div>
      </div>
    </div>
  );
};

export default CourseSidebar;
