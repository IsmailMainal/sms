/**
 * Signup Component
 * Handles new user registration.
 * 
 * Flow:
 * 1. User enters Email and Password.
 * 2. Backend creates unverified account and sends OTP.
 * 3. User is redirected to /verify to complete activation.
 */

/**
 * Verify Component
 * Handles the OTP (One-Time Password) verification flow.
 * 
 * Features:
 * - Real-time verification via Socket.io (no need to click verify if the server pings success).
 * - Automatic submission when 6 digits are typed.
 * - Resend OTP functionality.
 */

import React, { useState } from 'react';
import axios from 'axios';
import { useNavigate } from 'react-router-dom';
import { Mail, Lock, UserPlus } from 'lucide-react';

function Signup({ setStoredEmail }) {
  // Form state
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');
  
  const navigate = useNavigate();

  /**
   * handleSignup
   * Submits registration data to the server.
   * Stores the email in App-level state for the subsequent verification step.
   */
  const handleSignup = async (e) => {
    e.preventDefault();
    setLoading(true);
    setError('');
    
    try {
      const res = await axios.post('/api/auth/signup', { email, password });
      
      // Save email for the /verify page to use
      setStoredEmail(email);
      
      // Move to verification OTP screen
      navigate('/verify');
    } catch (err) {
      setError(err.response?.data?.message || 'Something went wrong');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="glass-card">
      <div style={{ textAlign: 'center' }}>
        <div className="success-icon" style={{ background: 'rgba(99, 102, 241, 0.1)', color: '#6366f1' }}>
          <UserPlus size={32} />
        </div>
        <h1>Create Account</h1>
        <p className="subtitle">Join us to start your journey</p>
      </div>

      <form onSubmit={handleSignup}>
        {/* Email Input */}
        <div className="input-group">
          <label>
            <Mail size={14} style={{ verticalAlign: 'middle', marginRight: '4px' }} /> 
            Email Address
          </label>
          <input
            type="email"
            placeholder="name@company.com"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            required
          />
        </div>

        {/* Password Input */}
        <div className="input-group">
          <label>
            <Lock size={14} style={{ verticalAlign: 'middle', marginRight: '4px' }} /> 
            Password
          </label>
          <input
            type="password"
            placeholder="••••••••"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            required
          />
        </div>

        {/* Feedback Message */}
        {error && (
          <p style={{ color: '#ef4444', fontSize: '0.85rem', marginBottom: '1rem', textAlign: 'center' }}>
            {error}
          </p>
        )}

        {/* Submit Button */}
        <button type="submit" className="primary-btn" disabled={loading}>
          {loading ? (
            <>
              <span className="loading-spinner"></span> 
              Creating...
            </>
          ) : (
            'Sign Up'
          )}
        </button>
      </form>

      {/* Navigation Footer */}
      <div className="footer-link">
        Already have an account? <span onClick={() => navigate('/login')}>Sign In</span>
      </div>
    </div>
  );
}

export default Signup;

