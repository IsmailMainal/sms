/**
 * Main Application Component
 * Configures the React Router and Global State.
 */

import React, { useState } from 'react';
import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom';
import Signup from './pages/Signup';
import Verify from './pages/Verify';
import Login from './pages/Login';
import Dashboard from './pages/Dashboard';
import EmailCenter from './pages/EmailCenter';
import ProtectedRoute from './components/ProtectedRoute';

function App() {
  /**
   * Temporary state to store email between Signup and Verification screens.
   * This avoids re-prompting the user for their email during the OTP phase.
   */
  const [userEmail, setUserEmail] = useState('');

  return (
    <Router>
      <Routes>
        {/* Public Routes */}
        <Route path="/signup" element={<Signup setStoredEmail={setUserEmail} />} />
        <Route path="/verify" element={<Verify email={userEmail} />} />
        <Route path="/login" element={<Login />} />

        {/* Protected Routes - Access requires a valid user token */}
        <Route 
          path="/dashboard" 
          element={
            <ProtectedRoute>
              <Dashboard />
            </ProtectedRoute>
          } 
        />
        <Route 
          path="/email" 
          element={
            <ProtectedRoute>
              <EmailCenter />
            </ProtectedRoute>
          } 
        />

        {/* Fallback - Redirect unknown paths to Signup */}
        <Route path="*" element={<Navigate to="/signup" />} />
      </Routes>
    </Router>
  );
}

export default App;

