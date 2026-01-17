# Collaborative Task Manager

## Overview
This is a full-stack Collaborative Task Manager web application built using the MERN stack.
It allows users to register, login, and manage tasks securely.

## Tech Stack
### Frontend
- React.js
- CSS
- Axios

### Backend
- Node.js
- Express.js
- MongoDB
- Mongoose
- JWT Authentication

## Features Implemented
- User Registration & Login
- JWT based Authentication
- Create, Read, Update, Delete (CRUD) Tasks
- Protected APIs
- User-specific tasks
- "No tasks found" message when task list is empty

## AI Usage
No AI model is used in this project.
All functionality is implemented using standard MERN stack technologies.

## Project Structure



task-manager/
│
├── backend/
│   ├── src/
│   │   ├── models/
│   │   ├── routes/
│   │   └── index.js
│   ├── .env
│   └── package.json
│
├── frontend/
│   ├── src/
│   │   ├── services/
│   │   ├── App.js
│   │   ├── Login.js
│   │   └── Dashboard.js
│   └── package.json
│
└── README.md




## How to Run the Project

### Backend
1. Open terminal
2. cd backend
3. npm install
4. npm start

Backend will run on: http://localhost:5000

### Frontend
1. Open new terminal
2. cd frontend
3. npm install
4. npm start

Frontend will run on: http://localhost:3000