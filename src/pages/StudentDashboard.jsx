import React, { useState, useEffect } from "react";
import API from "../api"; // your api.js with token included
import Header from "../components/Header";
import Footer from "../components/Footer";
import Sidebar from "../components/student/dashboard/Sidebar";
import CourseSection from "../components/student/dashboard/CourseSection";
import RightSidebar from "../components/student/dashboard/RightSidebar";
import ChatButton from "../components/student/dashboard/ChatButton";
import VideoPlayer from "../components/student/view/VideoPlayer";
import PDFViewer from "../components/student/view/PDFViewer";
import LabViewer from "../components/student/view/LabViewer";
import QuizViewer from "../components/student/view/QuizViewer";
import Grades from "../components/student/dashboard/Grades";
import Notes from "../components/student/dashboard/Notes";
import Messages from "../components/student/dashboard/Messages";
import DiscussionForums from "../components/student/dashboard/DiscussionForums";
import CourseInfo from "../components/student/dashboard/CourseInfo";
import Resources from "../components/student/dashboard/Resources";
import FinalProject from "../components/student/dashboard/FinalProject";
import Seo from "../components/Seo";

const StudentDashboard = () => {
  // studentCourses stays as array of objects from API
  const [studentCourses, setStudentCourses] = useState([]);
  const [loading, setLoading] = useState(true);
  // selectedCourse stores the title
  const [selectedCourse, setSelectedCourse] = useState("");
  const [expandedSections, setExpandedSections] = useState({ 0: true });
  const [activeView, setActiveView] = useState("Course");
  const [activeIndex, setActiveIndex] = useState(null);
  const [selectedModuleIndex, setSelectedModuleIndex] = useState(0);
  // ✅ NEW: Track completed content indices per module
  const [completedContents, setCompletedContents] = useState({});
  // ✅ NEW: Refresh key for real-time updates (e.g., after quiz submit)
  const [refreshKey, setRefreshKey] = useState(0);
  // ✅ NEW: Track if current content is ready for next (e.g., video ended, PDF scrolled to bottom)
  const [readyForNext, setReadyForNext] = useState(false);

  // Fetch purchased courses from backend
  useEffect(() => {
    const fetchCourses = async () => {
      try {
        setLoading(true);
        const res = await API.get("/courses/purchased-courses"); // Or /users if centralized
        console.log("Raw API response:", res.data); // ✅ NEW: Log raw to debug (IDs/titles?)

        let coursesData = Array.isArray(res.data) ? [...res.data] : [];

        // ✅ REINSTATED/ENHANCED WORKAROUND: Handle if backend returns IDs or titles (not full objects)
        if (coursesData.length > 0) {
          const firstItem = coursesData[0];
          const isObjectIdArray = coursesData.every(
            (item) =>
              typeof item === "string" && /^[0-9a-fA-F]{24}$/i.test(item)
          );
          const isTitleArray = coursesData.every(
            (item) =>
              typeof item === "string" &&
              item.length > 0 &&
              !/^[0-9a-fA-F]{24}$/i.test(item)
          );

          if (isObjectIdArray) {
            console.log(
              "Detected ObjectId strings; fetching full courses by ID..."
            );
            const fullPromises = coursesData.map((id) =>
              API.get(`/courses/${id}`)
            );
            const fullRes = await Promise.allSettled(fullPromises);
            coursesData = fullRes
              .filter((result) => result.status === "fulfilled")
              .map((result) => result.value.data)
              .filter((course) => course && course.title); // Filter valid courses with title
            console.log(
              "Fetched full courses by ID:",
              coursesData.map((c) => c?.title)
            );
          } else if (isTitleArray) {
            console.log(
              "Detected title strings; fetching full courses by title..."
            );
            // Fetch all courses + filter (backend doesn't support ?title= query)
            const allRes = await API.get("/courses");
            coursesData = allRes.data.filter((course) =>
              coursesData.includes(course.title)
            );
            console.log(
              "Fetched full courses by title:",
              coursesData.map((c) => c?.title)
            );
          } else if (!firstItem.title) {
            console.warn("Unexpected format: No titles found; using raw data");
          } else {
            console.log("Full objects detected; using as-is");
          }
        }

        if (coursesData.length === 0) {
          console.warn(
            "No valid courses after processing; check backend schema/populate or seeding"
          );
        }

        setStudentCourses(coursesData);

        // Set first course as selected
        if (coursesData.length > 0) {
          const first = coursesData[0].title || "";
          setSelectedCourse(first);
          console.log("Selected first course:", first); // Debug log
        } else {
          console.log("No purchased courses found"); // Debug log
        }
      } catch (err) {
        console.error("Error fetching purchased courses:", err);
        // Optional: Set empty or mock for dev
      } finally {
        setLoading(false);
      }
    };
    fetchCourses();
  }, []);

  // ✅ NEW: Reset readyForNext whenever active content changes (new index/module)
  useEffect(() => {
    if (activeIndex !== null) {
      setReadyForNext(false); // Reset on new content load
    }
  }, [activeIndex, selectedModuleIndex]);

  // Find course by title instead of id
  // currentCourse is the object that matches the selected title
  const currentCourse = studentCourses.find(
    (course) => course.title === selectedCourse
  );
  console.log(
    "Current course found:",
    currentCourse ? currentCourse.title : "None"
  ); // Debug log

  const modules = currentCourse?.modules || [];
  const currentModule = modules[selectedModuleIndex];

  const content = [
    ...(currentModule?.videos?.map((v) => ({ type: "video", ...v })) || []),
    ...(currentModule?.pdfs?.map((p) => ({ type: "pdf", ...p })) || []),
    ...(currentModule?.labs?.map((l) => ({ type: "lab", ...l })) || []),
    ...(currentModule?.quiz ? [{ type: "quiz", ...currentModule.quiz }] : []),
  ];

  const completedModules = modules.filter((m) => m.completed).length || 0;
  const totalModules = modules.length || 0;

  const currentContent =
    activeIndex !== null && content.length > 0 ? content[activeIndex] : null;

  const toggleSection = (index) => {
    setExpandedSections((prev) => ({
      ...prev,
      [index]: !prev[index],
    }));
  };

  // ✅ UPDATED: Mark current content as completed ONLY if ready, then advance
  const goNext = () => {
    if (!readyForNext) {
      // Optional: Show toast/alert "Complete the content first"
      console.log("Cannot advance: Content not ready");
      return;
    }
    if (activeIndex !== null && activeIndex < content.length - 1) {
      // Mark current as completed
      setCompletedContents((prev) => ({
        ...prev,
        [selectedModuleIndex]: new Set([
          ...(prev[selectedModuleIndex] || []),
          activeIndex,
        ]),
      }));
      setActiveIndex(activeIndex + 1);
      // Reset for next content
      setReadyForNext(false);
    }
  };
  const goPrev = () => {
    if (activeIndex !== null && activeIndex > 0) {
      setActiveIndex(activeIndex - 1);
      // Reset ready for previous content (though prev doesn't require completion)
      setReadyForNext(false);
    }
  };

  // ✅ NEW: Function to check if a content index is completed (for current module)
  const isContentCompleted = (idx) => {
    const moduleCompleted = completedContents[selectedModuleIndex] || new Set();
    return moduleCompleted.has(idx);
  };

  // ✅ UPDATED: Helper function to mark quiz as completed and trigger refresh
  const handleQuizSubmit = () => {
    setCompletedContents((prev) => ({
      ...prev,
      [selectedModuleIndex]: new Set([
        ...(prev[selectedModuleIndex] || []),
        activeIndex,
      ]),
    }));
    // Set ready for next after submit (assuming quiz completion enables next)
    setReadyForNext(true);
    // ✅ NEW: Trigger refresh for real-time updates (e.g., grades)
    setRefreshKey((prev) => prev + 1);
  };

  if (loading) return <div className="text-spark p-6">Loading courses...</div>;

  // ✅ SHARED: Render function for main content (used in all cases)
  const renderMainContent = () => (
    <div className="flex-1 p-6 bg-panel overflow-y-auto">
      <div className="max-w-5xl mx-auto space-y-4">
        {/* Course View (existing) */}
        {activeView === "Course" && activeIndex === null && currentModule && (
          <CourseSection
            index={selectedModuleIndex}
            course={currentModule}
            currentCourse={currentCourse}
            completedModules={completedModules}
            totalModules={totalModules}
            expanded={expandedSections[selectedModuleIndex] !== false}
            toggleSection={toggleSection}
            content={content}
            setActiveIndex={setActiveIndex}
            isContentCompleted={isContentCompleted}
          />
        )}

        {/* ✅ NEW: Other Views - NOW IN SHARED RENDER */}
        {activeView === "Final Project" && (
          <FinalProject
            project={currentCourse?.finalProject} // ← pass the final project specific to this course
            currentCourse={currentCourse}
            onBack={() => setActiveView("Course")}
          />
        )}

        {activeView === "Grades" && (
          <Grades
            courseTitle={currentCourse?.title}
            refreshKey={refreshKey}
            setActiveView={setActiveView}
            setSelectedModuleIndex={setSelectedModuleIndex}
            currentCourseId={currentCourse._id}
          />
        )}
        {activeView === "Notes" && <Notes />}
        {activeView === "Messages" && <Messages />}
        {activeView === "Discussion Forums" && <DiscussionForums />}
        {activeView === "Resources" && <Resources course={currentCourse} />}
        {activeView === "Course Info" && <CourseInfo course={currentCourse} />}

        {/* Fallback for unmatched views */}
        {activeView !== "Course" &&
          ![
            "Grades",
            "Notes",
            "Messages",
            "Discussion Forums",
            "Resources",
            "Course Info",
          ].includes(activeView) && (
            <div className="text-spark text-center py-8">
              View coming soon...
            </div>
          )}

        {/* Content Viewers (existing - keep after conditionals to avoid overlap) */}
        {currentContent?.type === "video" && (
          <VideoPlayer
            video={currentContent}
            onClose={() => setActiveIndex(null)}
            onNext={goNext} // Viewer calls this; it checks readyForNext internally
            onPrev={goPrev}
            readyForNext={readyForNext} // ✅ UPDATED: Pass state down for button enabling
            onReadyForNext={setReadyForNext} // ✅ NEW: Pass callback - VideoPlayer calls this(true) on end/progress=1
          />
        )}
        {currentContent?.type === "pdf" && (
          <PDFViewer
            fileUrl={currentContent.src}
            label={currentContent.label || "PDF"}
            onClose={() => setActiveIndex(null)}
            onNext={goNext} // Viewer calls this; it checks readyForNext internally
            onPrev={goPrev}
            readyForNext={readyForNext} // ✅ UPDATED: Pass state down for button enabling
            onReadyForNext={setReadyForNext} // ✅ NEW: Pass callback - PDFViewer calls this(true) when scrolled to bottom
          />
        )}
        {currentContent?.type === "lab" && (
          <LabViewer
            lab={currentContent}
            onClose={() => setActiveIndex(null)}
            onNext={goNext}
            onPrev={goPrev}
            readyForNext={readyForNext} // NEW: Pass for button state
            onReadyForNext={setReadyForNext} // NEW: Auto-enables after load
          />
        )}
        {currentContent?.type === "quiz" && (
          <QuizViewer
            quiz={currentContent}
            courseId={currentCourse._id}
            moduleIndex={selectedModuleIndex}
            onClose={() => setActiveIndex(null)}
            onPrev={goPrev}
            onQuizSubmit={handleQuizSubmit} // This sets readyForNext=true internally
          />
        )}
      </div>
    </div>
  );

  // Fallback if no courses
  if (studentCourses.length === 0) {
    return (
      <>
        <Seo title="Student Dashboard" path="/student" noIndex />
        <Header />
        <div className="min-h-screen bg-ink text-spark flex">
          <Sidebar
            selectedCourse={selectedCourse}
            setSelectedCourse={setSelectedCourse}
            currentCourse={currentCourse}
            setActiveView={setActiveView}
            activeView={activeView}
            selectedModuleIndex={selectedModuleIndex}
            setSelectedModuleIndex={setSelectedModuleIndex}
            studentCourses={studentCourses}
          />
          {renderMainContent()}{" "}
          {/* ✅ Use shared render - but override with message below */}
          <div className="flex-1 p-6 bg-panel overflow-y-auto flex items-center justify-center z-10 absolute inset-0">
            {" "}
            {/* Overlay message */}
            <div className="text-center">
              <h2 className="text-2xl font-semibold text-ember-hot mb-4">
                No Purchased Courses
              </h2>
              <p className="text-steel-dim">
                You haven't purchased any courses yet. Browse our catalog to get
                started!
              </p>
            </div>
          </div>
          <RightSidebar
            currentCourse={currentCourse}
            completedModules={completedModules}
            totalModules={totalModules}
          />
          <ChatButton />
        </div>
        <Footer />
      </>
    );
  }

  // Fallback if no current course selected
  if (!currentCourse) {
    return (
      <>
        <Seo title="Student Dashboard" path="/student" noIndex />
        <Header />
        <div className="min-h-screen bg-ink text-spark flex">
          <Sidebar
            selectedCourse={selectedCourse}
            setSelectedCourse={setSelectedCourse}
            currentCourse={currentCourse}
            setActiveView={setActiveView}
            activeView={activeView}
            selectedModuleIndex={selectedModuleIndex}
            setSelectedModuleIndex={setSelectedModuleIndex}
            studentCourses={studentCourses}
          />
          {renderMainContent()}{" "}
          {/* ✅ Use shared render - but override with message below */}
          <div className="flex-1 p-6 bg-ink overflow-y-auto flex items-center justify-center z-10 absolute inset-0">
            {" "}
            {/* Overlay message */}
            <div className="text-center">
              <h2 className="text-2xl font-semibold text-ember-hot mb-4">
                No Course Selected
              </h2>
              <p className="text-steel-dim">
                Please select a course from the sidebar.
              </p>
            </div>
          </div>
          <RightSidebar
            currentCourse={currentCourse}
            completedModules={completedModules}
            totalModules={totalModules}
          />
          <ChatButton />
        </div>
        <Footer />
      </>
    );
  }

  // ✅ MAIN RETURN: Now uses the shared renderMainContent() for full conditionals
  return (
    <>
      <Seo title="Student Dashboard" path="/student" noIndex />
      <Header />
      <div className="min-h-screen bg-ink text-spark flex">
        <Sidebar
          selectedCourse={selectedCourse}
          setSelectedCourse={setSelectedCourse}
          currentCourse={currentCourse}
          setActiveView={setActiveView}
          activeView={activeView}
          selectedModuleIndex={selectedModuleIndex}
          setSelectedModuleIndex={setSelectedModuleIndex}
          studentCourses={studentCourses}
        />

        {renderMainContent()}

        <RightSidebar
          currentCourse={currentCourse}
          completedModules={completedModules}
          totalModules={totalModules}
        />

        <ChatButton />
      </div>
      <Footer />
    </>
  );
};

export default StudentDashboard;
