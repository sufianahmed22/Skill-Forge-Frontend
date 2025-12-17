import React from "react";
import { FaEdit, FaDollarSign, FaChartBar, FaUsers, FaChalkboardTeacher, FaProjectDiagram } from "react-icons/fa";

const Sidebar = ({ activeView, setActiveView }) => {
  const links = [
    { key: "editCourse", label: "Edit Course", icon: <FaEdit /> },
    { key: "earnings", label: "Earnings", icon: <FaDollarSign /> },
    { key: "stats", label: "Course Stats", icon: <FaChartBar /> },
    { key: "userActivity", label: "User Activity", icon: <FaUsers /> },
    { key: "instructors", label: "Instructors", icon: <FaChalkboardTeacher /> },
    { key: "finalProjects", label: "Final Projects", icon: <FaProjectDiagram /> },
  ];
  

  return (
    <div className="w-64 bg-white min-h-screen p-6 flex flex-col gap-4 shadow-lg border-r border-gray-200">
      <h2 className="text-2xl font-bold text-purple-600 mb-6 text-center">Admin Panel</h2>
      {links.map((link) => {
        const isActive = activeView === link.key;
        return (
          <button
            key={link.key}
            onClick={() => setActiveView(link.key)}
            className={`group flex items-center gap-4 px-5 py-3 rounded-2xl transition-all duration-300 relative overflow-hidden
              ${isActive
                ? "bg-purple-700 text-white font-semibold"
                : "border border-purple-200 shadow-sm text-gray-700 hover:bg-purple-50 hover:text-purple-700 hover:border-purple-300"
              }`}
          >
            <span className={`text-xl transition-transform duration-300 ${isActive ? "text-white" : "text-gray-500 group-hover:text-purple-700"}`}>
              {link.icon}
            </span>
            <span className="flex-1 text-left">{link.label}</span>
          </button>
        );
      })}
    </div>
  );
};

export default Sidebar;