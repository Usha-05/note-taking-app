# Note Taking App (MERN)

This is a simple Note Taking Application built with the MERN stack.

## Features
- Create, edit, delete rich-text notes (ReactQuill)
- Tags / categories
- Search by title/content/tags (MongoDB text index)
- Pin and archive notes
- Autosave (5s)
- Backend: Express + MongoDB (Mongoose)
- Frontend: React

## Setup

### Backend
1. cd backend
2. copy `.env.example` to `.env` and set `MONGO_URI`
3. npm install
4. npm run dev

### Frontend
1. cd frontend
2. npm install
3. npm start

## Notes
- Server uses ES modules (package.json `"type": "module"`)
- For production, set REACT_APP_API_URL in frontend to point to deployed backend.

