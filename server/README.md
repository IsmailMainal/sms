# SMS - Backend (Server)

The backend core of the Secure Management System, built with **Node.js**, **Express**, and **Sequelize ORM**. It orchestrates user authentication, real-time socket communication, and premium email dispatch.

## 🛠️ Main Features

- **Auth Layer**: JWT-based secure user sessions with bcrypt hashing.
- **OTP Verification**: Real-time 6-digit OTP code management with multi-channel support (Email).
- **Socket.io Integration**: Live tracking of active users and targeted real-time verification alerts.
- **Sequelize ORM**: Clean, structured database interactions with support for MySQL.
- **Email Service**: Premium SMTP dispatching with professional HTML templates.

## 🚦 Prerequisites

-   [Node.js](https://nodejs.org/) installed.
-   [MySQL Server](https://www.mysql.com/) installed and running.

## 🚀 Getting Started

1.  Navigate to the `/server` directory.
2.  Install the required dependencies:
    ```bash
    npm install
    ```
3.  Configure your environment in `.env`.

### Environment Configuration (`.env`)

```ini
PORT=5000
JWT_SECRET=your_secure_secret_key

# Database
DB_HOST=localhost
DB_PORT=3306
DB_USER=root
DB_PASS=your_password
DB_NAME=sms
DB_DIALECT=mysql

# SMTP
EMAIL_USER=your_email@gmail.com
EMAIL_PASS=your_app_password
```

### Development Mode

To start the server with hot-reloading (via nodemon):
```bash
npm run dev
```

### Production Mode

To start the server in standard production mode:
```bash
npm start
```

---

## 🏗️ Structure Overview

-   `controllers/`: Application logic for Auth and Email endpoints.
-   `routes/`: Modular API route definitions.
-   `services/`: Core business logic (Email, Notifications).
-   `db.js`: Sequelize initialization and model definitions.
-   `index.js`: Main entry point for Express and Socket.io.

---
Built with Node.js & Express for extreme reliability.
