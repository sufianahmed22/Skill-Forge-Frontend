// src/components/student/dashboard/CourseInfo.jsx

import React from 'react';
import { Info, Clock, User, BookOpenCheck, FileText, CheckCircle } from 'lucide-react';

const CourseInfo = ({ course }) => {
  if (!course) return null;

  return (
    <div className="p-6 bg-panel text-spark rounded-xl shadow-md border border-line">
      <h2 className="text-2xl font-bold mb-6 flex items-center gap-2 text-blue-400">
        <Info className="w-6 h-6 text-blue-400" />
        Course Information
      </h2>

      <div className="space-y-4 text-sm">
        <div className="flex items-start gap-3">
          <BookOpenCheck className="w-5 h-5 text-blue-400 mt-1" />
          <p>
            <span className="font-semibold text-steel">Title:</span> {course.title}
          </p>
        </div>

        <div className="flex items-start gap-3">
          <User className="w-5 h-5 text-blue-400 mt-1" />
          <p>
            <span className="font-semibold text-steel">Instructor:</span> {course.instructor?.name || 'Unknown'}
          </p>
        </div>

        <div className="flex items-start gap-3">
          <Clock className="w-5 h-5 text-blue-400 mt-1" />
          <p>
            <span className="font-semibold text-steel">Modules:</span> {course.modules?.length ?? 0}
          </p>
        </div>

        <div className="flex items-start gap-3">
          <FileText className="w-5 h-5 text-blue-400 mt-1" />
          <p>
            <span className="font-semibold text-steel">Description:</span> {course.shortDescription || course.longDescription}
          </p>
        </div>

        <div className="flex items-start gap-3">
          <CheckCircle
            className={`w-5 h-5 mt-1 ${
              course.certificate ? 'text-green-400' : 'text-steel-dim'
            }`}
          />
          <p>
            <span className="font-semibold text-steel">Certificate:</span>{' '}
            {course.certificate ? 'Available' : 'Not included'}
          </p>
        </div>
      </div>
    </div>
  );
};

export default CourseInfo;
