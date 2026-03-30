/**
 * Verify Component
 * Handles the OTP (One-Time Password) verification flow.
 * 
 * Features:
 * - Real-time verification via Socket.io (no need to click verify if the server pings success).
 * - Automatic submission when 6 digits are typed.
 * - Resend OTP functionality.
 */

import React, { useState, useEffect } from 'react';
import axios from 'axios';
import { useNavigate } from 'react-router-dom';
import { Mail, CheckCircle, ShieldCheck } from 'lucide-react';
import { io } from 'socket.io-client';

// Initialize socket connection to the backend
const socket = io('http://localhost:5000');

function Verify({ email }) {
  const [otp, setOtp] = useState('');
  const [loading, setLoading] = useState(false);
  const [resending, setResending] = useState(false);
  const [error, setError] = useState('');
  const [successMsg, setSuccessMsg] = useState('');
  const [isVerified, setIsVerified] = useState(false);
  
  const navigate = useNavigate();

  /**
   * Effect: Socket & Redirection Logic
   * 1. Protects the page - redirects to signup if email is missing.
   * 2. Registers the user's email with the socket server.
   * 3. Listens for the 'verified' event for real-time account activation.
   */
  useEffect(() => {
    if (!email) {
      navigate('/signup');
      return;
    }

    // Register email with socket for real-time verification tracking
    socket.emit('register_email', email);

    // Watch for server-side verification confirmation
    socket.on('verified', (data) => {
      console.log('Real-time verification received!', data);
      setIsVerified(true);
      setTimeout(() => navigate('/login'), 2000);
    });

    return () => {
      socket.off('verified');
    };
  }, [email, navigate]);

  /**
   * handleVerify
   * Manual submission of the OTP to the API.
   */
  const handleVerify = async (otpToVerify = otp) => {
    if (loading || isVerified) return;
    setLoading(true);
    setError('');
    setSuccessMsg('');
    
    try {
      await axios.post('/api/auth/verify', { email, otp: otpToVerify });
      setIsVerified(true);
      setTimeout(() => navigate('/login'), 2000);
    } catch (err) {
      setError(err.response?.data?.message || 'Invalid OTP');
    } finally {
      setLoading(false);
    }
  };

  /**
   * handleResend
   * Requests a fresh OTP for the user via the backend.
   */
  const handleResend = async () => {
    if (resending || isVerified) return;
    setResending(true);
    setError('');
    setSuccessMsg('');
    
    try {
      const res = await axios.post('/api/auth/resend-otp', { email });
      setSuccessMsg(res.data.message);
    } catch (err) {
      setError(err.response?.data?.message || 'Failed to resend OTP');
    } finally {
      setResending(false);
    }
  };

  /**
   * UI Event Handler for OTP Input
   * Automatically triggers verification once 6 digits are provided.
   */
  const handleOtpChange = (e) => {
    const val = e.target.value.replace(/[^0-9]/g, ''); // Ensure only numbers
    setOtp(val);
    if (val.length === 6) {
      handleVerify(val);
    }
  };

  // Success View: User has been verified
  if (isVerified) {
    return (
      <div className="glass-card" style={{ textAlign: 'center' }}>
        <div className="success-icon">
          <CheckCircle size={48} />
        </div>
        <h1>Email Verified!</h1>
        <p className="subtitle">Your account is now ready. Redirecting to login...</p>
      </div>
    );
  }

  // Active View: OTP Input Screen
  return (
    <div className="glass-card">
      <div style={{ textAlign: 'center' }}>
        <div className="success-icon" style={{ background: 'rgba(168, 85, 247, 0.1)', color: '#a855f7' }}>
          <ShieldCheck size={32} />
        </div>
        <h1>Verify Email</h1>
        <p className="subtitle">We've sent a 6-digit code to <strong>{email}</strong></p>
      </div>

      <form onSubmit={(e) => { e.preventDefault(); handleVerify(); }}>
        <div className="input-group">
          <label>6-Digit Code</label>
          <input
            type="text"
            placeholder="000000"
            maxLength="6"
            value={otp}
            onChange={handleOtpChange}
            style={{ 
              textAlign: 'center', 
              letterSpacing: '8px', 
              fontSize: '1.5rem', 
              fontWeight: 'bold',
              color: 'var(--primary)'
            }}
            required
            autoFocus
          />
        </div>

        {/* Status Messages */}
        {error && <p style={{ color: '#ef4444', fontSize: '0.85rem', marginBottom: '1rem', textAlign: 'center' }}>{error}</p>}
        {successMsg && <p style={{ color: '#22c55e', fontSize: '0.85rem', marginBottom: '1rem', textAlign: 'center' }}>{successMsg}</p>}

        {/* Action Button */}
        <button type="submit" className="primary-btn" disabled={loading || resending}>
          {loading ? (
            <>
              <span className="loading-spinner"></span> 
              Verifying...
            </>
          ) : (
            'Verify Now'
          )}
        </button>
      </form>

      {/* Secondary Actions */}
      <div className="footer-link">
        Didn't get the code?{' '}
        <span 
          onClick={handleResend} 
          style={{ opacity: resending ? 0.5 : 1, cursor: resending ? 'not-allowed' : 'pointer', fontWeight: 600, color: 'var(--primary)' }}
        >
          {resending ? 'Sending...' : 'Resend Code'}
        </span>
      </div>
    </div>
  );
}

export default Verify;

