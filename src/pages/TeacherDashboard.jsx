import React, { useState, useEffect } from "react";
import { useDispatch } from "react-redux";
import { FaEdit, FaDollarSign, FaWallet, FaClipboardCheck } from "react-icons/fa";
import { fetchMyCourses } from "../redux/slices/coursesSlice";

import Sidebar from "../components/admin/Sidebar";
import Earnings from "../components/admin/Earnings";
import EditCourse from "../components/admin/EditCourse";
import TeacherPayouts from "../components/teacher/TeacherPayouts";
import TeacherSubmissions from "../components/teacher/TeacherSubmissions";
import Header from "../components/Header";
import Footer from "../components/Footer";
import Seo from "../components/Seo";

const TEACHER_LINKS = [
  { key: "editCourse", label: "My Course", icon: <FaEdit /> },
  { key: "submissions", label: "Submissions", icon: <FaClipboardCheck /> },
  { key: "earnings", label: "Earnings", icon: <FaDollarSign /> },
  { key: "payouts", label: "Payouts", icon: <FaWallet /> },
];

// Mirrors AdminDashboard's layout, but scoped to one teacher: EditCourse
// and Earnings are the same components the superadmin used to use — they
// both just read state.courses.courses, which fetchMyCourses populates
// with only this teacher's own course(s) instead of the whole catalog.
// This is also where final-project submissions are graded now — that
// used to be a platform-wide superadmin tool, but grading is content
// work, so it moved here, scoped to the teacher's own course.
const TeacherDashboard = () => {
  const dispatch = useDispatch();
  const [activeView, setActiveView] = useState("editCourse");

  useEffect(() => {
    dispatch(fetchMyCourses());
  }, [dispatch]);

  return (
    <>
      <Seo title="Teacher Dashboard" path="/teacher" noIndex />
      <Header />
      <div className="flex">
        <Sidebar
          activeView={activeView}
          setActiveView={setActiveView}
          links={TEACHER_LINKS}
          panelTitle="Teacher Panel"
        />

        <main className="flex-1 p-6 bg-ink min-h-screen text-spark">
          {activeView === "editCourse" && <EditCourse />}
          {activeView === "submissions" && <TeacherSubmissions />}
          {activeView === "earnings" && <Earnings />}
          {activeView === "payouts" && <TeacherPayouts />}
        </main>
      </div>
      <Footer />
    </>
  );
};

export default TeacherDashboard;
