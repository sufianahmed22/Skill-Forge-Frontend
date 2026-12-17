// src/components/TeacherRoute.jsx
import React from "react";
import { useSelector } from "react-redux";
import { Navigate } from "react-router-dom";

const TeacherRoute = ({ children }) => {
  const { isAuthenticated, currentUser } = useSelector((state) => state.auth);

  if (!isAuthenticated) return <Navigate to="/login" replace />;
  if (currentUser?.role !== "teacher") return <Navigate to="/" replace />;

  return children;
};

export default TeacherRoute;
