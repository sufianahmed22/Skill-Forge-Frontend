import React, { useState, useEffect } from "react";
import {
  ClipboardList,
  ArrowLeftCircle,
  CheckCircle,
  ListChecks,
  BookOpenCheck,
  UploadCloud,
} from "lucide-react";
import API from "../../../api";

const FinalProject = ({ currentCourse, onBack }) => {
  const [projectData, setProjectData] = useState(null);
  const [githubLink, setGithubLink] = useState("");
  const [description, setDescription] = useState("");
  const [lastSubmittedAt, setLastSubmittedAt] = useState(null);
  const [submitting, setSubmitting] = useState(false);
  const [message, setMessage] = useState("");
  const [hasSubmitted, setHasSubmitted] = useState(false);

  useEffect(() => {
    const fetchProjectData = async () => {
      try {
        const projectRes = await API.get(
          `/final-projects/course/${currentCourse._id}`
        );
        setProjectData(projectRes.data.project);

        const submissionRes = await API.get(
          `/final-projects/results?courseId=${currentCourse._id}`
        );
        const submission = submissionRes.data.submission;
        if (submission) {
          setGithubLink(submission.githubLink || "");
          setDescription(submission.description || "");
          setLastSubmittedAt(submission.submittedAt);
          setHasSubmitted(true);
        }
      } catch (err) {
        console.error(err);
      }
    };

    fetchProjectData();
  }, [currentCourse._id]);

  const handleSubmit = async () => {
    if (!githubLink) {
      setMessage("GitHub link is required.");
      return;
    }
    if (!projectData?._id) {
      setMessage("Project data not loaded yet.");
      return;
    }

    try {
      setSubmitting(true);
      const res = await API.post("/final-projects/submit", {
        courseId: currentCourse._id,
        githubLink,
        description,
      });

      setMessage(res.data.message || "Submission successful!");
      setLastSubmittedAt(res.data.submission?.submittedAt || new Date());
      setHasSubmitted(true);
    } catch (err) {
      console.error(err);
      setMessage(err.response?.data?.message || "Submission failed.");
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <div className="bg-white text-gray-900 p-8 border border-gray-200 rounded-2xl shadow-lg space-y-8 max-w-3xl mx-auto">
      {/* Header */}
      <div className="flex items-center justify-between">
        <h2 className="text-3xl font-bold text-purple-600 flex items-center gap-3">
          <ClipboardList className="w-7 h-7 text-purple-600" />
          {projectData?.title || "Final Project"}
        </h2>
        <button
          onClick={onBack}
          className="text-purple-600 hover:text-purple-800 flex items-center gap-1 transition"
        >
          <ArrowLeftCircle className="w-5 h-5" />
          <span className="text-sm">Back</span>
        </button>
      </div>

      {/* Description */}
      <div className="space-y-2">
        <h3 className="text-lg font-semibold text-purple-600 flex items-center gap-2">
          <BookOpenCheck className="w-5 h-5" />
          Description
        </h3>
        <p className="text-gray-700 leading-relaxed whitespace-pre-line">
          {projectData?.description}
        </p>
      </div>

      {/* Deliverables */}
      {projectData?.deliverables?.length > 0 && (
        <div className="space-y-2">
          <h3 className="text-lg font-semibold text-purple-600 flex items-center gap-2">
            <ListChecks className="w-5 h-5" />
            Deliverables
          </h3>
          <ul className="list-disc list-inside text-gray-600 text-sm space-y-1">
            {projectData.deliverables.map((item, idx) => (
              <li key={idx}>{item}</li>
            ))}
          </ul>
        </div>
      )}

      {/* Evaluation Criteria */}
      {projectData?.evaluationCriteria?.length > 0 && (
        <div className="space-y-2">
          <h3 className="text-lg font-semibold text-purple-600 flex items-center gap-2">
            <CheckCircle className="w-5 h-5" />
            Evaluation Criteria
          </h3>
          <ul className="list-disc list-inside text-gray-600 text-sm space-y-1">
            {projectData.evaluationCriteria.map((item, idx) => (
              <li key={idx}>{item}</li>
            ))}
          </ul>
        </div>
      )}

      {/* Submission */}
      <div className="space-y-4 mt-6">
        <input
          type="text"
          placeholder="GitHub Repository Link"
          value={githubLink}
          onChange={(e) => setGithubLink(e.target.value)}
          className="w-full p-3 rounded-lg bg-gray-50 border border-gray-300 text-gray-900 focus:ring-2 focus:ring-purple-400"
        />
        <textarea
          placeholder="Optional description / notes"
          value={description}
          onChange={(e) => setDescription(e.target.value)}
          className="w-full p-3 rounded-lg bg-gray-50 border border-gray-300 text-gray-900 focus:ring-2 focus:ring-purple-400"
          rows={4}
        />
        <button
          onClick={handleSubmit}
          disabled={submitting}
          className="flex items-center gap-2 px-6 py-3 bg-purple-600 hover:bg-purple-700 text-white rounded-lg transition-colors"
        >
          <UploadCloud className="w-5 h-5" />
          {hasSubmitted
            ? "Retake Project"
            : submitting
            ? "Submitting..."
            : "Submit Project"}
        </button>
        {message && <p className="text-green-600">{message}</p>}
        {lastSubmittedAt && (
          <p className="text-gray-500 text-sm">
            Last submitted: {new Date(lastSubmittedAt).toLocaleString()}
          </p>
        )}
      </div>
    </div>
  );
};

export default FinalProject;
