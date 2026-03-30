/**
 * ProtectedRoute Component
 * A wrapper to handle authentication logic for private routes.
 * 
 * Logic:
 * 1. Checks for a valid 'token' in LocalStorage.
 * 2. If present, renders the requested component.
 * 3. If missing, redirects the user to the Login page.
 */

import React from 'react';
import { Navigate } from 'react-router-dom';

const ProtectedRoute = ({ children }) => {
  const token = localStorage.getItem('token');
  const user = localStorage.getItem('user');

  // If no authentication data exists, bounce to login
  if (!token || !user) {
    return <Navigate to="/login" replace />;
  }

  // Otherwise, allow access to the protected content
  return children;
};

export default ProtectedRoute;
