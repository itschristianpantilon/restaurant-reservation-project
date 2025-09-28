import React from "react";
import { Navigate } from "react-router-dom";
import { auth } from "../config/firebase";

const ProtectedRoute = ({ children }) => {
  const user = auth.currentUser; // Check if user is authenticated

  return user ? children : <Navigate to="/login" replace />;
};

export default ProtectedRoute;
