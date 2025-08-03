import React from 'react';
import { Navigate, useLocation } from 'react-router-dom';
import { useApp } from '../context/AppContext';
import { authService } from '../utils/auth';

const ProtectedRoute = ({ children }) => {
  const { isAuthenticated, user } = useApp();
  const location = useLocation();

  // Check if user is authenticated
  if (!isAuthenticated || !user) {
    // Redirect to login with the current location as the redirect path
    return <Navigate to="/login" state={{ from: location }} replace />;
  }

  // Check if token is still valid
  const token = authService.getStoredToken();
  if (!token || !authService.validateToken(token)) {
    // Token is invalid, redirect to login
    return <Navigate to="/login" state={{ from: location }} replace />;
  }

  return children;
};

export default ProtectedRoute; 