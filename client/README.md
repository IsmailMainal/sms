# SMS - Frontend (Client)

The frontend for the Secure Management System, built with **React**, **Vite**, and **Framer Motion**. It provides a sleek, modern UI with a focus on real-time feedback and glassmorphism aesthetics.

## 🌟 Key Features

- **Personalized Onboarding**: Signup and Login with secure validation.
- **OTP Verification**: Multi-channel (Email) real-time OTP verification flow.
- **Live Communication**: Real-time socket updates for active user tracking and system notifications.
- **Glassmorphism Design**: High-end UI with dynamic blur and sleek gradients.
- **Email Center**: Dedicated dashboard for system-wide email dispatch.

## 🚀 Getting Started

Ensure you have [Node.js](https://nodejs.org/) installed.

### Installation

1.  Navigate to the `/client` directory.
2.  Install the required dependencies:
    ```bash
    npm install
    ```
3.  Set up your environment variables (optional, defaults to `http://localhost:5000` for API via Vite proxy).

### Development

To start the development server with hot-reloading:
```bash
npm run dev
```
The application will be available at `http://localhost:3000`.

### Production Build

To create an optimized production build:
```bash
npm run build
```

---

## 🛠️ Main Libraries

- **axios**: Robust API communication.
- **socket.io-client**: Real-time server communication.
- **react-router-dom**: Modern client-side routing.
- **lucide-react**: A beautiful collection of open-source icons.
- **framer-motion**: Fluid animations for a premium feel.

---
Built with Vite for extreme speed.
