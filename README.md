# ExpenseTrack – Personal Finance Management System

A full-stack MERN personal finance application for recording income and expenses, managing monthly category budgets and savings goals, and analyzing/exporting financial reports.

## Problem Statement

Tracking everyday spending in notebooks or memory makes it hard to know how much money is coming in, where it goes, and what is left. ExpenseTrack gives one simple place to record income and expenses and see the balance at a glance.

## Features

- Dashboard: total balance, current-month income, expenses and savings; monthly income vs expense chart; current-month category breakdown; recent transactions and budget alerts
- Add, view, edit and delete transactions (income or expense)
- Create, edit and delete monthly budgets with category spending limits, actual spend, remaining amounts and exceeded-limit alerts
- Create and edit savings goals, record contributions, and track target progress and remaining amounts
- Filter reports by date range, review monthly cash flow and category breakdowns, export Excel-readable reports or print/save reports as PDF
- Search by title; filter by type, category and date range
- Loading and error states on every data call
- Responsive layout with left sidebar and top navbar
- Email/password registration and login with per-account data isolation
- REST API with input validation, invalid-ID handling, proper status codes and centralized error handling

## Tech Stack

| Layer | Technology |
|-------|-----------|
| Database | MongoDB Atlas, Mongoose |
| Backend | Node.js, Express.js, CORS, dotenv |
| Frontend | React 18 (Vite), React Router DOM, Axios, Recharts, Lucide React, plain CSS |

## Architecture

```
React (Vite)  --Axios-->  Express REST API  --Mongoose-->  MongoDB Atlas
 client/                    server/
```

The server follows routes → controllers → model. The client has pages (Dashboard, Transactions, Budgets, Savings Goals, Reports), reusable components, and one service file (`services/api.js`) that wraps all Axios calls. The API base URL comes from `VITE_API_URL`.

## Folder Structure

```
ExpenseTrack/
├── client/
│   ├── index.html
│   ├── package.json
│   ├── vite.config.js
│   ├── .env.example
│   └── src/
│       ├── main.jsx
│       ├── App.jsx
│       ├── index.css
│       ├── utils.js
│       ├── components/   Sidebar, Navbar, SummaryCard, IncomeExpenseChart, ExpenseCategoryChart,
│       │                 TransactionTable, TransactionForm, Filters, StatusMessage
│       ├── pages/        Dashboard, Transactions, Budgets, SavingsGoals, Reports
│       └── services/     api.js
├── server/
│   ├── server.js
│   ├── package.json
│   ├── .env.example
│   ├── config/db.js
│   ├── models/        Transaction, Budget, SavingsGoal
│   ├── controllers/   transactionController, budgetController, savingsGoalController
│   ├── routes/        transactionRoutes, budgetRoutes, savingsGoalRoutes
│   └── middleware/       errorHandler.js, validateId.js
├── .gitignore
└── README.md
```

## Prerequisites

- Node.js 18 or newer and npm
- A free MongoDB Atlas account
- Git (for uploading to GitHub)

## MongoDB Atlas Setup

1. Sign up at https://www.mongodb.com/atlas and create a free (M0) cluster.
2. **Database Access** → Add New Database User → choose a username and password (save them).
3. **Network Access** → Add IP Address → for development choose "Allow access from anywhere" (`0.0.0.0/0`), or add your own IP.
4. **Database** → Connect → Drivers → copy the connection string.
5. Replace `<username>` and `<password>` in it, and add the database name `expensetrack` before the `?`. If your password has special characters (`@`, `#`, `/`), URL-encode them.

If startup reports `querySrv ETIMEOUT`, the app cannot resolve the Atlas SRV record. Re-copy the hostname from **Atlas → Connect → Drivers** and check your internet connection, DNS resolver, VPN, and firewall. If SRV queries are blocked on your network, use the standard (non-SRV) connection string provided by Atlas rather than guessing hostnames. Once DNS resolves, confirm your current IP is allowed under **Network Access** in Atlas.

## Environment Configuration

**server/.env** (copy from `server/.env.example`)

```
PORT=5000
MONGO_URI=mongodb+srv://<username>:<password>@<cluster>.mongodb.net/expensetrack?retryWrites=true&w=majority
CLIENT_URL=http://localhost:5173
JWT_SECRET=<generate-a-random-secret-at-least-32-characters>
```

**client/.env** (copy from `client/.env.example`)

```
VITE_API_URL=http://localhost:5000/api
```

Generate `JWT_SECRET` as a random secret of at least 32 characters; for example, run `node -e "console.log(require('crypto').randomBytes(48).toString('hex'))"` and use the output. Never commit `.env` files; `.gitignore` already excludes them.

## Installation

```bash
# Backend
cd server
npm install
cp .env.example .env        # then edit .env

# Frontend (new terminal)
cd client
npm install
cp .env.example .env
```

## Running the App

```bash
# Terminal 1 – backend on http://localhost:5000
cd server
npm run dev        # or: npm start

# Terminal 2 – frontend on http://localhost:5173
cd client
npm run dev
```

Open http://localhost:5173.

## API Documentation

Base URL: `http://localhost:5000/api`

| Method | Endpoint | Description | Success |
|--------|----------|-------------|---------|
| POST | `/auth/register` | Create an account and sign in | 201 |
| POST | `/auth/login` | Sign in and receive a bearer token | 200 |
| GET | `/auth/me` | Get the current account (requires bearer token) | 200 |
| GET | `/transactions` | List transactions (newest first). Optional query: `search`, `type`, `category`, `startDate`, `endDate` | 200 |
| GET | `/transactions/:id` | Get one transaction | 200 |
| POST | `/transactions` | Create a transaction | 201 |
| PUT | `/transactions/:id` | Update a transaction | 200 |
| DELETE | `/transactions/:id` | Delete a transaction | 200 |
| GET | `/budgets?month=YYYY-MM` | List budgets (optionally for one month) | 200 |
| POST | `/budgets` | Create a monthly budget with category limits | 201 |
| PUT | `/budgets/:id` | Update a monthly budget | 200 |
| DELETE | `/budgets/:id` | Delete a monthly budget | 200 |
| GET | `/goals` | List savings goals | 200 |
| POST | `/goals` | Create a savings goal | 201 |
| PUT | `/goals/:id` | Update a savings goal target/date/name | 200 |
| POST | `/goals/:id/contributions` | Add a positive contribution amount | 200 |
| DELETE | `/goals/:id` | Delete a savings goal | 200 |
| GET | `/health` | Health check | 200 |

All transaction, budget, and savings-goal endpoints require `Authorization: Bearer <token>`. Those records are scoped to the signed-in account. Registration requires a valid email and a password of at least 8 characters. Password recovery and email verification are not configured.

Errors return `{ "message": "..." }` with status 400 (validation / invalid ID), 401 (missing or invalid authentication), 404 (not found), 409 (duplicate account or monthly budget) or 500 (server error).

Example body:

```json
{
  "title": "Groceries",
  "amount": 1200.5,
  "type": "expense",
  "category": "Food",
  "date": "2026-12-15",
  "description": "Weekly shopping"
}
```

Budget body:

```json
{
  "month": "2026-12",
  "categoryLimits": [
    { "category": "Food", "amount": 8000 },
    { "category": "Transport", "amount": 3000 }
  ]
}
```

Savings-goal body: `{ "name": "Emergency fund", "targetAmount": 100000, "targetDate": "2027-12-31" }`.
Contribution body: `{ "amount": 5000 }`.

## Testing Instructions

**API (curl):**

```bash
# Create an account; retain the returned token for protected API requests
curl -X POST http://localhost:5000/api/auth/register \
  -H "Content-Type: application/json" \
  -d '{"email":"YOUR_EMAIL","password":"YOUR_PASSWORD"}'

# Protected endpoints require: -H "Authorization: Bearer YOUR_TOKEN"
# Create
curl -X POST http://localhost:5000/api/transactions \
  -H "Authorization: Bearer YOUR_TOKEN" -H "Content-Type: application/json" \
  -d '{"title":"Salary","amount":50000,"type":"income","category":"Salary","date":"2026-12-01"}'

# List with filters
curl "http://localhost:5000/api/transactions?type=expense&search=groc" \
  -H "Authorization: Bearer YOUR_TOKEN"

# Update (replace <id>)
curl -X PUT http://localhost:5000/api/transactions/<id> \
  -H "Authorization: Bearer YOUR_TOKEN" -H "Content-Type: application/json" -d '{"amount":55000}'

# Delete
curl -X DELETE http://localhost:5000/api/transactions/<id> \
  -H "Authorization: Bearer YOUR_TOKEN"

# Error cases
curl http://localhost:5000/api/transactions/not-an-id \
  -H "Authorization: Bearer YOUR_TOKEN"                         # 400
curl -X POST http://localhost:5000/api/transactions \
  -H "Authorization: Bearer YOUR_TOKEN" -H "Content-Type: application/json" \
  -d '{"title":"x","amount":-5}'                                 # 400
```

**Manual checklist:**

- [ ] Dashboard loads with zeros when the database is empty
- [ ] Register an account, sign in, and verify protected routes redirect to login when signed out
- [ ] Verify a second account cannot read or modify the first account's transactions, budgets, or goals
- [ ] Add an income → totals and chart update on the Dashboard
- [ ] Add an expense → balance = income − expenses
- [ ] Edit a transaction → changes appear in the table
- [ ] Delete a transaction (confirm dialog) → it disappears
- [ ] Search by title works
- [ ] Filter by type, category, and date range works; Reset clears filters
- [ ] Amount of 0 or negative is rejected
- [ ] Stop the backend → an error message with Retry appears
- [ ] Layout works on a narrow (mobile) window; sidebar opens from the menu button
- [ ] Create/edit/delete a monthly budget; verify category actuals, remaining amounts and exceeded alerts update from real transactions
- [ ] Create/edit/delete a savings goal and add contributions; verify progress and remaining amounts
- [ ] Filter reports by date range and export Excel and PDF (browser print dialog)

## Screenshots

_Add screenshots here after running the app._

| Dashboard | Transactions | Add/Edit form |
|-----------|--------------|---------------|
| `docs/dashboard.png` | `docs/transactions.png` | `docs/form.png` |

## Known Limitations

- Password reset and email verification are not implemented because no email-delivery service is configured.
- Records created before authentication was added remain unassigned and are not visible to newly registered accounts.
- Amounts are displayed in INR (₹); there is no multi-currency support.
- Categories are a fixed list defined in `client/src/utils.js`.
- No pagination; all matching transactions are loaded at once.
- Dashboard and report summaries are computed from transactions returned by the API.
- The Excel export uses an Excel-readable `.xls` worksheet without an additional dependency; PDF export opens the browser print dialog so users can save as PDF.
- No automated test suite; testing is manual (see above).

## Code0 AI Development Experience

_Fill this in with your own genuine experience. Suggested format — 3 to 5 activities:_

1. **Activity:** _(e.g., generated the initial project structure with AI)_ — **What I did / learned:** _…_
2. **Activity:** _…_ — **What I did / learned:** _…_
3. **Activity:** _…_ — **What I did / learned:** _…_
4. **Activity (optional):** _…_
5. **Activity (optional):** _…_
