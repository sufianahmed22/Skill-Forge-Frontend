import React from "react";
import {
  ChevronUp,
  ChevronDown,
  Play,
  Download,
  CheckCircle,
  Circle,
  FlaskConical,
} from "lucide-react";

const CourseSection = ({
  course,
  index,
  expanded,
  toggleSection,
  currentCourse,
  completedModules,
  totalModules,
  content,
  setActiveIndex,
  isContentCompleted, // New prop: function to check if a content item by index is completed
}) => {
  // Helper to get completion icon for a given content index
  const getCompletionIcon = (idx) => {
    if (typeof isContentCompleted === "function" && isContentCompleted(idx)) {
      return <CheckCircle className="w-5 h-5 text-green-400" />;
    }
    return <Circle className="w-5 h-5 text-steel" />;
  };

  return (
    <div className="p-4 space-y-4">
      <div className="mb-10">
        <div className="flex items-center justify-between mb-4">
          <h1 className="text-2xl font-semibold text-spark flex items-center">
            {currentCourse.title}
          </h1>
          <div className="flex items-center space-x-2">
            <CheckCircle className="w-5 h-5 text-green-400" />
            <span className="text-sm font-medium text-green-400">
              {completedModules}/{totalModules} Complete
            </span>
          </div>
        </div>

        <div className="flex items-center space-x-6 text-sm text-spark mb-6">
          <div className="flex items-center space-x-2">
            <CheckCircle className="w-4 h-4" />
            <span>{completedModules} modules completed</span>
          </div>
          <div className="flex items-center space-x-2">
            <CheckCircle className="w-4 h-4" />
            <span>All resources available</span>
          </div>
          <div className="flex items-center space-x-2">
            <CheckCircle className="w-4 h-4" />
            <span>Certificate eligible</span>
          </div>
        </div>

        <p className="text-steel leading-relaxed mb-4">
          {currentCourse.longDescription?.split("\n")[0] ||
            currentCourse.shortDescription}
        </p>
      </div>

      {/* Accordion Section */}
      <div className="border rounded-lg border-line bg-panel shadow-sm transition">
        <div
          className="flex justify-between items-center cursor-pointer px-4 py-3"
          onClick={() => toggleSection(index)}
        >
          <div className="flex items-center gap-3">
            {expanded ? (
              <ChevronUp className="w-5 h-5 text-blue-400" />
            ) : (
              <ChevronDown className="w-5 h-5 text-blue-400" />
            )}
            <div>
              <span className="font-medium text-spark">{course.title}</span>
              <p className="text-sm text-steel-dim mt-0.5">{course.description}</p>
            </div>
          </div>

          <div className="flex items-center gap-4">
            <span className="text-sm text-steel-dim">{course.duration}</span>
            <div className="flex items-center gap-1">
              {course.completed ? (
                <>
                  <CheckCircle className="w-5 h-5 text-green-400" />
                  <span className="text-sm font-medium text-green-400">Complete</span>
                </>
              ) : (
                <>
                  <Circle className="w-5 h-5 text-steel-dim" />
                  <span className="text-sm font-medium text-steel-dim">In Progress</span>
                </>
              )}
            </div>
          </div>
        </div>

        {expanded && (
          <div className="px-5 pb-5 space-y-3">
            {/* Videos */}
            {course.videos?.map((video, i) => {
              const idx = content.findIndex(
                (item) => item.type === "video" && item.src === video.src
              );
              return (
                <div
                  key={i}
                  onClick={() => setActiveIndex(idx)}
                  className="flex items-center gap-3 p-3 rounded border border-line hover:bg-panel-raised cursor-pointer transition"
                >
                  <Play className="w-5 h-5 text-blue-400" />
                  <div className="flex-1">
                    <div className="font-medium text-spark">{video.label}</div>
                    <div className="text-sm text-steel-dim">Video Lecture</div>
                  </div>
                  {getCompletionIcon(idx)}
                </div>
              );
            })}

            {/* PDFs */}
            {course.pdfs?.map((pdf, i) => {
              const idx = content.findIndex(
                (item) => item.type === "pdf" && item.src === pdf.src
              );
              return (
                <div
                  key={i}
                  onClick={() => setActiveIndex(idx)}
                  className="flex items-center gap-3 p-3 rounded border border-line hover:bg-panel-raised cursor-pointer transition"
                >
                  <Download className="w-5 h-5 text-yellow-500" />
                  <div className="flex-1">
                    <div className="font-medium text-spark">{pdf.label}</div>
                    <div className="text-sm text-steel-dim">PDF Resource</div>
                  </div>
                  {getCompletionIcon(idx)}
                </div>
              );
            })}

            {/* Labs */}
            {course.labs?.map((lab, i) => {
              const idx = content.findIndex(
                (item) => item.type === "lab" && item.title === lab.title
              );
              return (
                <div
                  key={i}
                  onClick={() => setActiveIndex(idx)}
                  className="flex items-center justify-between gap-3 p-3 rounded border border-line hover:bg-panel-raised cursor-pointer transition"
                >
                  <div className="flex items-center gap-2 flex-1">
                    <FlaskConical className="w-5 h-5 text-ember-hot" />
                    <div>
                      <span className="font-semibold text-spark">{lab.title}</span>
                      <div className="text-sm text-steel-dim">{lab.shortDescription || lab.description}</div>
                    </div>
                  </div>
                  {getCompletionIcon(idx)}
                </div>
              );
            })}

            {/* Quiz */}
            {course.quiz &&
              (() => {
                const idx = content.findIndex(
                  (item) => item.type === "quiz" && item.title === course.quiz.title
                );
                return (
                  <div className="mt-4 space-y-2">
                    <div className="text-sm font-medium text-blue-400">
                      Quiz: {course.quiz.title}
                    </div>
                    <div
                      className="flex items-center justify-between p-3 rounded border border-line hover:bg-panel-raised cursor-pointer transition"
                      onClick={() => setActiveIndex(idx)}
                    >
                      <div>
                        <div className="font-semibold text-spark">Take Quiz</div>
                        <div className="text-sm text-steel-dim">{course.quiz.questions?.length || 0} questions</div>
                      </div>
                      {getCompletionIcon(idx)}
                    </div>
                  </div>
                );
              })()}
          </div>
        )}
      </div>
   
    </div>
  );
};

export default CourseSection;
