# CollegeConnect SaaS Platform

A premium student-mentor connection platform built with React, Node.js, and PostgreSQL.

## Features
- **Discovery**: Explore verified tech colleges and experienced mentors.
- **Booking**: Schedule 1-on-1 sessions with senior students.
- **Real-time Chat**: Connect instantly with mentors.
- **Dashboards**: Role-based panels for Students, Mentors, and Admins.
- **Premium UI**: Crafted with Tailwind CSS and Framer Motion for a world-class experience.

## Tech Stack
- **Frontend**: Vite, React, Tailwind CSS, Framer Motion, Zustand, React Query.
- **Backend**: Node.js, Express, Socket.io.
- **Database**: PostgreSQL (Neon) with Prisma ORM.

## Setup Instructions

### 1. Database Setup
Ensure you have a PostgreSQL instance running. 
Update `server/.env` with your `DATABASE_URL`.

### 2. Install Dependencies
```bash
# Root directory
cd client && npm install
cd ../server && npm install
```

### 3. Initialize Database
```bash
cd server
npx prisma generate
npx prisma db push
node prisma/seed.js
```

### 4. Run Locally
```bash
# In terminal 1 (Server)
cd server
npm run dev # or node src/index.js

# In terminal 2 (Client)
cd client
npm run dev
```

## Deployment
- **Frontend**: Deploy to Vercel (connect the `client` folder).
- **Backend**: Deploy to Render/Railway (connect the `server` folder).
- **Database**: Use Neon PostgreSQL for a scalable serverless DB.
