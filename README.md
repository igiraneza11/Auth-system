# Authentication System

A complete authentication system built with React.js frontend and Express.js backend, featuring JWT tokens, password hashing, and protected routes.

## Features

- **User Registration**: Secure user registration with password validation
- **User Login**: JWT-based authentication
- **Protected Routes**: Access control for authenticated users only
- **Password Security**: bcrypt hashing for secure password storage
- **Modern UI**: Beautiful interface built with Tailwind CSS
- **Real-time Validation**: Password strength validation with visual feedback

## Tech Stack

### Backend
- Node.js & Express.js
- bcryptjs for password hashing
- jsonwebtoken for JWT tokens
- CORS for cross-origin requests
- dotenv for environment variables

### Frontend
- React.js with React Router
- Axios for API calls
- Tailwind CSS for styling
- Context API for state management

## Getting Started

### Prerequisites
- Node.js (v14 or higher)
- npm or yarn

### Installation

1. **Clone the repository**
   ```bash
   git clone <repository-url>
   cd simple
   ```

2. **Install Backend Dependencies**
   ```bash
   cd backend
   npm install
   ```

3. **Install Frontend Dependencies**
   ```bash
   cd ../frontend
   npm install
   ```

### Running the Application

1. **Start the Backend Server**
   ```bash
   cd backend
   npm run dev
   ```
   The backend will run on http://localhost:5000

2. **Start the Frontend Development Server**
   ```bash
   cd frontend
   npm start
   ```
   The frontend will run on http://localhost:3000

### Usage

1. **Register a new account**: Visit http://localhost:3000/register
2. **Login**: Visit http://localhost:3000/login
3. **Access Dashboard**: After login, you'll be redirected to the protected dashboard
4. **Logout**: Use the logout button in the navigation

## API Endpoints

### Authentication
- `POST /api/register` - Register a new user
- `POST /api/login` - Login user
- `GET /api/profile` - Get user profile (protected)
- `GET /api/health` - Health check

### Request/Response Examples

#### Register
```json
POST /api/register
{
  "name": "John Doe",
  "email": "john@example.com",
  "password": "SecurePass123"
}
```

#### Login
```json
POST /api/login
{
  "email": "john@example.com",
  "password": "SecurePass123"
}
```

## Security Features

- **Password Hashing**: All passwords are hashed using bcryptjs
- **JWT Tokens**: Secure token-based authentication
- **Password Validation**: Strong password requirements
- **Protected Routes**: Frontend route protection
- **Token Verification**: Backend middleware for token validation

## Password Requirements

- Minimum 6 characters
- At least one lowercase letter
- At least one uppercase letter
- At least one number

## Project Structure

```
simple/
├── backend/
│   ├── server.js          # Express server
│   ├── package.json       # Backend dependencies
│   └── .env              # Environment variables
├── frontend/
│   ├── public/
│   │   └── index.html    # HTML template
│   ├── src/
│   │   ├── components/   # React components
│   │   ├── pages/        # Page components
│   │   ├── contexts/     # React contexts
│   │   ├── App.js        # Main App component
│   │   ├── index.js      # Entry point
│   │   └── index.css     # Global styles
│   ├── package.json      # Frontend dependencies
│   └── tailwind.config.js # Tailwind configuration
└── README.md
```

## Development

### Backend Development
- Uses nodemon for auto-restart during development
- Environment variables stored in `.env` file
- CORS enabled for frontend communication

### Frontend Development
- React development server with hot reload
- Tailwind CSS for styling
- Axios configured with base URL for API calls

## Production Deployment

1. Build the frontend:
   ```bash
   cd frontend
   npm run build
   ```

2. Set production environment variables in backend/.env

3. Start the backend server:
   ```bash
   cd backend
   npm start
   ```

## License

This project is open source and available under the [MIT License](LICENSE).
