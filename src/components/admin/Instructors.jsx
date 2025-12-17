import React, { useState, useEffect, useRef } from "react";
import { ToastContainer, toast } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";
import API from "../../api";
import { UploadCloud } from "lucide-react";

const Instructors = () => {
  const [courses, setCourses] = useState([]); // store courses array
  const [localData, setLocalData] = useState({});
  const fileInputRefs = useRef({}); // for multiple file inputs

  // Helper to construct full image URL (handles relative paths from backend)
  const getImageUrl = (imagePath) => {
    if (!imagePath) return '';
    // Assumes API.baseURL ends with '/api' – adjust if your setup differs (e.g., remove '/api' suffix)
    return API.defaults.baseURL.replace(/\/api$/, '') + imagePath;
  };

  // Fetch courses from backend
  useEffect(() => {
    const fetchCourses = async () => {
      try {
        const res = await API.get("/courses");
        setCourses(res.data);

        const cloned = {};
        res.data.forEach((course) => {
          cloned[course._id] = { instructor: { ...course.instructor } };
        });
        setLocalData(cloned);
      } catch (err) {
        toast.error("Failed to fetch courses");
        console.error(err);
      }
    };
    fetchCourses();
  }, []);

  // Update local state
  const handleChange = (courseId, field, value) => {
    setLocalData((prev) => ({
      ...prev,
      [courseId]: {
        instructor: { ...prev[courseId].instructor, [field]: value },
      },
    }));
  };

  const handleBioChange = (courseId, index, value) => {
    const bio = [...(localData[courseId].instructor.bio || [])];
    bio[index] = value;
    handleChange(courseId, "bio", bio);
  };

  const addBioLine = (courseId) => {
    const bio = [...(localData[courseId].instructor.bio || [])];
    bio.push("");
    handleChange(courseId, "bio", bio);
  };

  const removeBioLine = (courseId, index) => {
    const bio = [...(localData[courseId].instructor.bio || [])];
    bio.splice(index, 1);
    handleChange(courseId, "bio", bio);
  };

  // Upload instructor image
  const handleImageUpload = async (courseId, file) => {
    if (!file) return;
    const formData = new FormData();
    formData.append("file", file);

    try {
      const res = await API.post(
        `/courses/${courseId}/instructor/upload-image`,
        formData,
        { headers: { "Content-Type": "multipart/form-data" } }
      );
      // Set relative path (as returned by backend) – getImageUrl will handle full URL for display
      handleChange(courseId, "image", res.data.image);
      toast.success("Instructor image updated!");
    } catch (err) {
      toast.error("Failed to upload image");
      console.error(err);
    }
  };

  // Save all instructor changes
  const saveAllChanges = async () => {
    try {
      for (const course of courses) {
        const data = localData[course._id];
        await API.put(`/courses/${course._id}/instructor`, {
          instructor: data.instructor,
        });
      }
      toast.success("✅ Instructor updates saved!");
      // refresh courses
      const res = await API.get("/courses");
      setCourses(res.data);
    } catch (err) {
      toast.error("❌ Failed to save changes");
      console.error(err);
    }
  };

  return (
    <div className="bg-white text-gray-900 max-w-7xl mx-auto px-4 py-8">
      <ToastContainer />
      <h1 className="text-3xl font-bold text-center text-gray-900 mb-8">
        Manage Instructors
      </h1>

      <div className="space-y-8">
        {courses.map((course) => {
          const data = localData[course._id] || {};
          return (
            <div
              key={course._id}
              className="bg-white border border-gray-200 rounded-2xl p-6 shadow-sm hover:shadow-md transition-all duration-300 space-y-4"
            >
              <h2 className="text-xl font-semibold text-gray-900">
                {course.title}
              </h2>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                {/* Name */}
                <div className="flex flex-col">
                  <label className="text-gray-700 font-medium">Instructor Name</label>
                  <input
                    type="text"
                    value={data.instructor?.name || ""}
                    onChange={(e) =>
                      handleChange(course._id, "name", e.target.value)
                    }
                    className="mt-1 bg-white text-gray-900 p-3 rounded-lg border border-gray-300 focus:ring-2 focus:ring-purple-500 focus:border-purple-500 placeholder-gray-500"
                  />
                </div>

                {/* Image */}
                <div className="flex flex-col">
                  <label className="text-gray-700 font-medium">Instructor Image</label>
                  <div className="flex items-center gap-2 mt-1">
                    <input
                      type="text"
                      value={data.instructor?.image || ""}
                      onChange={(e) =>
                        handleChange(course._id, "image", e.target.value)
                      }
                      className="flex-1 bg-white text-gray-900 p-3 rounded-lg border border-gray-300 focus:ring-2 focus:ring-purple-500 focus:border-purple-500 placeholder-gray-500"
                    />
                    <button
                      className="flex items-center gap-1 bg-blue-600 px-3 py-3 rounded-lg hover:bg-blue-700 transition-colors text-white"
                      onClick={() => fileInputRefs.current[course._id]?.click()}
                    >
                      <UploadCloud size={18} /> Upload
                    </button>
                  </div>
                  <input
                    type="file"
                    className="hidden"
                    ref={(el) => (fileInputRefs.current[course._id] = el)}
                    onChange={(e) =>
                      handleImageUpload(course._id, e.target.files[0])
                    }
                    accept="image/*"
                  />
                  {data.instructor?.image && (
                    <img
                      src={getImageUrl(data.instructor.image)} // Use helper for full URL
                      alt="Instructor"
                      className="mt-2 w-40 h-28 object-cover rounded-lg border border-gray-300"
                      onError={(e) => {
                        console.error('Image load error:', e.target.src); // Debug log
                        e.target.style.display = 'none'; // Hide broken images
                      }}
                    />
                  )}
                </div>

                {/* Courses Count */}
                <div className="flex flex-col">
                  <label className="text-gray-700 font-medium">Total Courses</label>
                  <input
                    type="number"
                    value={data.instructor?.coursesCount || ""}
                    onChange={(e) =>
                      handleChange(
                        course._id,
                        "coursesCount",
                        parseInt(e.target.value) || 0
                      )
                    }
                    className="mt-1 bg-white text-gray-900 p-3 rounded-lg border border-gray-300 focus:ring-2 focus:ring-purple-500 focus:border-purple-500 placeholder-gray-500"
                  />
                </div>

                {/* Rating */}
                <div className="flex flex-col">
                  <label className="text-gray-700 font-medium">Rating</label>
                  <input
                    type="number"
                    step="0.1"
                    min="0"
                    max="5"
                    value={data.instructor?.rating || ""}
                    onChange={(e) =>
                      handleChange(course._id, "rating", parseFloat(e.target.value) || 0)
                    }
                    className="mt-1 bg-white text-gray-900 p-3 rounded-lg border border-gray-300 focus:ring-2 focus:ring-purple-500 focus:border-purple-500 placeholder-gray-500"
                  />
                </div>

                {/* Reviews */}
                <div className="flex flex-col">
                  <label className="text-gray-700 font-medium">Reviews</label>
                  <input
                    type="number"
                    value={data.instructor?.reviews || ""}
                    onChange={(e) =>
                      handleChange(
                        course._id,
                        "reviews",
                        parseInt(e.target.value) || 0
                      )
                    }
                    className="mt-1 bg-white text-gray-900 p-3 rounded-lg border border-gray-300 focus:ring-2 focus:ring-purple-500 focus:border-purple-500 placeholder-gray-500"
                  />
                </div>

                {/* Students */}
                <div className="flex flex-col">
                  <label className="text-gray-700 font-medium">Students</label>
                  <input
                    type="number"
                    value={data.instructor?.students || ""}
                    onChange={(e) =>
                      handleChange(
                        course._id,
                        "students",
                        parseInt(e.target.value) || 0
                      )
                    }
                    className="mt-1 bg-white text-gray-900 p-3 rounded-lg border border-gray-300 focus:ring-2 focus:ring-purple-500 focus:border-purple-500 placeholder-gray-500"
                  />
                </div>
              </div>

              {/* Bio */}
              <div className="mt-4 space-y-2">
                <h3 className="text-lg font-medium text-gray-900">Bio</h3>
                {data.instructor?.bio?.map((line, index) => (
                  <div key={index} className="flex items-center gap-2">
                    <textarea
                      value={line || ""}
                      onChange={(e) =>
                        handleBioChange(course._id, index, e.target.value)
                      }
                      className="flex-1 bg-white text-gray-900 p-2 rounded-lg border border-gray-300 focus:ring-2 focus:ring-purple-500 focus:border-purple-500 placeholder-gray-500"
                      placeholder={`Bio line ${index + 1}`}
                      rows={2}
                    />
                    <button
                      onClick={() => removeBioLine(course._id, index)}
                      className="text-red-500 hover:text-red-600 text-xl font-medium"
                    >
                      ✖
                    </button>
                  </div>
                ))}
                {(!data.instructor?.bio || data.instructor.bio.length === 0) && (
                  <p className="text-gray-500 italic">No bio lines. Add one below.</p>
                )}
                <button
                  onClick={() => addBioLine(course._id)}
                  className="text-green-600 hover:text-green-700 font-medium mt-2"
                >
                  + Add Bio Line
                </button>
              </div>
            </div>
          );
        })}
      </div>

      <button
        onClick={saveAllChanges}
        className="mt-6 bg-purple-600 w-full py-3 rounded-xl text-white font-bold hover:bg-purple-700 transition-colors"
      >
        💾 Save All Changes
      </button>
    </div>
  );
};

export default Instructors;