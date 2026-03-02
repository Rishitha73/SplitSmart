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
└──  frontend/
      ├─ .gitignore
      ├─ README.md
      ├─ index.html
      ├─ package-lock.json
      ├─ package.json
      ├─ vite.config.js
      ├─ eslint.config.js
      ├─ public/
      │  ├─ index.html
      │  └─ vite.svg
      └─ src/
         ├─ index.js
         ├─ main.jsx
         ├─ App.jsx
         ├─ App.css
         ├─ index.css
         ├─ assets/
         │  └─ react.svg
         ├─ components/
         │  ├─ auth/
         │  │  ├─ Login.jsx
         │  │  ├─ Register.jsx
         │  │  ├─ PrivateRoute.jsx
         │  │  └─ Auth.css
         │  ├─ balances/
         │  │  ├─ BalanceSummary.jsx
         │  │  ├─ DebtList.jsx
         │  │  ├─ Settlement.jsx
         │  │  └─ Balances.css
         │  ├─ common/
         │  │  ├─ Button.jsx
         │  │  ├─ Input.jsx
         │  │  ├─ Loading.jsx
         │  │  ├─ Modal.jsx
         │  │  └─ Common.css
         │  ├─ layout/
         │  │  ├─ Navbar.jsx
         │  │  ├─ Sidebar.jsx
         │  │  └─ Layout.css
         │  ├─ expenses/
         │  │  ├─ AddExpense.jsx
         │  │  ├─ ExpenseItem.jsx
         │  │  ├─ ExpenseList.jsx
         │  │  ├─ MonthlyExpenses.jsx
         │  │  ├─ SplitCalculator.jsx
         │  │  ├─ SplitOptions.jsx
         │  │  └─ Expenses.css
         │  └─ groups/
         │     ├─ CreateGroup.jsx
         │     ├─ GroupCard.jsx
         │     ├─ GroupList.jsx
         │     ├─ JoinGroup.jsx
         │     └─ Groups.css
         ├─ contexts/
         │  ├─ AuthContext.jsx
         │  ├─ ExpenseContext.jsx
         │  └─ GroupContext.jsx
         ├─ hooks/
         │  ├─ useAuth.js
         │  ├─ useDebounce.js
         │  ├─ useExpenses.js
         │  ├─ useGroups.js
         │  └─ useLocalStorage.js
         ├─ pages/
         │  ├─ Dashboard.jsx
         │  ├─ Dashboard.css
         │  ├─ LandingPage.jsx
         │  ├─ LandingPage.css
         │  ├─ BalancesPage.jsx
         │  ├─ BalancesPage.css
         │  ├─ ExpensesPage.jsx
         │  ├─ ExpensesPage.css
         │  ├─ GroupPage.jsx
         │  ├─ GroupPage.css
         │  ├─ SettingsPage.jsx
         │  └─ SettingsPage.css
         ├─ services/
         │  ├─ api.js
         │  ├─ authService.js
         │  ├─ expenseService.js
         │  └─ groupService.js
         ├─ styles/
         │  ├─ global.css
         │  └─ variables.css
         └─ utils/
            ├─ calculations.js
            ├─ constants.js
            ├─ formatters.js
            └─ validators.js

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
