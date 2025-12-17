import React from 'react';
import { FileText } from 'lucide-react';

const Resources = ({ course }) => {
  if (!course || !course.courses) {
    return <div className="p-6 bg-white rounded-xl shadow text-gray-700">No resources available.</div>;
  }

  // Flatten all PDFs from nested course modules
  const allPdfs = course.courses
    .flatMap(module => module.pdfs || []) // grab pdfs array or return empty
    .filter(pdf => pdf.label && pdf.src); // ensure each has both fields

  return (
    <div className="p-6 bg-white rounded-xl shadow space-y-4">
      <h2 className="text-xl font-bold mb-4 text-purple-600">PDF Resources</h2>

      {allPdfs.length > 0 ? (
        <ul className="space-y-3">
          {allPdfs.map((pdf, index) => (
            <li
              key={index}
              className="flex items-center space-x-3 p-3 rounded-lg border border-gray-200 bg-gray-50 hover:bg-gray-100 transition"
            >
              <FileText className="w-5 h-5 text-yellow-500" />
              <a
                href={pdf.src}
                target="_blank"
                rel="noopener noreferrer"
                className="text-blue-600 underline text-sm"
              >
                {pdf.label}
              </a>
            </li>
          ))}
        </ul>
      ) : (
        <p className="text-gray-500">No PDF resources available.</p>
      )}
    </div>
  );
};

export default Resources;
