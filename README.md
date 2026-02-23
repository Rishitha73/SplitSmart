# SplitSmart

An expense splitting and group management application.

## Project Structure

```
SplitSmart/
├── backend/          # Node.js/Express backend API
│   ├── config/       # Configuration files
│   ├── controllers/  # Request handlers
│   ├── middleware/   # Custom middleware
│   ├── models/       # MongoDB models
│   ├── routes/       # API routes
│   ├── server.js     # Entry point
│   └── package.json  # Dependencies
└── frontend/         # React frontend (coming soon)
```

## Getting Started

### Backend Setup

1. Navigate to the backend directory:
   ```bash
   cd backend
   ```

2. Install dependencies:
   ```bash
   npm install
   ```

3. Create `.env` file from `.env.example`:
   ```bash
   copy .env.example .env
   ```

4. Update the `.env` file with your MongoDB URI and JWT secret

5. Start the development server:
   ```bash
   npm run dev
   ```

The API will be available at `http://localhost:5000`

See the [backend README](backend/README.md) for detailed API documentation.

## Technologies

- **Backend**: Node.js, Express, MongoDB, JWT
- **Frontend**: React (to be implemented)

## License

ISC
