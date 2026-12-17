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
  const containerClasses = "bg-panel text-spark border border-line rounded-xl p-6 space-y-4 shadow-lg";
  const headerClasses = "flex justify-between items-center";
  const questionClasses = "mb-4";
  const optionClasses = "p-2 rounded cursor-pointer border border-line hover:bg-panel-raised";
  const selectedOptionClasses = "bg-ember-core/15 border-ember-core/60";
  const submitButtonClasses = "bg-ember-core hover:bg-ember-core-dim text-spark px-4 py-2 rounded disabled:opacity-50";
  const retakeButtonClasses = "px-4 py-2 bg-line hover:bg-steel-dim rounded text-spark";
  const prevButtonClasses = "px-4 py-2 bg-ember-core/15 hover:bg-ember-core/20 rounded text-spark flex items-center";

  if (submitted) {
    return (
      <div className={containerClasses}>
        <div className={headerClasses}>
          <h2 className="text-xl font-bold text-ember-hot">{quiz.title}</h2>
          <XCircle className="w-6 h-6 cursor-pointer text-red-400" onClick={onClose} />
        </div>

        <div className="text-center py-8">
          <CheckCircle className="w-12 h-12 text-green-400 mx-auto mb-4" />
          <p className="text-green-400 font-semibold text-lg mb-4">Quiz Submitted Successfully!</p>
          {scorePercentage !== null && (
            <p className={`text-xl font-bold mb-4 ${scorePercentage >= 70 ? "text-green-400" : "text-red-400"}`}>
              Score: {scorePercentage}%
            </p>
          )}
          <p className="text-steel-dim text-sm">Close to view updated progress in the module.</p>
        </div>

        <div className="space-y-4">
          {quiz.questions.map((q, i) => {
            const userAnswer = selectedAnswers[i];
            const isCorrect = userAnswer === q.answer;
            return (
              <div key={i} className="bg-panel-raised p-3 rounded border border-line">
                <h4 className="font-semibold mb-1">Q{i + 1}: {q.question}</h4>
                <ul className="space-y-1 text-sm">
                  {q.options.map((opt, j) => (
                    <li
                      key={j}
                      className={`p-1 rounded ${
                        opt === q.answer
                          ? "bg-green-500/20 text-green-400"
                          : opt === userAnswer && !isCorrect
                          ? "bg-red-500/20 text-red-800"
                          : "bg-panel-raised text-spark"
                      }`}
                    >
                      {opt}
                    </li>
                  ))}
                </ul>
                <p className={`text-xs mt-1 ${isCorrect ? "text-green-400" : "text-red-400"}`}>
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
          <button onClick={onClose} className="px-4 py-2 bg-green-500 hover:bg-green-600 rounded text-spark text-sm">
            View Progress
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className={containerClasses}>
      <div className={headerClasses}>
        <h2 className="text-xl font-bold text-ember-hot">{quiz.title}</h2>
        <XCircle className="w-6 h-6 cursor-pointer text-red-400" onClick={onClose} />
      </div>

      {error && <p className="text-red-400 text-sm mb-2">{error}</p>}

      {quiz.questions.map((q, i) => (
        <div key={i} className={questionClasses}>
          <h3 className="text-spark font-semibold mb-1">Q{i + 1}: {q.question}</h3>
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
