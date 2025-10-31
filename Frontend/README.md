# Login Masters API + UI (Creating Logins)

## About the Project
A full-stack authentication system that provides secure user registration, login functionality, and user management dashboard. The application features JWT cookie-based authentication with protected routes and CRUD operations for user management.

## Tech Stack

### Frontend
- React 19.1.1
- Material-UI (MUI)
- Tailwind CSS
- React Router DOM
- Axios
- React Toastify
- Vite

### Backend
- Node.js
- Express.js
- MongoDB with Mongoose
- JWT (JSON Web Tokens)
- bcrypt
- cookie-parser

## Application Flow

1. **Authentication**
   - User signup with validation
   - Secure login with JWT cookies
   - Password hashing with bcrypt

2. **Protected Routes**
   - Dashboard access only after login
   - Automatic redirect to login for unauthorized users

3. **User Management**
   - View all users in a table
   - Add new users
   - Edit existing users
   - Delete users with confirmation

4. **Session Management**
   - JWT tokens stored in HTTP-only cookies
   - 1-hour token expiration
   - Secure logout functionality
