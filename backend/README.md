# Password Manager Backend API

A RESTful API built with Node.js, Express, and MongoDB for managing passwords.

## Features

- CRUD operations for passwords
- MongoDB integration with Mongoose
- Input validation
- Error handling
- CORS enabled for frontend integration

## Installation

1. Navigate to the backend directory:
\`\`\`bash
cd backend
\`\`\`

2. Install dependencies:
\`\`\`bash
npm install
\`\`\`

3. Create a `.env` file with your MongoDB connection string:
\`\`\`
MONGODB_URI=mongodb://localhost:27017/mydatabase
PORT=5000
NODE_ENV=development
\`\`\`

4. Start the server:
\`\`\`bash
# Development mode with auto-restart
npm run dev

# Production mode
npm start
\`\`\`

## API Endpoints

### Get All Passwords
- **GET** `/api/passwords`
- Returns all passwords in the database

### Get Single Password
- **GET** `/api/passwords/:id`
- Returns a specific password by ID

### Create New Password
- **POST** `/api/passwords`
- Body: `{ website, username, password, category?, notes? }`

### Update Password
- **PUT** `/api/passwords/:id`
- Body: `{ website, username, password, category?, notes? }`

### Delete Password
- **DELETE** `/api/passwords/:id`
- Deletes a password by ID

## Response Format

All responses follow this format:
\`\`\`json
{
  "success": true/false,
  "message": "Description",
  "data": {...} // or array
}
\`\`\`

## Database Schema

\`\`\`javascript
{
  website: String (required),
  username: String (required),
  password: String (required),
  category: String (default: "General"),
  notes: String,
  createdAt: Date,
  updatedAt: Date
}
