# SMS - Secure Management System

A premium, full-stack student/system management platform built with modern web technologies. This project features a robust authentication system with real-time verification and a high-performance email communication center.

## 🚀 Project Overview

The system is split into two main components:
- **[Frontend (Client)](file:///c:/Users/Ismai/OneDrive/Desktop/sms/client/README.md)**: A React-based single-page application focused on high-end user experience, glassmorphism design, and real-time UI updates.
- **[Backend (Server)](file:///c:/Users/Ismai/OneDrive/Desktop/sms/server/README.md)**: A Node.js/Express server orchestrating secure authentication, database management with Sequelize, and SMTP email services.

## 🏗️ Architecture

```mermaid
graph TD
    A[Client - React/Vite] -->|API Requests| B[Server - Node/Express]
    B -->|Query| C[Database - MySQL/Sequelize]
    B -->|Real-time| A
    B -->|SMTP| D[Email Service]
```

## 🛠️ Tech Stack

- **Frontend**: React 19, Vite, Framer Motion, Lucide Icons, Socket.io-client.
- **Backend**: Node.js, Express, Sequelize, Socket.io, Nodemailer, Bcrypt, JWT.
- **Database**: MySQL (supported via Sequelize ORM).

## 🚦 Getting Started

To run the full application locally:

1.  **Backend Setup**:
    -   Navigate to `/server`
    -   Configure `.env` (refer to `server/README.md`)
    -   Run `npm install` && `npm run dev`

2.  **Frontend Setup**:
    -   Navigate to `/client`
    -   Run `npm install` && `npm dev`

---
Built with ❤️ by the SMS Team.
