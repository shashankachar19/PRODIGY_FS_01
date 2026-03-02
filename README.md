# Secure Web: Deep Tech Security Dashboard (MERN)

This app is like a digital security control room for your website users.  
You can register, log in, view protected dashboard data, and open an admin console to manage accounts safely.

## Cool Features

- Secure authentication with hashed passwords (`bcrypt`)
- JWT-based session security
- Role-based access control (user vs admin)
- Forgot/reset password flow
- Admin console with delete confirmation flow
- Deep Tech Glassmorphism React UI (Tailwind + Framer Motion)
- Legacy static UI also included for fallback/testing

## What You Need First (Prerequisites)

Install these tools before doing anything:

1. Node.js (includes npm): https://nodejs.org/
2. Git: https://git-scm.com/downloads
3. MongoDB Community Server: https://www.mongodb.com/try/download/community

Optional but useful:

- MongoDB Compass (GUI for MongoDB): https://www.mongodb.com/products/compass
- VS Code: https://code.visualstudio.com/

## IMPORTANT: How to Download (The Credit Saver)

> Please DO NOT use the green "Download ZIP" button. It breaks the project history. If you want to use this code, please click the Fork button at the top right of the page instead.

Then clone your fork:

```bash
git clone https://github.com/<your-username>/PRODIGY_FS_01.git
cd PRODIGY_FS_01
```

## Step-by-Step Setup Guide

### 1) Install backend dependencies

From the project root:

```bash
npm install
```

### 2) Install frontend dependencies (React app)

```bash
cd frontend
npm install
cd ..
```

### 3) Environment variables (`.env`) explained in plain English

Good news: this project can run without creating a `.env` file right now.

- Database URI is currently hardcoded in `server/config/db.js`:
  - `mongodb://localhost:27017/secure_auth_db`
- JWT secret is currently hardcoded in `server/utils/authUtils.js`
- Port can be set with `PORT`, but defaults to `3000`

If you still want a `.env` file for cleaner setup, create one in the project root:

```env
PORT=3000
MONGO_URI=mongodb://localhost:27017/secure_auth_db
JWT_SECRET=your_super_secret_key_here
JWT_EXPIRES_IN=1h
```

Note: `PORT` already works. The other variables are recommended for future cleanup, but current code uses hardcoded values unless you refactor to read from `process.env`.

### 4) Start MongoDB

Make sure MongoDB is running before backend starts.

On Windows (Admin PowerShell):

```powershell
net start MongoDB
```

### 5) Start backend server

From project root:

```bash
node server/server.js
```

Backend runs at:

- `http://localhost:3000`

### 6) Start React frontend (new UI)

Open a second terminal:

```bash
cd frontend
npm run dev
```

Frontend runs at:

- usually `http://localhost:5173`

## Which URL should I open?

- For new React Glassmorphism UI: open the Vite URL (`http://localhost:5173`)
- For legacy static UI served by Express: open `http://localhost:3000`

## Quick Beginner Test Flow

1. Open React UI (`http://localhost:5173`)
2. Log in with `admin@company.com` and any password with at least 6 characters
3. Open dashboard
4. Enter admin console
5. Try delete flow to see confirm modal and notifications

## Troubleshooting

### MongoDB connection error

If backend says it cannot connect to MongoDB:

- Make sure MongoDB service is running
- Check URI in `server/config/db.js`

### Port already in use

If port `3000` is busy:

- close the other app using 3000, or
- run backend with another port:
  - PowerShell:
    ```powershell
    $env:PORT=4000; node server/server.js
    ```

### UI still looks old

You are probably opening `localhost:3000` (legacy UI).  
Open `localhost:5173` for the new React UI.

## Project Structure

```text
PRODIGY_FS_01/
  server/                 # Express + MongoDB backend
  public/                 # Legacy static frontend
  frontend/               # New React + Tailwind + Framer Motion frontend
  package.json            # Backend dependencies
```

## Built By

Developed by Shashank.
