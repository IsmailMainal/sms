/**
 * SMS System Server Entry Point
 * Handles Express app initialization, Socket.io for real-time updates,
 * Database connection, and Routing.
 */

require('dotenv').config();
const express = require('express');
const http = require('http');
const { Server } = require('socket.io');
const cors = require('cors');
const { initDB } = require('./db');

// Import modular routers for Auth and Email services
const authRoutes = require('./routes/auth.routes');
const emailRoutes = require('./routes/email.routes');

const app = express();
const server = http.createServer(app);

/**
 * Socket.io Initialization
 * Enables real-time communication between server and client.
 * Used here for:
 * 1. Tracking active users.
 * 2. Notifying clients regarding account verification status.
 */
const io = new Server(server, {
  cors: { origin: '*' } // Allow all origins for development
});

// Middleware setup
app.use(cors()); // Enable Cross-Origin Resource Sharing
app.use(express.json()); // Parse incoming JSON payloads

// Connect to the database and sync models
initDB();

/**
 * Global Server State
 * activeUsers: Counter for connected clients.
 * emailToSocket: Map used to link user emails with their specific socket IDs 
 *               for targeted real-time notifications (like verification success).
 */
let activeUsers = 0;
const emailToSocket = new Map();

io.on('connection', (socket) => {
  activeUsers++;
  io.emit('active_users', activeUsers); // Broadcast count to all clients
  console.log('Client connected:', socket.id, 'Total:', activeUsers);

  /**
   * Used by clients to associate their session with an email address.
   * Enables the server to send private messages to this specific user.
   */
  socket.on('register_email', (email) => {
    emailToSocket.set(email, socket.id);
    console.log(`Registered email ${email} with socket ${socket.id}`);
  });

  socket.on('disconnect', () => {
    activeUsers = Math.max(0, activeUsers - 1);
    io.emit('active_users', activeUsers); // Update all clients on disconnect
    console.log('Client disconnected:', socket.id, 'Total:', activeUsers);
  });
});

/**
 * API Routes
 * /api/auth: Handles User Signup, Login, and Email Verification.
 *            Passes Socket.io instance and ID map to enable real-time signaling.
 * /api/v1/email: Handles generic email dispatch services.
 */
app.use('/api/auth', authRoutes(io, emailToSocket));
app.use('/api/v1/email', emailRoutes);

// Start the server
const PORT = process.env.PORT || 5000;
server.listen(PORT, () => {
  console.log(`Modular Server running on http://localhost:${PORT}`);
});

