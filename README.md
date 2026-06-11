# PrepPilot AI

PrepPilot AI is a full-stack interview preparation platform that helps users practice topic-wise technical interviews, submit written answers, receive feedback, and track performance across attempts.

## Features

- User registration and login with JWT authentication
- Protected dashboard, interview, and result pages
- Topic-wise mock interviews for DSA, OOPS, DBMS, OS, and CN
- Random question selection from MongoDB
- Timed five-question interview flow
- Answer scoring and feedback
- Result summary with score, accuracy, feedback, and answer review
- Dashboard analytics for attempts, average accuracy, weak topics, and recent sessions

## Tech Stack

- Frontend: React, Vite, React Router, Axios
- Backend: Node.js, Express.js, MongoDB, Mongoose
- Authentication: JWT, bcrypt
- AI integration: Gemini API for structured answer evaluation

## Project Structure

```text
ai-interview platform/
  backend/
    config/
    controllers/
    middleware/
    models/
    routes/
    utils/
    Server.js
    seedQuestions.js
  frontend/
    public/
    src/
      components/
      context/
      pages/
      services/
```

## Environment Variables

Copy `backend/.env.example` to `backend/.env` and update the values for your environment:

```env
PORT=5000
MONGO_URI=your_mongodb_connection_string
JWT_SECRET=your_jwt_secret
GEMINI_API_KEY=your_gemini_api_key
```

Copy `frontend/.env.example` to `frontend/.env` if you need local frontend environment variables:

```env
VITE_API_URL=http://localhost:5000/api
```

The frontend uses `VITE_API_URL` in `frontend/src/services/api.js` to build the backend base URL.
For production, set `VITE_API_URL` to your deployed backend URL.

If the frontend and backend are served from the same origin, you can use `/api` as the backend base path instead of a full URL.

> Note: `.env` files are local-only and are ignored by Git. Only `.env.example` should be committed.

## Run Locally

Install backend dependencies:

```bash
cd backend
npm install
npm run seed
npm run dev
```

Install frontend dependencies in a second terminal:

```bash
cd frontend
npm install
npm run dev
```

The frontend runs on Vite's local dev server and calls the backend at `http://localhost:5000/api`.

## Resume Summary

Built a full-stack AI interview preparation platform using React, Node.js, Express, MongoDB, and JWT authentication. The app enables users to take topic-wise mock interviews, receive feedback on written answers, and track performance through a personalized analytics dashboard.
