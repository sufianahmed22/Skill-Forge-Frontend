import React, { useState, useEffect } from "react";
import { useDispatch, useSelector } from "react-redux";
import { fetchCourses } from "../redux/slices/coursesSlice";

import Sidebar from "../components/admin/Sidebar";
import Earnings from "../components/admin/Earnings";
import Instructors from "../components/admin/Instructors";
import CourseStats from "../components/admin/CourseStats";
import EditCourse from "../components/admin/EditCourse";
import Header from "../components/Header";
import Footer from "../components/Footer";
import FinalProjectsAdmin from "../components/admin/FinalProjectsAdmin";

const AdminDashboard = () => {
  const dispatch = useDispatch();
  const courses = useSelector((state) => state.courses.allCourses || []);
  const [activeView, setActiveView] = useState("editCourse"); // default view
  const [selectedCourseId, setSelectedCourseId] = useState(null);

  // Fetch courses on mount
  useEffect(() => {
    dispatch(fetchCourses());
  }, [dispatch]);

  // Set first course as default selected
  useEffect(() => {
    if (courses.length && !selectedCourseId) {
      setSelectedCourseId(courses[0]._id);
    }
  }, [courses, selectedCourseId]);

  return (
    <>
      <Header />
      <div className="flex">
        <Sidebar activeView={activeView} setActiveView={setActiveView} />

        <main className="flex-1 p-6 bg-white min-h-screen text-black">
          {activeView === "editCourse" && <EditCourse />}
          {activeView === "earnings" && <Earnings />}
          {activeView === "userActivity" && (
            <div>User Activity Coming Soon</div>
          )}
          {activeView === "stats" && <CourseStats />}
          {activeView === "instructors" && <Instructors />}
          {activeView === "finalProjects" && <FinalProjectsAdmin />}
        </main>
      </div>
      <Footer />
    </>
  );
};

export default AdminDashboard;
