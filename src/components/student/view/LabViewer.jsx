import React, { useEffect } from "react";
import { XCircle, ArrowLeft, ArrowRight, ExternalLink } from "lucide-react";

const LabViewer = ({ lab, onClose, onNext, onPrev, readyForNext = true, onReadyForNext }) => {
  if (!lab) return null;

  useEffect(() => {
    if (onReadyForNext) {
      const timer = setTimeout(() => onReadyForNext(true), 500);
      return () => clearTimeout(timer);
    }
  }, [onReadyForNext]);

  return (
    <div className="p-6 border-2 border-gray-300 bg-white rounded-xl shadow space-y-6 text-gray-800 transition">
      {/* Header */}
      <div className="flex justify-between items-center">
        <h2 className="text-xl font-bold text-purple-600">{lab.title}</h2>
        <XCircle
          className="w-6 h-6 cursor-pointer text-red-500 hover:text-red-600"
          onClick={onClose}
        />
      </div>

      {/* Description */}
      {lab.longDescription && (
        <p className="text-gray-700 leading-relaxed">{lab.longDescription}</p>
      )}

      {/* Objectives */}
      {lab.objectives?.length > 0 && (
        <div>
          <h3 className="text-purple-600 font-semibold mb-2">Objectives</h3>
          <ul className="list-disc list-inside text-gray-700 space-y-1">
            {lab.objectives.map((obj, i) => (
              <li key={i}>{obj}</li>
            ))}
          </ul>
        </div>
      )}

      {/* Steps / Tasks */}
      {lab.steps?.length > 0 && (
        <div>
          <h3 className="text-purple-600 font-semibold mb-2">Lab Steps</h3>
          <ol className="list-decimal list-inside text-gray-700 space-y-1">
            {lab.steps.map((step, i) => (
              <li key={i}>{step}</li>
            ))}
          </ol>
        </div>
      )}

      {/* Deliverables */}
      {lab.deliverables?.length > 0 && (
        <div>
          <h3 className="text-purple-600 font-semibold mb-2">Deliverables</h3>
          <ul className="list-disc list-inside text-gray-700 space-y-1">
            {lab.deliverables.map((item, i) => (
              <li key={i}>{item}</li>
            ))}
          </ul>
        </div>
      )}

      {/* Resources */}
      {lab.resources?.length > 0 && (
        <div>
          <h3 className="text-purple-600 font-semibold mb-2">Resources</h3>
          <ul className="space-y-1">
            {lab.resources.map((res, i) => (
              <li key={i}>
                <a
                  href={res.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-blue-600 hover:text-blue-700 underline flex items-center gap-1"
                >
                  {res.label} <ExternalLink className="w-4 h-4" />
                </a>
              </li>
            ))}
          </ul>
        </div>
      )}

      {/* Navigation */}
      <div className="flex justify-between mt-6">
        {onPrev && (
          <button
            onClick={onPrev}
            className="px-4 py-2 bg-purple-600 hover:bg-purple-700 rounded-lg text-white text-sm flex items-center"
          >
            <ArrowLeft className="w-4 h-4 mr-1" /> Previous
          </button>
        )}

        {onNext && (
          <button
            onClick={onNext}
            disabled={!readyForNext}
            className={`px-4 py-2 rounded-lg text-white text-sm flex items-center transition ${
              readyForNext
                ? "bg-purple-600 hover:bg-purple-700"
                : "bg-gray-400 cursor-not-allowed opacity-50"
            }`}
            title={!readyForNext ? "Complete lab steps to proceed" : "Next"}
          >
            Next <ArrowRight className="w-4 h-4 ml-1" />
          </button>
        )}
      </div>
    </div>
  );
};

export default LabViewer;
