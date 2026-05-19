# SmartResolve - AI-Powered Complaint Management System

A full-stack MERN web application with modern aesthetics designed for managing, tracking, and automatically routing complaints using Artificial Intelligence.

## Features
- **AI Categorization & Routing**: Automatically assign departments and priorities using OpenRouter/OpenAI API.
- **Modern UI**: Built with React, Vite, Tailwind CSS v4, Framer Motion, and Lucide React.
- **Authentication**: Secure JWT-based authentication system with Role-Based Access Control (User & Admin).
- **Responsive Dashboard**: Beautiful, dark-mode ready dashboard for users to track, and admins to manage.

## Tech Stack
- **Frontend**: React (Vite), Tailwind CSS, Framer Motion, React Router DOM, Axios.
- **Backend**: Node.js, Express.js, MongoDB (Mongoose).
- **AI Integration**: OpenAI Node SDK (via OpenRouter).

## Setup Instructions

### 1. Database & Environment Setup
Ensure you have a MongoDB Atlas connection string and an OpenRouter/OpenAI API key.
Check `backend/.env` for configuration.

### 2. Backend Setup
\`\`\`bash
cd backend
npm install
npm run start
\`\`\`
The backend will run on `http://localhost:5000`.

**To Create an Admin Account:**
You can seed a default admin user into the database by running:
\`\`\`bash
cd backend
npm run seed
\`\`\`
Once run, you can log in on the frontend with:
- **Email:** `admin@smartresolve.com`
- **Password:** `adminpassword123`

### 3. Frontend Setup
\`\`\`bash
cd frontend
npm install
npm run dev
\`\`\`
The frontend will be available at `http://localhost:3000`.

## API Endpoints Overview
- **Auth**: `/api/auth/signup`, `/api/auth/login`, `/api/auth/me`
- **Complaints**: `/api/complaints`, `/api/complaints/:id`
- **AI**: `/api/ai/analyze`

## Deployment
This project includes a `render.yaml` configuration file for straightforward deployment on Render.
- Push your repository to GitHub.
- Connect it to Render and the Blueprint will deploy both the API and Static Site automatically.
