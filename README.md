# PyHub: Developer Analytics Platform

PyHub is a full-stack developer analytics platform built with a modern Bento Grid design. It allows developers to track their project activity and provides admins with a comprehensive dashboard to monitor user performance.

## 🚀 Features

- **Full-Stack Architecture**: Express.js backend with a React frontend.
- **Bento Grid Design**: A high-density, modern UI for data visualization.
- **Secure Authentication**: Session-based auth with `express-session` and `bcryptjs`.
- **SQL Database**: Persistent storage using SQLite (`better-sqlite3`).
- **Developer Dashboard**: Real-time project stats, commit activity, and backend logs.
- **Admin Control Center**: Manage users and view detailed analytics for any developer on the platform.

## 🛠️ Tech Stack

- **Frontend**: React 19, Tailwind CSS 4, Lucide React, Recharts, Motion.
- **Backend**: Node.js, Express, tsx.
- **Database**: SQLite (pyhub.db).
- **Tooling**: Vite, TypeScript.

## 🏃‍♂️ Getting Started

### Prerequisites

- Node.js (v18 or higher)
- npm

### Installation

1. **Install dependencies**:
   ```bash
   npm install
   ```

2. **Environment Setup**:
   Ensure you have a `.env` file (you can copy from `.env.example`). For local development, the `GEMINI_API_KEY` is optional unless you use AI features.

### Running the Project

1. **Start the development server**:
   ```bash
   npm run dev
   ```
   This command runs `tsx server.ts`, which starts the Express backend and integrates Vite as middleware.

2. **Access the app**:
   Open [http://localhost:3000](http://localhost:3000) in your browser.

## 🔑 Default Credentials

### Admin User
- **Email**: `admin@pyhub.dev`
- **Password**: `admin123`

### Regular User
- You can create a new account using the **Register** link on the authentication page.

## 📁 Project Structure

- `server.ts`: Express server, API routes, and database initialization.
- `src/App.tsx`: Main entry point for the React application and routing.
- `src/components/Auth.tsx`: Login and Registration interface.
- `src/components/Dashboard.tsx`: Developer-facing analytics.
- `src/components/AdminDashboard.tsx`: Admin-facing user management and analytics.
- `pyhub.db`: SQLite database file (generated on first run).

## 📝 License

This project is licensed under the Apache-2.0 License.
