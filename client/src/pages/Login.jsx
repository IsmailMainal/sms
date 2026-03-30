/**
 * Login Component
 * Provides a user interface for existing users to authenticate.
 * Features:
 * - Managed form state for Email and Password.
 * - Loading states during API requests.
 * - Error handling for invalid credentials or server issues.
 * - Success redirection to Dashboard.
 */

import React, { useState } from 'react';
import axios from 'axios';
import { useNavigate } from 'react-router-dom';
import { Mail, Lock, LogIn } from 'lucide-react';

function Login() {
  // Local state for form inputs and feedback
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');
  
  // Navigation hook for programmatic routing
  const navigate = useNavigate();

  /**
   * handleLogin
   * Submits the user credentials to the backend.
   * On success: Stores the JWT and user profile in LocalStorage.
   * On failure: Displays a user-friendly error message.
   */
  const handleLogin = async (e) => {
    e.preventDefault(); // Prevent standard form reload
    setLoading(true);
    setError('');

    try {
      /**
       * Send Login Request
       * Note: Ensure your Axios base URL or Proxy is set correctly in development.
       */
      const res = await axios.post('/api/auth/login', { email, password });

      // Persist session tokens for future authenticated requests
      localStorage.setItem('token', res.data.token);
      localStorage.setItem('user', JSON.stringify(res.data.user));

      // Successfully authenticated! Direct to protected route.
      navigate('/dashboard');
    } catch (err) {
      /**
       * Error Handling
       * Gracefully handles 401 (Unauthorized), 403 (Unverified), or 500 (Server Error).
       */
      setError(err.response?.data?.message || 'Invalid credentials');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="glass-card">
      <div style={{ textAlign: 'center' }}>
        <div className="success-icon" style={{ background: 'rgba(236, 72, 153, 0.1)', color: '#ec4899' }}>
          <LogIn size={32} />
        </div>
        <h1>Welcome Back</h1>
        <p className="subtitle">Sign in to your account</p>
      </div>

      <form onSubmit={handleLogin}>
        {/* Email Input Field */}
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

        {/* Password Input Field */}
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

        {/* Feedback Message (Error) */}
        {error && (
          <p style={{ color: '#ef4444', fontSize: '0.85rem', marginBottom: '1rem', textAlign: 'center' }}>
            {error}
          </p>
        )}

        {/* Submit Button with Loading Indicator */}
        <button type="submit" className="primary-btn" disabled={loading}>
          {loading ? (
            <>
              <span className="loading-spinner"></span> 
              Signing in...
            </>
          ) : (
            'Sign In'
          )
          }
        </button>
      </form>

      {/* Navigation link to Account Registration */}
      <div className="footer-link">
        New here? <span onClick={() => navigate('/signup')}>Create Account</span>
      </div>
    </div>
  );
}

export default Login;

