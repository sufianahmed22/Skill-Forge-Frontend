import React, { useState } from "react";
import { XCircle, ArrowLeft, CheckCircle } from "lucide-react";
import { useSelector } from "react-redux";
import API from "../../../api";

const QuizViewer = ({ quiz, courseId, moduleIndex, onClose, onPrev, onQuizSubmit }) => {
  const { currentUser } = useSelector((state) => state.auth);
  const [selectedAnswers, setSelectedAnswers] = useState({});
  const [scorePercentage, setScorePercentage] = useState(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const [submitted, setSubmitted] = useState(false);

  const handleSelect = (qIndex, option) => {
    setSelectedAnswers((prev) => ({ ...prev, [qIndex]: option }));
  };

  const handleSubmit = async () => {
    if (Object.keys(selectedAnswers).length < quiz.questions.length) {
      setError("Please answer all questions.");
      return;
    }

    setLoading(true);
    setError("");

    try {
      // Calculate score locally
      let score = 0;
      quiz.questions.forEach((q, i) => {
        if (selectedAnswers[i] === q.answer) score++;
      });

      const totalQuestions = quiz.questions.length;
      const percentage = Math.round((score / totalQuestions) * 100);
      setScorePercentage(percentage);

      // Send to backend
      await API.post("/quizzes/save-result", {
        courseId,
        moduleIndex,
        score,
        totalQuestions,
        studentId: currentUser.id,
      });

      setSubmitted(true);

      if (onQuizSubmit) {
        console.log("Quiz submitted - notifying parent");
        onQuizSubmit();
      }
    } catch (err) {
      console.error("Quiz submit error:", err);
      setError("Failed to submit quiz. Try again.");
    } finally {
      setLoading(false);
    }
  };

  const handleRetake = () => {
    setSelectedAnswers({});
    setSubmitted(false);
    setScorePercentage(null);
    setError("");
  };

  // ---------- Styles for light theme ----------
  const containerClasses = "bg-white text-gray-800 border border-gray-300 rounded-xl p-6 space-y-4 shadow-lg";
  const headerClasses = "flex justify-between items-center";
  const questionClasses = "mb-4";
  const optionClasses = "p-2 rounded cursor-pointer border border-gray-200 hover:bg-gray-200";
  const selectedOptionClasses = "bg-purple-100 border-purple-400";
  const submitButtonClasses = "bg-purple-600 hover:bg-purple-700 text-white px-4 py-2 rounded disabled:opacity-50";
  const retakeButtonClasses = "px-4 py-2 bg-gray-300 hover:bg-gray-400 rounded text-gray-800";
  const prevButtonClasses = "px-4 py-2 bg-purple-100 hover:bg-purple-200 rounded text-gray-800 flex items-center";

  if (submitted) {
    return (
      <div className={containerClasses}>
        <div className={headerClasses}>
          <h2 className="text-xl font-bold text-purple-700">{quiz.title}</h2>
          <XCircle className="w-6 h-6 cursor-pointer text-red-500" onClick={onClose} />
        </div>

        <div className="text-center py-8">
          <CheckCircle className="w-12 h-12 text-green-500 mx-auto mb-4" />
          <p className="text-green-600 font-semibold text-lg mb-4">Quiz Submitted Successfully!</p>
          {scorePercentage !== null && (
            <p className={`text-xl font-bold mb-4 ${scorePercentage >= 70 ? "text-green-600" : "text-red-500"}`}>
              Score: {scorePercentage}%
            </p>
          )}
          <p className="text-gray-500 text-sm">Close to view updated progress in the module.</p>
        </div>

        <div className="space-y-4">
          {quiz.questions.map((q, i) => {
            const userAnswer = selectedAnswers[i];
            const isCorrect = userAnswer === q.answer;
            return (
              <div key={i} className="bg-gray-100 p-3 rounded border border-gray-200">
                <h4 className="font-semibold mb-1">Q{i + 1}: {q.question}</h4>
                <ul className="space-y-1 text-sm">
                  {q.options.map((opt, j) => (
                    <li
                      key={j}
                      className={`p-1 rounded ${
                        opt === q.answer
                          ? "bg-green-200 text-green-800"
                          : opt === userAnswer && !isCorrect
                          ? "bg-red-200 text-red-800"
                          : "bg-gray-200 text-gray-800"
                      }`}
                    >
                      {opt}
                    </li>
                  ))}
                </ul>
                <p className={`text-xs mt-1 ${isCorrect ? "text-green-600" : "text-red-500"}`}>
                  {isCorrect ? "Correct!" : `Wrong (Correct: ${q.answer})`}
                </p>
              </div>
            );
          })}
        </div>

        <div className="flex justify-center space-x-4 mt-4">
          <button onClick={handleRetake} className={retakeButtonClasses}>
            Retake Quiz
          </button>
          {onPrev && (
            <button onClick={onPrev} className={prevButtonClasses}>
              <ArrowLeft className="inline w-4 h-4 mr-1" /> Previous
            </button>
          )}
          <button onClick={onClose} className="px-4 py-2 bg-green-500 hover:bg-green-600 rounded text-white text-sm">
            View Progress
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className={containerClasses}>
      <div className={headerClasses}>
        <h2 className="text-xl font-bold text-purple-700">{quiz.title}</h2>
        <XCircle className="w-6 h-6 cursor-pointer text-red-500" onClick={onClose} />
      </div>

      {error && <p className="text-red-500 text-sm mb-2">{error}</p>}

      {quiz.questions.map((q, i) => (
        <div key={i} className={questionClasses}>
          <h3 className="text-gray-800 font-semibold mb-1">Q{i + 1}: {q.question}</h3>
          <ul className="space-y-1">
            {q.options.map((opt, j) => (
              <li
                key={j}
                className={`${optionClasses} ${selectedAnswers[i] === opt ? selectedOptionClasses : ""}`}
                onClick={() => handleSelect(i, opt)}
              >
                {opt}
              </li>
            ))}
          </ul>
        </div>
      ))}

      <button
        disabled={loading || Object.keys(selectedAnswers).length < quiz.questions.length}
        className={submitButtonClasses}
        onClick={handleSubmit}
      >
        {loading ? "Submitting..." : "Submit Quiz"}
      </button>

      {onPrev && (
        <div className="flex justify-start mt-6">
          <button onClick={onPrev} className={prevButtonClasses}>
            <ArrowLeft className="inline w-4 h-4 mr-1" /> Previous
          </button>
        </div>
      )}
    </div>
  );
};

export default QuizViewer;
