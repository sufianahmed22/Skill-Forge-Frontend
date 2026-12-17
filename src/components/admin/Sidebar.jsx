import React from "react";
import { FaTachometerAlt, FaBook, FaDollarSign, FaChartBar, FaUsers, FaUserFriends } from "react-icons/fa";

// Superadmin's dashboard: platform oversight + takedown power, no course
// content editing (that's the owning teacher's job — see
// pages/TeacherDashboard.jsx and middleware/auth.js's courseOwnerAuth).
const DEFAULT_LINKS = [
  { key: "dashboard", label: "Dashboard", icon: <FaTachometerAlt /> },
  { key: "courses", label: "Courses", icon: <FaBook /> },
  { key: "earnings", label: "Earnings", icon: <FaDollarSign /> },
  { key: "stats", label: "Course Stats", icon: <FaChartBar /> },
  { key: "userActivity", label: "User Activity", icon: <FaUsers /> },
  { key: "developers", label: "Meet the Team", icon: <FaUserFriends /> },
];

// links/panelTitle are optional so this is backwards-compatible with
// AdminDashboard (which doesn't pass them) while letting TeacherDashboard
// show a smaller, teacher-relevant set of links under its own title.
const Sidebar = ({ activeView, setActiveView, links = DEFAULT_LINKS, panelTitle = "Admin Panel" }) => {
  return (
    <div className="w-64 bg-panel min-h-screen p-6 flex flex-col gap-4 shadow-lg border-r border-line">
      <h2 className="text-2xl font-bold text-ember-hot mb-6 text-center">{panelTitle}</h2>
      {links.map((link) => {
        const isActive = activeView === link.key;
        return (
          <button
            key={link.key}
            onClick={() => setActiveView(link.key)}
            className={`group flex items-center gap-4 px-5 py-3 rounded-2xl transition-all duration-300 relative overflow-hidden
              ${isActive
                ? "bg-ember-core-dim text-spark font-semibold"
                : "border border-line shadow-sm text-steel hover:bg-ember-core/10 hover:text-ember-hot hover:border-ember-core/40"
              }`}
          >
            <span className={`text-xl transition-transform duration-300 ${isActive ? "text-spark" : "text-steel-dim group-hover:text-ember-hot"}`}>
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
