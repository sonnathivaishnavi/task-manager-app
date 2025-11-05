# Task Manager Application

A full-stack task management application built with Node.js, Express.js, and MongoDB.

## Features

- User authentication (register/login)
- Create, read, update, and delete tasks
- Secure API endpoints with JWT authentication
- RESTful API design

## Tech Stack

- **Backend**: Node.js, Express.js
- **Database**: MongoDB
- **Authentication**: JWT (JSON Web Tokens)
- **Password Hashing**: bcryptjs

## Installation

1. Clone the repository
```bash
git clone <repository-url>
cd task-manager-app
```

2. Install dependencies
```bash
npm install
```

3. Create a `.env` file in the root directory and add:
```
MONGODB_URI=your_mongodb_connection_string
JWT_SECRET=your_jwt_secret_key
PORT=3000
```

4. Start the server
```bash
npm start
```

## API Endpoints

### Authentication
- `POST /api/auth/register` - Register a new user
- `POST /api/auth/login` - Login user

### Tasks
- `GET /api/tasks` - Get all tasks for authenticated user
- `POST /api/tasks` - Create a new task
- `GET /api/tasks/:id` - Get a specific task
- `PUT /api/tasks/:id` - Update a task
- `DELETE /api/tasks/:id` - Delete a task

## Project Structure

```
task-manager-app/
├── controllers/
│   ├── authController.js
│   └── taskController.js
├── middleware/
│   └── auth.js
├── models/
│   ├── User.js
│   └── Task.js
├── routes/
│   ├── auth.js
│   └── tasks.js
├── app.js
├── server.js
└── package.json
```

## License

MIT License