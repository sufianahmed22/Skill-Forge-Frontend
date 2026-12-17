import React from 'react';
import { CheckCircle } from 'lucide-react';

// Shows the learner's real course-completion percentage. This used to show
// a "weekly goal" calendar with hardcoded, always-the-same fake completed
// days — there's no backend data on daily activity to back that, so it's
// replaced with an honest progress bar driven by the real `progress` value.
const WeeklyProgress = ({ progress = 0 }) => {
  const clamped = Math.max(0, Math.min(100, progress));

  return (
    <div className="mb-8">
      <h3 className="text-steel font-semibold mb-2">Course progress</h3>
      <p className="text-steel-dim text-sm mb-3">
        {clamped >= 100 ? "All modules complete — nice work!" : `${clamped}% of this course complete.`}
      </p>

      <div className="h-2 rounded-full bg-panel-raised overflow-hidden">
        <div
          className="h-full rounded-full bg-gradient-to-r from-ember-core to-ember-hot transition-all"
          style={{ width: `${clamped}%` }}
        />
      </div>

      {clamped >= 100 && (
        <div className="flex items-center gap-1.5 text-green-400 text-sm mt-2">
          <CheckCircle className="w-4 h-4" /> Course complete
        </div>
      )}
    </div>
  );
};

export default WeeklyProgress;
