import React, { Suspense, lazy } from "react";
import { Routes, Route } from "react-router-dom";
import { Provider } from "react-redux";
import store from "./redux/store";
import { ToastContainer } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";

import PrivateRoute from "./components/PrivateRoute";
import AdminRoute from "./components/AdminRoute";
import TeacherRoute from "./components/TeacherRoute";
import PageViewTracker from "./components/PageViewTracker";

// Route-level code splitting: each page ships as its own chunk and is only
// downloaded when a visitor navigates there, instead of one ~780KB bundle
// up front. Admin/Student dashboards (by far the heaviest pages — the
// course editor alone is 1000+ lines) benefit the most, since most public
// visitors never load them at all.
const Home = lazy(() => import("./pages/Home"));
const Login = lazy(() => import("./pages/Login"));
const Signup = lazy(() => import("./pages/Signup"));
const AllCourses = lazy(() => import("./pages/AllCourses"));
const CourseDetails = lazy(() => import("./pages/CourseDetails"));
const AdminDashboard = lazy(() => import("./pages/AdminDashboard"));
const TeacherDashboard = lazy(() => import("./pages/TeacherDashboard"));
const StudentDashboard = lazy(() => import("./pages/StudentDashboard"));
const Billing = lazy(() => import("./pages/Billing"));
const Pricing = lazy(() => import("./pages/Pricing"));
const PaymentSuccess = lazy(() => import("./pages/PaymentSuccess"));
const PaymentCancel = lazy(() => import("./pages/PaymentCancel"));
const NotFound = lazy(() => import("./pages/NotFound"));
const About = lazy(() => import("./pages/About"));
const Privacy = lazy(() => import("./pages/Privacy"));
const Terms = lazy(() => import("./pages/Terms"));
const RefundPolicy = lazy(() => import("./pages/RefundPolicy"));

// Shown briefly while a route's chunk downloads. Matches the site's dark
// theme so switching pages never flashes a white screen.
const RouteFallback = () => (
  <div className="min-h-screen bg-ink flex items-center justify-center">
    <div className="w-8 h-8 border-2 border-line border-t-ember-core rounded-full animate-spin" />
  </div>
);

const App = () => (
  <Provider store={store}>
    <>
      <PageViewTracker />
      <Suspense fallback={<RouteFallback />}>
        <Routes>
          {/* Public Routes */}
          <Route path="/" element={<Home />} />
          <Route path="/login" element={<Login />} />
          <Route path="/signup" element={<Signup />} />
          <Route path="/courses" element={<AllCourses />} />
          <Route path="/courses/:category" element={<CourseDetails />} />
          <Route path="/about" element={<About />} />
          <Route path="/privacy" element={<Privacy />} />
          <Route path="/terms" element={<Terms />} />
          <Route path="/refund-policy" element={<RefundPolicy />} />

          {/* Protected Admin Route */}
          <Route
            path="/admin"
            element={
              <AdminRoute>
                <AdminDashboard />
              </AdminRoute>
            }
          />

          {/* Protected Teacher Dashboard */}
          <Route
            path="/teacher"
            element={
              <TeacherRoute>
                <TeacherDashboard />
              </TeacherRoute>
            }
          />

          {/* Protected Student Dashboard — a bare /student (no course
              picked yet, e.g. straight after login) and /student/:courseName
              (deep-linked into one course, e.g. from Billing.jsx after a
              purchase) both render the same component; StudentDashboard
              itself fetches all purchased courses regardless of the param. */}
          <Route
            path="/student"
            element={
              <PrivateRoute>
                <StudentDashboard />
              </PrivateRoute>
            }
          />
          <Route
            path="/student/:courseName"
            element={
              <PrivateRoute>
                <StudentDashboard />
              </PrivateRoute>
            }
          />

          {/* Protected Billing Pages */}
          <Route
            path="/billing/:category"
            element={
              <PrivateRoute>
                <Billing />
              </PrivateRoute>
            }
          />

          {/* Pricing / subscription plans */}
          <Route path="/pricing" element={<Pricing />} />
          <Route path="/subscribe" element={<Pricing />} />

          {/* Stripe Checkout redirect targets */}
          <Route path="/payment/success" element={<PaymentSuccess />} />
          <Route path="/payment/cancel" element={<PaymentCancel />} />

          {/* Catch-all: anything else is a real 404, not a silent blank page */}
          <Route path="*" element={<NotFound />} />
        </Routes>
      </Suspense>
      <ToastContainer position="top-right" autoClose={3000} />
    </>
  </Provider>
);

export default App;
