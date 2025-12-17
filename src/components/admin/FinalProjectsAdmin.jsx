// src/components/admin/FinalProjectsAdmin.jsx
import React, { useState, useEffect } from "react";
import API from "../../api";

const FinalProjectsAdmin = () => {
  const [submissions, setSubmissions] = useState([]);
  const [loading, setLoading] = useState(false);
  const [grading, setGrading] = useState({});
  const [editScores, setEditScores] = useState({});

  const [pagination, setPagination] = useState({
    totalPages: 1,
    currentPage: 1,
  });

  // Fetch paginated submissions (NO course filter)
  const fetchSubmissions = async (page = 1) => {
    setLoading(true);
    try {
      const res = await API.get(`/final-projects/submissions`, {
        params: { page, limit: 10 },
      });

      setSubmissions(res.data.submissions);
      setPagination(res.data.pagination);
    } catch (err) {
      console.error("Failed to fetch submissions:", err);
    }
    setLoading(false);
  };

  // Load on mount
  useEffect(() => {
    fetchSubmissions(1);
  }, []);

  // Grade submission (score + status)
  const handleGradeSubmission = async (submissionId, score) => {
    setGrading((p) => ({ ...p, [submissionId]: true }));
  
    try {
      const res = await API.put(
        `/final-projects/submission/${submissionId}/grade`,
        {
          score,
          status: "graded",
          note: `Score updated to ${score}`,
          page: pagination.currentPage,   // important
          limit: 10
        }
      );
  
      // Replace entire list with updated one
      setSubmissions(res.data.updatedList.submissions);
      setPagination(res.data.updatedList.pagination);
  
    } catch (err) {
      console.error("Error grading:", err);
    }
  
    setGrading((p) => ({ ...p, [submissionId]: false }));
  };
  

  // temporary input update
  const handleGradeChange = (id, value) => {
    setEditScores((p) => ({ ...p, [id]: value }));
  };

  // save on blur
  const handleGradeBlur = (id, e) => {
    const val = e.target.value.trim();
    setEditScores((p) => {
      const updated = { ...p };
      delete updated[id];
      return updated;
    });

    if (!val) return;

    const score = parseInt(val);

    if (isNaN(score) || score < 0 || score > 100) {
      alert("Score must be between 0 and 100");
      return;
    }

    handleGradeSubmission(id, score);
  };

  if (loading)
    return <div className="text-center py-8">Loading submissions...</div>;

  return (
   <div className="bg-white text-gray-900 max-w-7xl mx-auto px-4 py-8">
      <div className="space-y-6">
        <h2 className="text-3xl font-bold text-gray-900">All Final Project Submissions</h2>

        <div className="bg-white border border-gray-200 rounded-xl p-6 shadow-sm">
          <h3 className="text-xl font-semibold text-gray-900 mb-4">Submissions</h3>

          {submissions.length === 0 ? (
            <p className="text-gray-500 text-center">No submissions found.</p>
          ) : (
            <div className="overflow-x-auto">
              <table className="w-full border-collapse">
                <thead className="bg-gray-50">
                  <tr className="text-gray-900">
                    <th className="p-3 text-left border border-gray-200">Course</th>
                    <th className="p-3 text-left border border-gray-200">Student</th>
                    <th className="p-3 text-left border border-gray-200">GitHub Link</th>
                    <th className="p-3 text-left border border-gray-200">Description</th>
                    <th className="p-3 text-left border border-gray-200">Submitted At</th>
                    <th className="p-3 text-left border border-gray-200">Score</th>
                    <th className="p-3 text-left border border-gray-200">Grade</th>
                  </tr>
                </thead>

                <tbody>
                  {submissions.map((s) => {
                    const editValue = editScores[s._id];
                    const value =
                      editValue !== undefined
                        ? editValue
                        : s.score
                        ? s.score.toString()
                        : "";

                    return (
                      <tr key={s._id} className="border-t border-gray-200">
                        <td className="p-3 border border-gray-200">{s.courseId?.title || "Unknown"}</td>

                        <td className="p-3 border border-gray-200">{s.studentId?.name || "Unknown"}</td>

                        <td className="p-3 border border-gray-200">
                          <a
                            href={s.githubLink}
                            target="_blank"
                            className="text-purple-600 hover:text-purple-800 underline"
                            rel="noopener noreferrer"
                          >
                            {s.githubLink}
                          </a>
                        </td>

                        <td className="p-3 text-gray-600 border border-gray-200 max-w-xs truncate">
                          {s.description || "No description"}
                        </td>

                        <td className="p-3 text-gray-600 border border-gray-200">
                          {new Date(s.submittedAt).toLocaleString()}
                        </td>

                        <td className="p-3 text-gray-900 font-semibold border border-gray-200">
                          {s.score ? `${s.score}%` : "Not graded"}
                        </td>

                        <td className="p-3 border border-gray-200">
                          <input
                            type="number"
                            min="0"
                            max="100"
                            value={value}
                            placeholder="Score"
                            onChange={(e) =>
                              handleGradeChange(s._id, e.target.value)
                            }
                            onBlur={(e) => handleGradeBlur(s._id, e)}
                            disabled={grading[s._id]}
                            className="w-20 p-1 rounded border border-gray-300 bg-white text-gray-900 focus:ring-2 focus:ring-purple-500 focus:border-purple-500"
                          />
                          {grading[s._id] && (
                            <span className="ml-2 text-purple-500">
                              Saving...
                            </span>
                          )}
                        </td>
                      </tr>
                    );
                  })}
                </tbody>
              </table>

              {/* Pagination */}
              <div className="flex justify-center mt-4 space-x-3">
                <button
                  className="px-4 py-2 bg-purple-600 text-white rounded hover:bg-purple-700 disabled:opacity-50 transition-colors"
                  onClick={() =>
                    fetchSubmissions(pagination.currentPage - 1)
                  }
                  disabled={pagination.currentPage === 1}
                >
                  Previous
                </button>

                <span className="text-gray-600 py-2">
                  Page {pagination.currentPage} / {pagination.totalPages}
                </span>

                <button
                  className="px-4 py-2 bg-purple-600 text-white rounded hover:bg-purple-700 disabled:opacity-50 transition-colors"
                  onClick={() =>
                    fetchSubmissions(pagination.currentPage + 1)
                  }
                  disabled={
                    pagination.currentPage === pagination.totalPages
                  }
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

export default FinalProjectsAdmin;
