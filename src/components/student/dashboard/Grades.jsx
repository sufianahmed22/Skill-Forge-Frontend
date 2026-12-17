import React, { useEffect, useState } from "react";
import { useSelector } from "react-redux";
import API from "../../../api";

const Grades = ({ refreshKey, currentCourseId }) => {
  const { currentUser } = useSelector((state) => state.auth);

  const [quizResults, setQuizResults] = useState([]);
  const [finalProjectResult, setFinalProjectResult] = useState(null);

  useEffect(() => {
    if (!currentUser?._id) return;

    const fetchGrades = async () => {
      try {
        let courseIdToUse = currentCourseId;
        if (typeof currentCourseId === "object" && currentCourseId?._id) {
          courseIdToUse = currentCourseId._id;
        } else if (!courseIdToUse || typeof courseIdToUse !== "string") {
          courseIdToUse = null; // Will fetch all quizzes
        }

        const quizParams = courseIdToUse ? { params: { courseId: courseIdToUse } } : {};
        const quizRes = await API.get(`/quizzes/results`, quizParams);
        const quizData = quizRes.data || [];
        const formattedQuizzes = quizData.map((q) => ({
          _id: q._id,
          quizTitle: q.quizTitle || q.quizId?.title || "Untitled Quiz",
          score: q.score,
          totalQuestions: q.totalQuestions,
          date: q.date,
        }));
        setQuizResults(formattedQuizzes);

        if (!courseIdToUse) {
          setFinalProjectResult(null);
          return;
        }

        const projectRes = await API.get(`/final-projects/results`, {
          params: { courseId: courseIdToUse },
        });

        if (projectRes.data?.submission) {
          const submission = projectRes.data.submission;
          setFinalProjectResult({
            title: submission.projectId?.title || "Final Project",
            githubLink: submission.githubLink,
            score: submission.score,
            submittedAt: submission.submittedAt,
            description: submission.description || "",
          });
        } else {
          setFinalProjectResult(null);
        }
      } catch (err) {
        console.error("Error fetching grades:", err);
        setFinalProjectResult(null);
      }
    };

    fetchGrades();
  }, [currentUser, refreshKey, currentCourseId]);

  const tableHeaderClasses =
    "p-3 text-left font-semibold border-b border-line bg-panel-raised text-spark";
  const tableCellClasses = "p-3 border-b border-line";

  return (
    <div className="p-6 space-y-8">
      {/* Quiz Grades */}
      <div>
        <h2 className="text-2xl font-bold mb-4 text-ember-hot">
          Your Quiz Grades
        </h2>
        {quizResults.length === 0 ? (
          <p className="text-steel">No quizzes taken yet.</p>
        ) : (
          <div className="bg-panel border border-line rounded-xl shadow overflow-hidden">
            <table className="w-full border-collapse">
              <thead>
                <tr>
                  <th className={tableHeaderClasses}>Quiz Title</th>
                  <th className={tableHeaderClasses}>Score (%)</th>
                  <th className={tableHeaderClasses}>Date Taken</th>
                </tr>
              </thead>
              <tbody>
                {quizResults.map((result, idx) => (
                  <tr
                    key={result._id}
                    className={idx % 2 === 0 ? "bg-panel-raised" : "bg-panel"}
                  >
                    <td className={tableCellClasses + " font-medium text-spark"}>
                      {result.quizTitle}
                    </td>
                    <td className={tableCellClasses + " font-medium text-ember-hot"}>
                      {result.score != null
                        ? `${Math.round(
                            (result.score / result.totalQuestions) * 100
                          )}%`
                        : "Not graded yet"}
                    </td>
                    <td className={tableCellClasses + " text-steel"}>
                      {new Date(result.date).toLocaleString()}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </div>

      {/* Final Project Grades */}
      <div>
        <h2 className="text-2xl font-bold mb-4 text-ember-hot">Final Project</h2>
        {!finalProjectResult ? (
          <p className="text-steel">
            You haven't submitted the final project yet.
          </p>
        ) : (
          <div className="bg-panel border border-line rounded-xl shadow overflow-hidden">
            <table className="w-full border-collapse">
              <thead>
                <tr>
                  <th className={tableHeaderClasses}>Project Title</th>
                  <th className={tableHeaderClasses}>GitHub Link</th>
                  <th className={tableHeaderClasses}>Score</th>
                  <th className={tableHeaderClasses}>Last Submitted</th>
                </tr>
              </thead>
              <tbody>
                <tr className="bg-panel-raised">
                  <td className={tableCellClasses + " font-medium text-spark"}>
                    {finalProjectResult.title}
                  </td>
                  <td className={tableCellClasses}>
                    <a
                      href={finalProjectResult.githubLink}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="text-ember-hot underline"
                    >
                      {finalProjectResult.githubLink}
                    </a>
                  </td>
                  <td className={tableCellClasses + " font-medium text-ember-hot"}>
                    {finalProjectResult.score != null
                      ? `${finalProjectResult.score}%`
                      : "Not graded yet"}
                  </td>
                  <td className={tableCellClasses + " text-steel"}>
                    {new Date(finalProjectResult.submittedAt).toLocaleString()}
                  </td>
                </tr>
                {finalProjectResult.description && (
                  <tr className="bg-panel-raised text-steel">
                    <td colSpan={4} className={tableCellClasses}>
                      <span className="font-medium text-ember-hot">Notes: </span>
                      {finalProjectResult.description}
                    </td>
                  </tr>
                )}
              </tbody>
            </table>
          </div>
        )}
      </div>
    </div>
  );
};

export default Grades;
