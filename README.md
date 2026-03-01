# Todo App (Full Stack CRUD Application)

# Project Overview
This is a full-stack Todo application built using Node.js, Express.js, and MongoDB.
It supports CRUD operations including adding, editing, deleting, and marking todos as complete.

# Features
-> Add new todo
-> Edit todo
-> Delete todo
-> Mark todo as complete
-> RESTful API implementation

# Tech Stack
-> Frontend: HTML, CSS, JavaScript
-> Backend: Node.js, Express.js
-> Database: MongoDB
-> ODM: Mongoose

# Project Structure

todo-app/
├── config/
├── models/
├── routes/
├── public/
├── server.js

# Installation & Setup

1. Clone the repository
```
git clone <your-repo-link>
```

2. Install dependencies
```
npm install
```

3. Start MongoDB locally

4. Run the server
```
npm run dev
```

Server runs at:
http://localhost:5000

# API Endpoints

- GET /api/todos
- POST /api/todos
- PUT /api/todos/:id
- DELETE /api/todos/:id

# Learning Outcomes
- Implemented REST API
- Integrated MongoDB with Mongoose
- Practiced full-stack development
- Improved debugging and error handling skills