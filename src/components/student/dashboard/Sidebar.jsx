import React from "react";
import {
  ChevronDown,
  CheckCircle,
  Circle,
  FileText,
  BookOpen,
  Users,
  MessageSquare,
  Info,
  ClipboardList,
} from "lucide-react";

const Sidebar = ({
  selectedCourse,
  setSelectedCourse,
  currentCourse,
  setActiveView,
  activeView,
  selectedModuleIndex,
  setSelectedModuleIndex,
  studentCourses,
}) => {
  const navItems = [
    { label: "Final Project", icon: ClipboardList },
    { label: "Grades", icon: FileText },
    { label: "Notes", icon: BookOpen },
    { label: "Discussion Forums", icon: Users },
    { label: "Messages", icon: MessageSquare },
    { label: "Resources", icon: BookOpen },
    { label: "Course Info", icon: Info },
  ];

  return (
    <div className="w-80 bg-white border-r border-gray-300 h-screen sticky top-0 overflow-y-auto">
      <div className="p-6">
        {/* Course Selector */}
        <select
          value={selectedCourse || ""}
          onChange={(e) => {
            setSelectedCourse(e.target.value);
            setSelectedModuleIndex(0);
            setActiveView("Course");
          }}
          className="w-full p-2 border border-gray-300 bg-white text-gray-800 rounded-md mb-4 text-sm shadow-sm focus:outline-none focus:ring-2 focus:ring-purple-400"
        >
          {studentCourses.map((course, i) => (
            <option key={i} value={course.title}>
              {course.title}
            </option>
          ))}
        </select>

        {/* Course Info */}
        <p className="text-2xl font-semibold text-gray-800 mb-1">
          {currentCourse?.title}
        </p>
        <p className="text-sm text-gray-600">
          {currentCourse?.instructor?.name || currentCourse?.instructor}
        </p>

        {/* Course Modules */}
        <div className="mb-8 mt-6">
          <h2
            className="text-sm font-semibold text-gray-700 mb-4 flex items-center cursor-pointer hover:text-purple-500"
            onClick={() => setActiveView("Course")}
          >
            <ChevronDown className="w-4 h-4 mr-2" />
            Course Material
          </h2>
          <div className="space-y-2 ml-6">
            {currentCourse?.modules?.map((module, i) => (
              <div
                key={i}
                className="flex items-center space-x-3 cursor-pointer hover:text-purple-500"
                onClick={() => {
                  setActiveView("Course");
                  setSelectedModuleIndex(i);
                }}
              >
                {module.completed ? (
                  <CheckCircle className="w-5 h-5 text-green-500" />
                ) : (
                  <Circle className="w-5 h-5 text-gray-400" />
                )}
                <span
                  className={`text-sm ${
                    activeView === "Course" && selectedModuleIndex === i
                      ? "text-purple-500 font-medium"
                      : "text-gray-700"
                  }`}
                >
                  {module.title}
                </span>
              </div>
            ))}
          </div>
        </div>

        {/* Navigation Links */}
        <div className="space-y-4">
          {navItems.map(({ label, icon: Icon }, index) => (
            <div
              key={index}
              className={`flex items-center space-x-3 cursor-pointer p-2 rounded-md transition-colors ${
                activeView === label
                  ? "text-purple-500 bg-purple-50"
                  : "text-gray-700 hover:text-purple-500 hover:bg-purple-50"
              }`}
              onClick={() => setActiveView(label)}
            >
              <Icon className="w-5 h-5" />
              <span className="text-sm">{label}</span>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default Sidebar;
