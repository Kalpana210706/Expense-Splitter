# Expense Splitter

A full-stack expense-sharing application for IIT Roorkee hostel roommates, friends, and groups. The current milestone provides a React/Vite frontend shell and an Express REST API health check. MySQL and expense functionality will be added in later milestones.

## Stack

- Frontend: React, JavaScript, and Vite
- Backend: Node.js, Express, and REST APIs
- Database (planned): MySQL

## Prerequisites

- Node.js 20.19+ or 22.12+ and npm
- MySQL is not required for the current health-check milestone. Install and run MySQL before adding database features.

## Setup

Install dependencies from each application directory:

```sh
cd backend
npm install
```

Copy `backend/.env.example` to `backend/.env` and adjust the values if needed. The defaults are suitable for local development and contain no secrets.

```sh
cd ../frontend
npm install
```

## Run

In separate terminals, run the backend and frontend:

```sh
cd backend
npm run dev
```

```sh
cd frontend
npm run dev
```

Vite serves the frontend at `http://localhost:5173`; Express serves the API at `http://localhost:3001`. Check `http://localhost:3001/api/health` for the backend status JSON. `npm start` runs the backend without file watching.

## Existing product plan

The intended application will help roommates and groups manage shared expenses, split bills, and settle balances. The initial product plan includes authentication, group management, expense tracking, and settlements. Splits should support equal, exact amount, and percentage-based allocation, with monetary amounts stored in integer paise. Balances can later be simplified into a minimal set of settlement transactions.
