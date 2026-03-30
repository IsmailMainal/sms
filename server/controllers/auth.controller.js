const bcrypt = require('bcryptjs');
const jwt = require('jsonwebtoken');
const { User } = require('../db');
const notificationService = require('../services/notification.service');

// Secret key for JWT signing - ensures token integrity
const JWT_SECRET = process.env.JWT_SECRET || 'your_super_secret_key';

/**
 * Utility to generate a 6-digit numeric OTP.
 * Used for email verification during signup.
 */
const generateOTP = () => Math.floor(100000 + Math.random() * 900000).toString();

class AuthController {
  /**
   * User Signup Handler
   * 1. Validates input.
   * 2. Checks if email is already registered.
   * 3. Hashes password for secure storage.
   * 4. Generates and stores a temporary OTP.
   * 5. Sends OTP via notification service (Email/SMS).
   */
  async signup(req, res) {
    const { email, password } = req.body;
    if (!email || !password) return res.status(400).json({ message: 'Email and password required' });

    try {
      // Prevent duplicate accounts
      const existingUser = await User.findOne({ where: { email } });
      if (existingUser) return res.status(400).json({ message: 'Email already exists' });

      // Hash password using bcrypt
      const hashedPassword = await bcrypt.hash(password, 10);
      
      // Setup OTP with 10-minute validity
      const otp = generateOTP();
      const otpExpiry = Date.now() + 10 * 60 * 1000;

      await User.create({
        email,
        password: hashedPassword,
        otp,
        otp_expiry: otpExpiry,
      });

      // Send Verification Notification (Email + SMS Mock)
      // This is an asynchronous process to avoid blocking the response
      await notificationService.send(email, { email: true, sms: true, otp });

      res.status(201).json({ message: 'User created. Please verify your email.', email });
    } catch (err) {
      console.error('Signup error:', err);
      res.status(500).json({ message: 'Server error during signup' });
    }
  }

  /**
   * Email Verification Handler
   * 1. Validates OTP against the database for the given email.
   * 2. Checks for OTP expiration.
   * 3. Marks the user as verified.
   * 4. Communicates success back to the frontend in real-time via Socket.io.
   */
  async verify(req, res, io, emailToSocket) {
    const { email, otp } = req.body;
    if (!email || !otp) return res.status(400).json({ message: 'Email and OTP required' });

    try {
      const user = await User.findOne({ where: { email } });
      if (!user) return res.status(400).json({ message: 'User not found' });

      // Verify OTP and Expiration
      if (user.otp !== otp) return res.status(400).json({ message: 'Invalid OTP' });
      if (user.otp_expiry < Date.now()) return res.status(400).json({ message: 'OTP expired' });

      // Clear OTP and mark as verified
      user.is_verified = true;
      user.otp = null;
      user.otp_expiry = null;
      await user.save();

      /**
       * Real-time Verification Feedback
       * If the user is currently connected via Socket.io, they are notified instantly.
       * This allows the UI to automatically transition to the login page.
       */
      const socketId = emailToSocket.get(email);
      if (socketId) {
        io.to(socketId).emit('verified', { status: 'success' });
      }

      res.status(200).json({ message: 'Email verified successfully!' });
    } catch (err) {
      console.error('Verification error:', err);
      res.status(500).json({ message: 'Server error during verification' });
    }
  }

  /**
   * User Login Handler
   * 1. Finds user by email.
   * 2. Checks if email is verified.
   * 3. Compares provided password with hashed version in DB.
   * 4. Issues a JWT token for session management.
   */
  async login(req, res) {
    const { email, password } = req.body;
    try {
      const user = await User.findOne({ where: { email } });
      
      // Basic credential validation
      if (!user) return res.status(400).json({ message: 'Invalid credentials' });
      
      // Enforce email verification before allowing access
      if (!user.is_verified) return res.status(403).json({ message: 'Email not verified' });

      // Compare passwords
      const isMatch = await bcrypt.compare(password, user.password);
      if (!isMatch) return res.status(400).json({ message: 'Invalid credentials' });

      /**
       * JWT Token Generation
       * Includes user identity (id, email) but NOT the password.
       * Expires in 1 hour.
       */
      const token = jwt.sign({ id: user.id, email: user.email }, JWT_SECRET, { expiresIn: '1h' });
      
      res.json({ 
        token, 
        user: { id: user.id, email: user.email } 
      });
    } catch (err) {
      console.error('Login error:', err);
      res.status(500).json({ message: 'Server error during login' });
    }
  }

  /**
   * Resend OTP Handler
   * 1. Finds user by email.
   * 2. Generates a fresh OTP.
   * 3. Sends notification.
   */
  async resendOTP(req, res) {
    const { email } = req.body;
    if (!email) return res.status(400).json({ message: 'Email required' });

    try {
      const user = await User.findOne({ where: { email } });
      if (!user) return res.status(404).json({ message: 'Account not found' });
      if (user.is_verified) return res.status(400).json({ message: 'Account already verified' });

      // Generate new OTP and update expiry (10 mins)
      const otp = generateOTP();
      const otpExpiry = Date.now() + 10 * 60 * 1000;

      user.otp = otp;
      user.otp_expiry = otpExpiry;
      await user.save();

      // Dispatch notification
      await notificationService.send(email, { email: true, otp });

      res.status(200).json({ message: 'A new verification code has been sent to your email.' });
    } catch (err) {
      console.error('Resend OTP error:', err);
      res.status(500).json({ message: 'Server error during OTP resend' });
    }
  }
}

module.exports = new AuthController();


