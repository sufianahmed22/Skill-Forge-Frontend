import React, { useEffect, useState } from "react";
import { ToastContainer, toast } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";
import { Trash2, RotateCcw, Ban } from "lucide-react";
import API from "../../api";

// Superadmin's only course-related powers: see every course (including
// removed ones) and take one down, restore it, or delete it permanently.
// Superadmin cannot edit course content here or anywhere else — that's
// the owning teacher's job via their Teacher Dashboard (see
// middleware/auth.js's courseOwnerAuth, which no longer gives superadmin
// a bypass).
const CoursesAdmin = () => {
  const [courses, setCourses] = useState([]);
  const [loading, setLoading] = useState(true);

  const loadCourses = async () => {
    try {
      const res = await API.get("/courses/all");
      setCourses(res.data);
    } catch (err) {
      toast.error("Failed to load courses");
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    loadCourses();
  }, []);

  const handleRemove = async (course) => {
    const reason = window.prompt(`Reason for removing "${course.title}":`);
    if (!reason || !reason.trim()) return;
    try {
      const res = await API.put(`/courses/${course._id}/remove`, { reason });
      setCourses((prev) => prev.map((c) => (c._id === course._id ? res.data : c)));
      toast.success("Course removed from the catalog");
    } catch (err) {
      toast.error(err.response?.data?.message || "Error removing course");
    }
  };

  const handleRestore = async (course) => {
    try {
      const res = await API.put(`/courses/${course._id}/restore`);
      setCourses((prev) => prev.map((c) => (c._id === course._id ? res.data : c)));
      toast.success("Course restored");
    } catch (err) {
      toast.error(err.response?.data?.message || "Error restoring course");
    }
  };

  const handleDelete = async (course) => {
    if (
      !window.confirm(
        `Permanently delete "${course.title}"? This cannot be undone and removes its purchase history.`
      )
    ) {
      return;
    }
    try {
      await API.delete(`/courses/${course._id}`);
      setCourses((prev) => prev.filter((c) => c._id !== course._id));
      toast.success("Course deleted");
    } catch (err) {
      toast.error(err.response?.data?.message || "Error deleting course");
    }
  };

  if (loading) return <p className="text-spark text-center mt-8">Loading...</p>;

  return (
    <div className="bg-panel text-spark max-w-6xl mx-auto px-4 py-8">
      <ToastContainer />
      <h1 className="text-3xl font-bold mb-2 text-center">Courses</h1>
      <p className="text-steel text-center mb-8">
        View every course and its owning teacher. Course content itself is edited only by
        that teacher — here you can take a course down (with a reason), restore it, or
        delete it permanently.
      </p>

      <div className="space-y-3">
        {courses.map((course) => (
          <div
            key={course._id}
            className={`flex flex-wrap items-center justify-between gap-4 bg-panel-raised border rounded-xl p-5 ${
              course.status === "removed" ? "border-red-500/40" : "border-line"
            }`}
          >
            <div>
              <h3 className="text-spark font-medium flex items-center gap-2">
                {course.title}
                {course.status === "removed" && (
                  <span className="text-xs bg-red-500/15 text-red-300 px-2 py-0.5 rounded-full">
                    Removed
                  </span>
                )}
              </h3>
              <p className="text-sm text-steel-dim mt-1">
                Owner: {course.ownerId?.name || "— (platform course)"}
                {course.ownerId?.email ? ` (${course.ownerId.email})` : ""}
                {" · "}${course.finalPrice ?? 0}
                {" · "}
                {course.studentCount || 0} students
              </p>
              {course.status === "removed" && course.removedReason && (
                <p className="text-sm text-red-300 mt-1">Reason: {course.removedReason}</p>
              )}
            </div>

            <div className="flex gap-2">
              {course.status === "removed" ? (
                <button
                  onClick={() => handleRestore(course)}
                  className="flex items-center gap-2 bg-green-600 hover:bg-green-700 px-4 py-2 rounded-lg text-spark text-sm font-medium transition-colors"
                >
                  <RotateCcw size={15} /> Restore
                </button>
              ) : (
                <button
                  onClick={() => handleRemove(course)}
                  className="flex items-center gap-2 bg-amber-600 hover:bg-amber-700 px-4 py-2 rounded-lg text-spark text-sm font-medium transition-colors"
                >
                  <Ban size={15} /> Remove
                </button>
              )}
              <button
                onClick={() => handleDelete(course)}
                className="flex items-center gap-2 bg-red-500 hover:bg-red-600 px-4 py-2 rounded-lg text-spark text-sm font-medium transition-colors"
              >
                <Trash2 size={15} /> Delete
              </button>
            </div>
          </div>
        ))}

        {courses.length === 0 && (
          <p className="text-steel-dim italic text-center">No courses yet.</p>
        )}
      </div>
    </div>
  );
};

export default CoursesAdmin;
