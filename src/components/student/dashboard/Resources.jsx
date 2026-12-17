import React from 'react';
import { FileText } from 'lucide-react';

const Resources = ({ course }) => {
  if (!course || !course.modules) {
    return <div className="p-6 bg-panel rounded-xl shadow text-steel">No resources available.</div>;
  }

  // Flatten all PDFs from nested course modules
  const allPdfs = course.modules
    .flatMap(module => module.pdfs || []) // grab pdfs array or return empty
    .filter(pdf => pdf.label && pdf.src); // ensure each has both fields

  return (
    <div className="p-6 bg-panel rounded-xl shadow space-y-4">
      <h2 className="text-xl font-bold mb-4 text-ember-hot">PDF Resources</h2>

      {allPdfs.length > 0 ? (
        <ul className="space-y-3">
          {allPdfs.map((pdf, index) => (
            <li
              key={index}
              className="flex items-center space-x-3 p-3 rounded-lg border border-line bg-panel-raised hover:bg-panel-raised transition"
            >
              <FileText className="w-5 h-5 text-yellow-500" />
              <a
                href={pdf.src}
                target="_blank"
                rel="noopener noreferrer"
                className="text-blue-400 underline text-sm"
              >
                {pdf.label}
              </a>
            </li>
          ))}
        </ul>
      ) : (
        <p className="text-steel-dim">No PDF resources available.</p>
      )}
    </div>
  );
};

export default Resources;
