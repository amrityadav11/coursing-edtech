# Coursing - EdTech Platform

A modern MERN stack application for online learning with authentication.

## Project Structure

```
coursing-app/
├── server/                 # Express backend
│   ├── models/
│   │   └── User.js        # User schema
│   ├── routes/
│   │   └── auth.js        # Authentication routes
│   └── server.js          # Main server file
├── client/                # React frontend (Vite)
│   └── src/
│       ├── pages/
│       │   ├── Login.jsx
│       │   ├── Signup.jsx
│       │   └── Auth.css
│       ├── services/
│       │   └── api.js     # API calls
│       ├── App.jsx
│       └── main.jsx
├── .env                   # Environment variables
└── package.json           # Root package.json
```

## Features

- User Authentication (Login/Signup)
- Password hashing with bcryptjs
- JWT token-based authentication
- Responsive design with gradient UI
- Navigation at top right
- Role-based user types (Student/Instructor/Admin)
- MongoDB database integration

## Prerequisites

- Node.js (v14+)
- MongoDB (local or cloud)
- npm or yarn

## Installation & Setup

### 1. Clone/Extract Project

```bash
cd coursing-app
```

### 2. Install Backend Dependencies

```bash
npm install
```

### 3. Install Frontend Dependencies

```bash
cd client
npm install
cd ..
```

### 4. Environment Setup

Create/update `.env` file in the root directory:

```env
MONGO_URI=mongodb://localhost:27017/coursing
PORT=5000
JWT_SECRET=your_super_secret_jwt_key_change_this
NODE_ENV=development
```

**For MongoDB Cloud (MongoDB Atlas):**
```env
MONGO_URI=mongodb+srv://username:password@cluster.mongodb.net/coursing
```

### 5. Start MongoDB

**Local MongoDB:**
```bash
# Windows
mongod

# macOS
brew services start mongodb-community

# Linux
sudo systemctl start mongod
```

**Or use MongoDB Atlas cloud database**

### 6. Run Application

```bash
npm run dev
```

This will start:
- Backend server: http://localhost:5000
- Frontend app: http://localhost:3000

## API Endpoints

### Authentication

**POST** `/api/auth/signup`
- Create new user account
- Body: `{ name, email, password, role }`
- Returns: `{ token, user }`

**POST** `/api/auth/login`
- Login user
- Body: `{ email, password }`
- Returns: `{ token, user }`

**GET** `/api/health`
- Health check endpoint

## User Roles

- **Student**: Can enroll in courses
- **Instructor**: Can create and teach courses
- **Admin**: Platform administrator

## Frontend Pages

- **Login** (`/login`) - User login page
- **Signup** (`/signup`) - User registration page
- Navigation links at top right corner

## Technology Stack

### Backend
- Express.js
- MongoDB & Mongoose
- bcryptjs (password hashing)
- JWT (authentication)

### Frontend
- React 18
- React Router v6
- Axios (HTTP client)
- Vite (build tool)
- CSS3 (modern styling)

## Next Steps

After completing setup, you can:
1. Add Dashboard page
2. Create Course management
3. Add enrollment functionality
4. Implement user profiles
5. Add course search & filtering
6. Setup email verification
7. Add payment integration

## Notes

- Change JWT_SECRET to a strong value in production
- Use environment variables for sensitive data
- MongoDB connection must be running before starting the server
- Frontend automatically proxies API requests to backend

## Troubleshooting

**MongoDB Connection Error:**
- Ensure MongoDB is running locally or cloud connection string is correct

**CORS Error:**
- Backend CORS is configured to accept requests from frontend

**Port Already in Use:**
- Change PORT in .env file or kill process using the port

## Support

Ready for next commands after setup completion!
