import React, { useState, useEffect } from "react";
import { useDispatch } from "react-redux";
import { fetchCourses } from "../redux/slices/coursesSlice";

import Sidebar from "../components/admin/Sidebar";
import DashboardOverview from "../components/admin/DashboardOverview";
import CoursesAdmin from "../components/admin/CoursesAdmin";
import Earnings from "../components/admin/Earnings";
import CourseStats from "../components/admin/CourseStats";
import Header from "../components/Header";
import Footer from "../components/Footer";
import UserActivity from "../components/admin/UserActivity";
import Developers from "../components/admin/Developers";
import Seo from "../components/Seo";

// Superadmin's dashboard: platform oversight (stats, traffic, users,
// earnings) and course takedown power — no course content editing lives
// here anymore. Editing a course, its quizzes, or its final project is
// exclusively the owning teacher's job (see pages/TeacherDashboard.jsx).
const AdminDashboard = () => {
  const dispatch = useDispatch();
  const [activeView, setActiveView] = useState("dashboard"); // default view

  // Earnings reads state.courses.courses directly, so it still needs this
  // dispatched here even though this dashboard no longer edits courses.
  useEffect(() => {
    dispatch(fetchCourses());
  }, [dispatch]);

  return (
    <>
      <Seo title="Admin Dashboard" path="/admin" noIndex />
      <Header />
      <div className="flex">
        <Sidebar activeView={activeView} setActiveView={setActiveView} />

        <main className="flex-1 p-6 bg-ink min-h-screen text-spark">
          {activeView === "dashboard" && <DashboardOverview />}
          {activeView === "courses" && <CoursesAdmin />}
          {activeView === "earnings" && <Earnings />}
          {activeView === "userActivity" && <UserActivity />}
          {activeView === "stats" && <CourseStats />}
          {activeView === "developers" && <Developers />}
        </main>
      </div>
      <Footer />
    </>
  );
};

export default AdminDashboard;
