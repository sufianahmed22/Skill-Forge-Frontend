import React, { useMemo } from 'react';
import { CheckCircle, Calendar, Circle } from 'lucide-react';
import WeeklyProgress from './WeeklyProgress';

const RightSidebar = ({ currentCourse, completedModules = 0, totalModules = 1 }) => {
  // Hooks must run unconditionally on every render, so everything that
  // depends on currentCourse uses safe fallbacks here — the "no course
  // selected" early return happens below, after all hooks are declared.
  const modules = useMemo(() => currentCourse?.modules || [], [currentCourse]);
  const instructor = currentCourse?.instructor || {};

  const startDate = currentCourse?.enrollmentDate
    ? new Date(currentCourse.enrollmentDate)
    : new Date();

  const nextModule = useMemo(
    () => modules.find((mod) => !mod.completed),
    [modules]
  );

  const estimatedCompletion = useMemo(() => {
    const now = new Date();
    const remainingModules = totalModules - completedModules;
    const estDate = new Date(now);
    estDate.setDate(estDate.getDate() + remainingModules * 7); // 1 week per module
    return estDate;
  }, [completedModules, totalModules]);

  if (!currentCourse) {
    return (
      <div className="w-80 bg-panel border-l border-line p-6 hidden lg:block">
        <p className="text-steel-dim">No course selected</p>
      </div>
    );
  }

  const actualCompleted = completedModules || modules.filter((m) => m.completed).length;
  const actualTotal = totalModules || modules.length;
  const progressPercentage = Math.round((actualCompleted / actualTotal) * 100);

  return (
    <div className="w-80 bg-panel border-l border-line p-6 hidden lg:block shadow-lg rounded-lg">
      <WeeklyProgress progress={progressPercentage} />

      {/* Course Statistics */}
      <div className="mb-8">
        <h3 className="font-semibold text-steel mb-4">Course Statistics</h3>
        <div className="space-y-3 text-sm text-steel">
          <div className="flex justify-between">
            <span>Instructor Rating:</span>
            <span className="font-medium text-yellow-500">
              ⭐ {instructor.rating ?? 'N/A'}
            </span>
          </div>
          <div className="flex justify-between">
            <span>Total Students:</span>
            <span className="font-medium">{instructor.students?.toLocaleString() ?? 'N/A'}</span>
          </div>
          <div className="flex justify-between items-center">
            <span>Progress:</span>
            <span className="font-medium text-green-400 flex items-center gap-1">
              {progressPercentage}%
              {progressPercentage >= 100 && <CheckCircle className="w-4 h-4 text-green-400" />}
            </span>
          </div>
        </div>
      </div>

      {/* Course Timeline */}
      <div>
        <h3 className="font-semibold text-steel mb-4">Course Timeline</h3>
        <div className="space-y-4 text-sm text-steel">
          <div className="flex items-start space-x-3">
            <Circle className="w-5 h-5 text-steel-dim mt-0.5" />
            <div>Start date: {startDate.toLocaleDateString('en-US', { year: 'numeric', month: 'long', day: 'numeric' })}</div>
          </div>

          <div className="flex items-start space-x-3">
            <div
              className={`w-5 h-5 border-2 rounded-full mt-0.5 flex items-center justify-center transition-colors ${
                progressPercentage >= 100 ? 'border-green-500 bg-green-500' : 'border-blue-400'
              }`}
            >
              {progressPercentage >= 100 && <CheckCircle className="w-3 h-3 text-spark" />}
            </div>
            <div>
              <div className="font-medium text-steel">Next Milestone</div>
              <div className="text-blue-400 mt-1">
                {nextModule
                  ? `Module ${modules.indexOf(nextModule) + 1}: ${nextModule.title}`
                  : 'Course Complete! 🎉'}
              </div>
              <div className="text-xs text-steel-dim">
                {nextModule ? 'Continue learning' : 'Great job! Review or certify.'}
              </div>
            </div>
          </div>

          <div className="flex items-start space-x-3">
            <Calendar className="w-5 h-5 text-steel-dim mt-0.5" />
            <div>Estimated completion: {estimatedCompletion.toLocaleDateString('en-US', { year: 'numeric', month: 'long', day: 'numeric' })}</div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default RightSidebar;
