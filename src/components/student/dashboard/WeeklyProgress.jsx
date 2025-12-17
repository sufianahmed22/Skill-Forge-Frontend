import React from 'react';
import { CheckCircle } from 'lucide-react';

const WeeklyProgress = ({ progress = 0, whiteTheme = false }) => {
  const weekDays = ['M', 'T', 'W', 'T', 'F', 'S', 'S'];
  const completedDays = [true, true, false, false, false, false, false];

  const bgClass = whiteTheme ? 'bg-gray-100' : 'bg-gray-900';
  const textClass = whiteTheme ? 'text-gray-800' : 'text-gray-400';
  const borderClass = whiteTheme ? 'border-gray-300' : 'border-gray-600';

  return (
    <div className="mb-8">
      <h3 className={`${whiteTheme ? 'text-gray-700' : 'text-purple-300'} font-semibold mb-2`}>
        Weekly goal progress tracker
      </h3>
      <p className={`${textClass} text-sm mb-4`}>
        You're making great progress! {completedDays.filter(Boolean).length} out of 7 days completed this week.
      </p>

      <div className="flex items-center space-x-2 mb-4">
        {weekDays.map((day, index) => (
          <div key={index} className="flex flex-col items-center">
            <div
              className={`w-8 h-8 rounded-full flex items-center justify-center text-xs font-medium border ${borderClass} ${
                completedDays[index]
                  ? 'bg-green-100 text-green-600 border-green-400'
                  : `${bgClass} ${textClass}`
              }`}
            >
              {completedDays[index] ? <CheckCircle className="w-4 h-4" /> : day}
            </div>
            <span className={`text-xs mt-1 ${textClass}`}>{day}</span>
          </div>
        ))}
      </div>

      <button className={`${whiteTheme ? 'text-blue-600' : 'text-purple-400'} text-sm hover:underline`}>
        Edit my goal
      </button>
    </div>
  );
};

export default WeeklyProgress;
