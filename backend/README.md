# SplitSmart Backend API

A RESTful API for expense splitting and group management built with Node.js, Express, and MongoDB.

## Features

- User authentication with JWT
- Create and manage groups
- Add expenses and split them among group members
- Track balances for each user in a group
- Secure endpoints with authentication middleware

## Prerequisites

- Node.js (v14 or higher)
- MongoDB (local or Atlas)
- npm or yarn

## Installation

1. Clone the repository
```bash
cd SplitSmart
```

2. Install dependencies
```bash
npm install
```

3. Create a .env file in the root directory
```bash
cp .env.example .env
```

4. Update the .env file with your configuration:
```
PORT=5000
NODE_ENV=development
MONGODB_URI=mongodb://localhost:27017/splitsmart
JWT_SECRET=your_secret_key_here
JWT_EXPIRE=7d
CLIENT_URL=http://localhost:3000
```

5. Start MongoDB (if running locally)
```bash
mongod
```

6. Start the server
```bash
# Development mode with nodemon
npm run dev

# Production mode
npm start
```

## API Endpoints

### Authentication
- `POST /api/auth/register` - Register a new user
- `POST /api/auth/login` - Login user
- `GET /api/auth/me` - Get current user (Protected)

### Users
- `GET /api/users` - Get all users (Protected)
- `GET /api/users/:id` - Get user by ID (Protected)
- `PUT /api/users/:id` - Update user profile (Protected)

### Groups
- `POST /api/groups` - Create a new group (Protected)
- `GET /api/groups` - Get all groups for current user (Protected)
- `GET /api/groups/:id` - Get single group (Protected)
- `PUT /api/groups/:id` - Update group (Protected, Admin only)
- `DELETE /api/groups/:id` - Delete group (Protected, Admin only)
- `POST /api/groups/:id/members` - Add member to group (Protected, Admin only)

### Expenses
- `POST /api/expenses` - Create a new expense (Protected)
- `GET /api/expenses/group/:groupId` - Get all expenses for a group (Protected)
- `GET /api/expenses/:id` - Get single expense (Protected)
- `PUT /api/expenses/:id` - Update expense (Protected)
- `DELETE /api/expenses/:id` - Delete expense (Protected)
- `GET /api/expenses/balance/:groupId` - Get balance for user in a group (Protected)

### Health Check
- `GET /api/health` - Check API status

## Data Models

### User
```javascript
{
  name: String,
  email: String (unique),
  password: String (hashed),
  avatar: String,
  groups: [GroupId],
  createdAt: Date
}
```

### Group
```javascript
{
  name: String,
  description: String,
  members: [{ user: UserId, role: String }],
  expenses: [ExpenseId],
  createdBy: UserId,
  createdAt: Date
}
```

### Expense
```javascript
{
  description: String,
  amount: Number,
  paidBy: UserId,
  group: GroupId,
  splitBetween: [{ user: UserId, amount: Number }],
  category: String,
  date: Date,
  createdAt: Date
}
```

## Authentication

Protected routes require a JWT token in the Authorization header:
```
Authorization: Bearer <token>
```

## Response Format

Success Response:
```json
{
  "success": true,
  "data": {}
}
```

Error Response:
```json
{
  "success": false,
  "message": "Error message"
}
```

## License

ISC
