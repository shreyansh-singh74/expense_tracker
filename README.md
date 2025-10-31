# Expense Tracker

A full-stack expense tracking application built with Node.js/Express backend and React frontend.

## Features

- ✅ Add, edit, and delete expenses
- ✅ View total expenses
- ✅ Filter by category and month
- ✅ Dark mode toggle
- ✅ Responsive design

## Tech Stack

- **Backend**: Node.js, Express.js, MongoDB, Mongoose
- **Frontend**: React, React Router
- **Database**: MongoDB

## Setup Instructions

### Prerequisites

- Node.js (v14 or higher)
- MongoDB (running locally on port 27017)

### Installation

1. **Install backend dependencies:**
   ```bash
   npm install
   ```

2. **Install frontend dependencies:**
   ```bash
   cd client
   npm install
   cd ..
   ```

3. **Build the React app (for production):**
   ```bash
   npm run build
   ```

### Running the Application

#### Development Mode (Recommended)

1. **Start the backend server:**
   ```bash
   npm run dev
   ```
   The backend will run on `http://localhost:3000`

2. **In a new terminal, start the React development server:**
   ```bash
   npm run client
   ```
   The React app will run on `http://localhost:3000` (or another port if 3000 is taken)

#### Production Mode

1. **Build the React app:**
   ```bash
   npm run build
   ```

2. **Start the server:**
   ```bash
   npm start
   ```
   The app will be available at `http://localhost:3000`

### API Endpoints

- `GET /api/expenses` - Get all expenses
- `GET /api/expenses/:id` - Get a single expense
- `POST /api/expenses` - Create a new expense
- `PUT /api/expenses/:id` - Update an expense
- `DELETE /api/expenses/:id` - Delete an expense
- `GET /api/expenses/filter?category=...&month=...` - Filter expenses

### Project Structure

```
expense_tracker/
├── app.js              # Express server
├── models/             # MongoDB models
│   ├── Expense.js
│   └── UserModel.js
├── client/             # React frontend
│   ├── src/
│   │   ├── components/ # React components
│   │   ├── App.js
│   │   └── index.js
│   └── package.json
└── package.json
```

## Notes

- Make sure MongoDB is running before starting the server
- The database name is `expenseDB`
- In development, React runs on a separate port with proxy to backend
- In production, React is built and served as static files from Express

