import React, { useEffect } from "react";
import { XCircle, ArrowLeft, ArrowRight, ExternalLink } from "lucide-react";

const LabViewer = ({ lab, onClose, onNext, onPrev, readyForNext = true, onReadyForNext }) => {
  // Hook must run on every render (not after an early return), so the
  // lab-presence check lives inside the effect instead of gating it.
  useEffect(() => {
    if (!lab || !onReadyForNext) return;
    const timer = setTimeout(() => onReadyForNext(true), 500);
    return () => clearTimeout(timer);
  }, [lab, onReadyForNext]);

  if (!lab) return null;

  return (
    <div className="p-6 border-2 border-line bg-panel rounded-xl shadow space-y-6 text-spark transition">
      {/* Header */}
      <div className="flex justify-between items-center">
        <h2 className="text-xl font-bold text-ember-hot">{lab.title}</h2>
        <XCircle
          className="w-6 h-6 cursor-pointer text-red-400 hover:text-red-400"
          onClick={onClose}
        />
      </div>

      {/* Description */}
      {lab.longDescription && (
        <p className="text-steel leading-relaxed">{lab.longDescription}</p>
      )}

      {/* Objectives */}
      {lab.objectives?.length > 0 && (
        <div>
          <h3 className="text-ember-hot font-semibold mb-2">Objectives</h3>
          <ul className="list-disc list-inside text-steel space-y-1">
            {lab.objectives.map((obj, i) => (
              <li key={i}>{obj}</li>
            ))}
          </ul>
        </div>
      )}

      {/* Steps / Tasks */}
      {lab.steps?.length > 0 && (
        <div>
          <h3 className="text-ember-hot font-semibold mb-2">Lab Steps</h3>
          <ol className="list-decimal list-inside text-steel space-y-1">
            {lab.steps.map((step, i) => (
              <li key={i}>{step}</li>
            ))}
          </ol>
        </div>
      )}

      {/* Deliverables */}
      {lab.deliverables?.length > 0 && (
        <div>
          <h3 className="text-ember-hot font-semibold mb-2">Deliverables</h3>
          <ul className="list-disc list-inside text-steel space-y-1">
            {lab.deliverables.map((item, i) => (
              <li key={i}>{item}</li>
            ))}
          </ul>
        </div>
      )}

      {/* Resources */}
      {lab.resources?.length > 0 && (
        <div>
          <h3 className="text-ember-hot font-semibold mb-2">Resources</h3>
          <ul className="space-y-1">
            {lab.resources.map((res, i) => (
              <li key={i}>
                <a
                  href={res.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-blue-400 hover:text-blue-300 underline flex items-center gap-1"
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
            className="px-4 py-2 bg-ember-core hover:bg-ember-core-dim rounded-lg text-spark text-sm flex items-center"
          >
            <ArrowLeft className="w-4 h-4 mr-1" /> Previous
          </button>
        )}

        {onNext && (
          <button
            onClick={onNext}
            disabled={!readyForNext}
            className={`px-4 py-2 rounded-lg text-spark text-sm flex items-center transition ${
              readyForNext
                ? "bg-ember-core hover:bg-ember-core-dim"
                : "bg-steel-dim cursor-not-allowed opacity-50"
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
