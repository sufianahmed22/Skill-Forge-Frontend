// src/components/admin/CourseStats.jsx
import React from 'react';
import coursesData from '../../data/coursesData';

const CourseStats = () => {
  const categories = Object.entries(coursesData);

  const topEarning = categories.reduce((top, current) =>
    current[1].revenue > top[1].revenue ? current : top
  );

  return (
    <div className="bg-panel text-spark max-w-7xl mx-auto px-4 py-8">
      <h1 className="text-3xl font-bold mb-8 text-spark text-center">Course Statistics Overview</h1>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {categories.map(([categoryKey, categoryData]) => {
          const isTop = topEarning[0] === categoryKey;
          const totalSubcourses = categoryData.courses.length;
          const totalVideos = categoryData.courses.reduce(
            (acc, course) => acc + (course.videos?.length || 0),
            0
          );
          const totalPDFs = categoryData.courses.reduce(
            (acc, course) => acc + (course.pdfs?.length || 0),
            0
          );
          const totalResources = categoryData.courses.reduce(
            (acc, course) => acc + (course.resources?.length || 0),
            0
          );

          return (
            <div
              key={categoryKey}
              className="relative bg-panel border border-line rounded-2xl p-6 shadow-sm hover:shadow-md transition-all duration-300 hover:scale-[1.015] hover:border-ember-core/40"
            >
              {isTop && (
                <span className="absolute top-4 right-4 bg-yellow-400 text-spark text-xs font-bold px-3 py-1 rounded-full shadow-lg">
                  🏆 Top Earning
                </span>
              )}

              <div className="flex items-center gap-4 mb-4">
                <img
                  src={categoryData.image}
                  alt={categoryData.title}
                  loading="lazy"
                  decoding="async"
                  className="w-16 h-16 rounded-lg border border-line object-cover"
                />
                <div>
                  <h2 className="text-xl font-semibold text-spark">{categoryData.title}</h2>
                  <p className="text-sm text-steel line-clamp-2">{categoryData.description}</p>
                </div>
              </div>

              <div className="space-y-2 text-sm">
                <p><span className="text-ember-hot font-semibold">👨‍🏫 Instructor:</span> {categoryData.instructor?.name || 'N/A'}</p>
                <p><span className="text-green-400 font-semibold">👨‍🎓 Students:</span> {categoryData.studentCount.toLocaleString()}</p>
                <p><span className="text-blue-400 font-semibold">💰 Revenue:</span> ${categoryData.revenue.toLocaleString()}</p>
                <p><span className="text-yellow-400 font-semibold">📚 Subcourses:</span> {totalSubcourses}</p>
                <p><span className="text-pink-400 font-semibold">📄 PDFs:</span> {totalPDFs}</p>
                <p><span className="text-red-400 font-semibold">🎥 Videos:</span> {totalVideos}</p>
                <p><span className="text-cyan-400 font-semibold">🔗 Resources:</span> {totalResources}</p>
                <p><span className="text-emerald-400 font-semibold">📜 Certificate:</span> {categoryData.certificate ? 'Yes' : 'No'}</p>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
};

export default CourseStats;