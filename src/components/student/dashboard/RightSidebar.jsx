import React, { useMemo } from 'react';
import { CheckCircle, Calendar, Circle } from 'lucide-react';
import WeeklyProgress from './WeeklyProgress';

const RightSidebar = ({ currentCourse, completedModules = 0, totalModules = 1 }) => {
  if (!currentCourse) {
    return (
      <div className="w-80 bg-white border-l border-gray-200 p-6 hidden lg:block">
        <p className="text-gray-500">No course selected</p>
      </div>
    );
  }

  const instructor = currentCourse.instructor || {};
  const modules = currentCourse.modules || [];

  const startDate = currentCourse.enrollmentDate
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

  const actualCompleted = completedModules || modules.filter((m) => m.completed).length;
  const actualTotal = totalModules || modules.length;
  const progressPercentage = Math.round((actualCompleted / actualTotal) * 100);

  return (
    <div className="w-80 bg-white border-l border-gray-200 p-6 hidden lg:block shadow-lg rounded-lg">
      <WeeklyProgress progress={progressPercentage} whiteTheme />

      {/* Course Statistics */}
      <div className="mb-8">
        <h3 className="font-semibold text-gray-700 mb-4">Course Statistics</h3>
        <div className="space-y-3 text-sm text-gray-600">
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
            <span className="font-medium text-green-600 flex items-center gap-1">
              {progressPercentage}%
              {progressPercentage >= 100 && <CheckCircle className="w-4 h-4 text-green-500" />}
            </span>
          </div>
        </div>
      </div>

      {/* Course Timeline */}
      <div>
        <h3 className="font-semibold text-gray-700 mb-4">Course Timeline</h3>
        <div className="space-y-4 text-sm text-gray-600">
          <div className="flex items-start space-x-3">
            <Circle className="w-5 h-5 text-gray-400 mt-0.5" />
            <div>Start date: {startDate.toLocaleDateString('en-US', { year: 'numeric', month: 'long', day: 'numeric' })}</div>
          </div>

          <div className="flex items-start space-x-3">
            <div
              className={`w-5 h-5 border-2 rounded-full mt-0.5 flex items-center justify-center transition-colors ${
                progressPercentage >= 100 ? 'border-green-500 bg-green-500' : 'border-blue-400'
              }`}
            >
              {progressPercentage >= 100 && <CheckCircle className="w-3 h-3 text-white" />}
            </div>
            <div>
              <div className="font-medium text-gray-700">Next Milestone</div>
              <div className="text-blue-500 mt-1">
                {nextModule
                  ? `Module ${modules.indexOf(nextModule) + 1}: ${nextModule.title}`
                  : 'Course Complete! 🎉'}
              </div>
              <div className="text-xs text-gray-400">
                {nextModule ? 'Continue learning' : 'Great job! Review or certify.'}
              </div>
            </div>
          </div>

          <div className="flex items-start space-x-3">
            <Calendar className="w-5 h-5 text-gray-400 mt-0.5" />
            <div>Estimated completion: {estimatedCompletion.toLocaleDateString('en-US', { year: 'numeric', month: 'long', day: 'numeric' })}</div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default RightSidebar;
