// src/ProtectedRoute.js
import React from "react";
import { Navigate } from "react-router-dom";

export default function ProtectedRoute({ children }) {
  const token = localStorage.getItem("token"); // check token from login

  if (!token) {
    // if no token, redirect to login
    return <Navigate to="/login" replace />;
  }

  return children;
}
