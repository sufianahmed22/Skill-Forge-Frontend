//components/Courses.jsx

import React, { useState } from 'react';
import coursesData from '../../data/coursesData';

const Courses = ({ onEdit }) => {
  const [localCourses, setLocalCourses] = useState({ ...coursesData });
  const [newCourse, setNewCourse] = useState({
    title: '',
    shortDescription: '',
    longDescription: '',
    requirements: '',
    image: '',
  });

  const handleAddCourse = () => {
    if (!newCourse.title.trim()) return;

    const updatedCourses = {
      ...localCourses,
      [newCourse.title]: {
        ...newCourse,
        instructor: '',
        originalPrice: 0,
        finalPrice: 0,
        studentCount: 0,
        revenue: 0,
        certificate: false,
        learn: [],
        resources: [],
        videos: [],
        pdfs: [],
        duration: '',
        // subcourses can be empty initially
        subcourses: [],
      },
    };

    setLocalCourses(updatedCourses);
    setNewCourse({ title: '', shortDescription: '', image: '' });
  };

  return (
    <div className="text-white">
      <h1 className="text-3xl font-bold mb-6 text-white text-center">Main Courses</h1>
      <div className="flex flex-col gap-6">
        {Object.keys(localCourses).map((category) => {
          const course = localCourses[category];
          return (
            <div
              key={category}
              className="flex flex-col md:flex-row gap-4 p-4 bg-gradient-to-br from-[#0f0f2f] via-[#1a1a40] to-[#0c0c1f] border border-purple-500 rounded-2xl overflow-hidden shadow-[0_0_20px_rgba(168,85,247,0.3)] hover:shadow-[0_0_35px_rgba(168,85,247,0.5)] transition-transform duration-300"
            >
              {course.image && (
                <img
                  src={course.image}
                  alt={course.title}
                  className="w-full md:w-60 h-40 object-cover rounded border border-purple-500"
                />
              )}
              <div className="flex flex-col justify-between">
                <div>
                  <h2 className="text-xl font-bold text-purple-300">{course.title}</h2>
                  <p className="text-gray-400 mb-4">{course.shortDescription}</p>
                </div>
                <button
                  onClick={() => onEdit({ category, data: course })}
                  className="self-start px-4 py-2 font-medium rounded-lg text-purple-300 border border-purple-500 bg-[#0f0f2f] shadow-[0_0_12px_rgba(168,85,247,0.6)] hover:bg-purple-600 hover:text-white transition duration-300"
                >
                  Edit Course
                </button>
              </div>
            </div>
          );
        })}

        {/* New Course Card */}
        <div className="p-6 border border-dashed border-purple-400 bg-[#12122a] rounded-2xl">
          <h2 className="text-xl text-purple-300 font-semibold mb-4">Add New Main Course</h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-4">
            <input
              type="text"
              placeholder="Course Title"
              value={newCourse.title}
              onChange={(e) => setNewCourse({ ...newCourse, title: e.target.value })}
              className="p-2 bg-black border border-purple-600 rounded text-white focus:outline-none"
            />
            <input
              type="text"
              placeholder="Description"
              value={newCourse.shortDescription}
              onChange={(e) => setNewCourse({ ...newCourse, shortDescription: e.target.value })}
              className="p-2 bg-black border border-purple-600 rounded text-white focus:outline-none"
            />
            <input
              type="text"
              placeholder="Image URL"
              value={newCourse.image}
              onChange={(e) => setNewCourse({ ...newCourse, image: e.target.value })}
              className="p-2 bg-black border border-purple-600 rounded text-white focus:outline-none"
            />
          </div>
          <button
            onClick={handleAddCourse}
            className="px-4 py-2 rounded bg-purple-700 hover:bg-purple-600 transition text-white"
          >
            Add Course
          </button>
        </div>
      </div>
    </div>
  );
};

export default Courses;
