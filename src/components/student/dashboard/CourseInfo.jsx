// src/components/student/dashboard/CourseInfo.jsx

import React from 'react';
import { Info, Clock, User, BookOpenCheck, FileText, CheckCircle } from 'lucide-react';

const CourseInfo = ({ course }) => {
  if (!course) return null;

  return (
    <div className="p-6 bg-white text-gray-900 rounded-xl shadow-md border border-gray-200">
      <h2 className="text-2xl font-bold mb-6 flex items-center gap-2 text-blue-600">
        <Info className="w-6 h-6 text-blue-500" />
        Course Information
      </h2>

      <div className="space-y-4 text-sm">
        <div className="flex items-start gap-3">
          <BookOpenCheck className="w-5 h-5 text-blue-500 mt-1" />
          <p>
            <span className="font-semibold text-gray-700">Title:</span> {course.title}
          </p>
        </div>

        <div className="flex items-start gap-3">
          <User className="w-5 h-5 text-blue-500 mt-1" />
          <p>
            <span className="font-semibold text-gray-700">Instructor:</span> {course.instructor?.name || 'Unknown'}
          </p>
        </div>

        <div className="flex items-start gap-3">
          <Clock className="w-5 h-5 text-blue-500 mt-1" />
          <p>
            <span className="font-semibold text-gray-700">Duration:</span> {course.duration || '8 hours'}
          </p>
        </div>

        <div className="flex items-start gap-3">
          <FileText className="w-5 h-5 text-blue-500 mt-1" />
          <p>
            <span className="font-semibold text-gray-700">Description:</span> {course.description}
          </p>
        </div>

        <div className="flex items-start gap-3">
          <CheckCircle
            className={`w-5 h-5 mt-1 ${
              course.certificate ? 'text-green-500' : 'text-gray-400'
            }`}
          />
          <p>
            <span className="font-semibold text-gray-700">Certificate:</span>{' '}
            {course.certificate ? 'Available' : 'Not included'}
          </p>
        </div>
      </div>
    </div>
  );
};

export default CourseInfo;
