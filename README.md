# Task Management Application

A full-stack task management application built with React, Node.js, Express, and Supabase. 

## Technology Stack

- **Frontend:** React.js, Vite, Tailwind CSS (v4), Context API, Lucide React icons
- **Backend:** Node.js, Express.js, JSON Web Tokens (JWT) for authentication, bcryptjs for password hashing
- **Database:** Supabase (PostgreSQL) with **Prisma ORM** (v6)

## Features

- User Authentication (Login/Register with JWT token)
- Dashboard displaying tasks with statuses (Pending, In Progress, Completed)
- **Task Assignment:** Ability to assign tasks to individuals by capturing their Name and Email
- **Progress Tracking:** Interactive visual progress bars (0-100%) for each task
- CRUD Operations (Create, Read, Update, Delete tasks)
- Task Filtering by status
- Responsive UI designed for both mobile and desktop experiences

## Installation Steps

### 1. Database Setup (Supabase)
1. Create a new project on [Supabase](https://supabase.com).
2. Go to your Project Settings > Database to get your Connection Strings.

### 2. Backend Setup
1. Navigate to the backend directory:
   ```bash
   cd backend
   ```
2. Install the backend dependencies:
   ```bash
   npm install
   ```
3. Create a `.env` file in the `backend` folder based on `.env.example`:
   ```env
   PORT=5000
   JWT_SECRET=your_super_secret_jwt_key
   
   # Use your Supabase connection strings here:
   DATABASE_URL="postgresql://user:password@your-pooler.supabase.com:6543/postgres?pgbouncer=true"
   DIRECT_URL="postgresql://user:password@your-pooler.supabase.com:5432/postgres"
   ```
4. Push your Prisma schema to the database (this will automatically create your tables and generate the Prisma Client):
   ```bash
   npx prisma db push
   ```
5. Start the backend development server:
   ```bash
   npm run dev
   ```
   *The backend will now be running on `http://localhost:5000`.*

### 3. Frontend Setup
1. Open a new terminal and navigate to the frontend directory:
   ```bash
   cd frontend
   ```
2. Install the frontend dependencies:
   ```bash
   npm install
   ```
3. Start the Vite development server:
   ```bash
   npm run dev
   ```
4. Open the provided localhost URL (usually `http://localhost:5173`) in your web browser.

## Assumptions Made

1. **Authentication Strategy:** The requirements asked for "Login/Register with JWT token" alongside Node.js and Supabase. Because of this, a custom Node.js authentication system was implemented using `jsonwebtoken` and `bcryptjs`. Supabase is utilized strictly as a hosted PostgreSQL database via the Prisma ORM rather than using Supabase's built-in Auth service.
2. **State Management:** The React Context API was chosen over Redux to keep the application lightweight and simple, which perfectly suits the scope and complexity of this task management application.
3. **Task Progress:** Since the tasks required a way to track progress, a numerical percentage value (0-100) was implemented alongside a visual progress bar, separate from the overarching "Status" strings (Pending, In Progress, Completed), allowing for more granular tracking.
4. **Prisma Versioning:** Prisma v6 is utilized as it provides the most stable connection mechanism (`db push`) out-of-the-box for Supabase PostgreSQL without requiring the more complex adapter workflows introduced in Prisma v7.
