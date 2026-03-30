/**
 * Auth Routes
 * Defines the public endpoints for user authentication.
 * 
 * Note: This module is exported as a function that accepts 'io' and 'emailToSocket' map.
 * This allows the controllers to communicate with the frontend in real-time without
 * introducing circular dependencies.
 */

const express = require('express');
const router = express.Router();
const authController = require('../controllers/auth.controller');

module.exports = (io, emailToSocket) => {
  // User registration
  router.post('/signup', (req, res) => authController.signup(req, res));
  
  // High-priority: Handle OTP verification logic
  // Passes down Socket.io context to enable real-time UI updates upon success
  router.post('/verify', (req, res) => authController.verify(req, res, io, emailToSocket));
  
  // Core: Standard User Login (Session initiation)
  router.post('/login', (req, res) => authController.login(req, res));

  // Utility: Resend verification code
  router.post('/resend-otp', (req, res) => authController.resendOTP(req, res));

  return router;
};


