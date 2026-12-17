import React, { useState, useEffect } from "react";
import { useSelector } from "react-redux";
import API from "../../api";

// Grading view for final-project submissions — scoped to whichever course
// is currently selected in the course picker shared with EditCourse (both
// read state.courses.selectedCourse / state.courses.courses, populated by
// fetchMyCourses). Replaces the old platform-wide FinalProjectsAdmin,
// which let superadmin see every teacher's submissions — that capability
// is gone; grading is now the owning teacher's job only (see
// Backend/middleware/auth.js's submissionCourseOwnerAuth).
const TeacherSubmissions = () => {
  const courses = useSelector((state) => state.courses.courses);
  const selectedCourseKey = useSelector((state) => state.courses.selectedCourse);
  const course = selectedCourseKey && selectedCourseKey !== "new" ? courses[selectedCourseKey] : null;

  const [submissions, setSubmissions] = useState([]);
  const [loading, setLoading] = useState(false);
  const [grading, setGrading] = useState({});
  const [editScores, setEditScores] = useState({});
  const [pagination, setPagination] = useState({ totalPages: 1, currentPage: 1 });

  const fetchSubmissions = async (page = 1) => {
    if (!course) return;
    setLoading(true);
    try {
      const res = await API.get("/final-projects/submissions", {
        params: { courseId: course._id, page, limit: 10 },
      });
      setSubmissions(res.data.submissions);
      setPagination(res.data.pagination);
    } catch (err) {
      console.error("Failed to fetch submissions:", err);
    }
    setLoading(false);
  };

  useEffect(() => {
    fetchSubmissions(1);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [course?._id]);

  const handleGradeSubmission = async (submissionId, score) => {
    setGrading((p) => ({ ...p, [submissionId]: true }));
    try {
      const res = await API.put(`/final-projects/submission/${submissionId}/grade`, {
        score,
        status: "graded",
        note: `Score updated to ${score}`,
        page: pagination.currentPage,
        limit: 10,
      });
      setSubmissions(res.data.updatedList.submissions);
      setPagination(res.data.updatedList.pagination);
    } catch (err) {
      console.error("Error grading:", err);
    }
    setGrading((p) => ({ ...p, [submissionId]: false }));
  };

  const handleGradeChange = (id, value) => {
    setEditScores((p) => ({ ...p, [id]: value }));
  };

  const handleGradeBlur = (id, e) => {
    const val = e.target.value.trim();
    setEditScores((p) => {
      const updated = { ...p };
      delete updated[id];
      return updated;
    });
    if (!val) return;

    const score = parseInt(val, 10);
    if (isNaN(score) || score < 0 || score > 100) {
      alert("Score must be between 0 and 100");
      return;
    }
    handleGradeSubmission(id, score);
  };

  if (!course) {
    return (
      <p className="text-steel text-center mt-8">
        Select (or create) a course first — submissions are shown per course.
      </p>
    );
  }

  if (loading) return <div className="text-center py-8 text-spark">Loading submissions...</div>;

  return (
    <div className="bg-panel text-spark max-w-6xl mx-auto px-4 py-8">
      <div className="space-y-6">
        <h2 className="text-3xl font-bold text-spark text-center">
          Final Project Submissions — {course.title}
        </h2>

        <div className="bg-panel border border-line rounded-xl p-6 shadow-sm">
          {submissions.length === 0 ? (
            <p className="text-steel-dim text-center">No submissions yet.</p>
          ) : (
            <div className="overflow-x-auto">
              <table className="w-full border-collapse">
                <thead className="bg-panel-raised">
                  <tr className="text-spark">
                    <th className="p-3 text-left border border-line">Student</th>
                    <th className="p-3 text-left border border-line">GitHub Link</th>
                    <th className="p-3 text-left border border-line">Description</th>
                    <th className="p-3 text-left border border-line">Submitted At</th>
                    <th className="p-3 text-left border border-line">Score</th>
                    <th className="p-3 text-left border border-line">Grade</th>
                  </tr>
                </thead>
                <tbody>
                  {submissions.map((s) => {
                    const editValue = editScores[s._id];
                    const value = editValue !== undefined ? editValue : s.score ? s.score.toString() : "";
                    return (
                      <tr key={s._id} className="border-t border-line">
                        <td className="p-3 border border-line">{s.studentId?.name || "Unknown"}</td>
                        <td className="p-3 border border-line">
                          <a
                            href={s.githubLink}
                            target="_blank"
                            className="text-ember-hot hover:text-spark underline"
                            rel="noopener noreferrer"
                          >
                            {s.githubLink}
                          </a>
                        </td>
                        <td className="p-3 text-steel border border-line max-w-xs truncate">
                          {s.description || "No description"}
                        </td>
                        <td className="p-3 text-steel border border-line">
                          {new Date(s.submittedAt).toLocaleString()}
                        </td>
                        <td className="p-3 text-spark font-semibold border border-line">
                          {s.score ? `${s.score}%` : "Not graded"}
                        </td>
                        <td className="p-3 border border-line">
                          <input
                            type="number"
                            min="0"
                            max="100"
                            value={value}
                            placeholder="Score"
                            onChange={(e) => handleGradeChange(s._id, e.target.value)}
                            onBlur={(e) => handleGradeBlur(s._id, e)}
                            disabled={grading[s._id]}
                            className="w-20 p-1 rounded border border-line bg-panel text-spark focus:ring-2 focus:ring-ember-core focus:border-ember-core"
                          />
                          {grading[s._id] && <span className="ml-2 text-ember-hot">Saving...</span>}
                        </td>
                      </tr>
                    );
                  })}
                </tbody>
              </table>

              <div className="flex justify-center mt-4 space-x-3">
                <button
                  className="px-4 py-2 bg-ember-core text-spark rounded hover:bg-ember-core-dim disabled:opacity-50 transition-colors"
                  onClick={() => fetchSubmissions(pagination.currentPage - 1)}
                  disabled={pagination.currentPage === 1}
                >
                  Previous
                </button>
                <span className="text-steel py-2">
                  Page {pagination.currentPage} / {pagination.totalPages}
                </span>
                <button
                  className="px-4 py-2 bg-ember-core text-spark rounded hover:bg-ember-core-dim disabled:opacity-50 transition-colors"
                  onClick={() => fetchSubmissions(pagination.currentPage + 1)}
                  disabled={pagination.currentPage === pagination.totalPages}
                >
                  Next
                </button>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default TeacherSubmissions;
