# ExpenseAI - Smart Expense Tracker

ExpenseAI is a modern, premium full-stack application designed to help users track, analyze, and manage their finances with ease. It features a sleek glassmorphic user interface, dynamic financial analytics, and a secured Node/Express REST API.

---

## 🛠️ Tech Stack

### Frontend
- **Framework:** React.js (v19)
- **Styling:** Tailwind CSS (v3.4) with PostCSS and Autoprefixer
- **Routing:** React Router DOM (v7.9) for SPA client-side routing
- **Icons:** Lucide React (v0.555)
- **Bundler:** Vite (v7.2) for fast building and HMR (Hot Module Replacement)

### Backend
- **Runtime:** Node.js
- **Server Framework:** Express.js (v4)
- **Authentication:** JSON Web Tokens (JWT) for secure session tokens
- **Security:** BcryptJS for client password hashing
- **Database:** Local JSON-based Database store (seeded automatically on startup with zero local DB install dependencies)

---

## 🚀 Features Built Till Now

### 1. Unified Concurrent Execution
- Configured a workspace monorepo layout where you can build, configure, and launch the entire stack using a single command from the project root.

### 2. User Authentication & Session Security
- **JWT Protection:** Authorization headers secure all private endpoints.
- **Interactive UI:** A login and registration portal with smooth mode switching.
- **Session Recovery:** The app checks browser local storage for valid JWT tokens on mount and restores the session via the backend `/api/auth/me` endpoint.

### 3. Expense Management (CRUD)
- **Interactive Forms:** Create, view, update, and delete transactions using forms and responsive modals.
- **Advanced Filtering:** Real-time search query matching across categories, description, and title.
- **Date Range Filters:** Real-time transaction filtering between specific starting and ending dates.
- **Dynamic Sorting:** Instant sorting of items by Newest, Oldest, Highest, and Lowest amounts.

### 4. Interactive Analytics & Reports
- **Dynamic Metrics:** Auto-calculated highest and lowest spending categories dynamically.
- **Visual Breakdown:** Category percentage bars mapping out overall financial distribution.

---

## 📂 Project Structure

```text
EXPENSEAI/ (Root Directory)
├── package.json                    # Root package helper (concurrent scripts runner)
├── .gitignore                      # Git ignored files & folders
├── README.md                       # Project documentation
├── backend/                        # Express API Backend
│   ├── package.json                # Server configurations & packages
│   ├── server.js                   # Node Express entry point
│   ├── .env                        # Local port and JWT credentials
│   ├── middleware/                 # JWT validation interceptor
│   ├── models/                     # db connectors & database wrappers
│   └── routes/                     # REST API routers (auth / expenses)
└── frontend/                       # React Client Frontend
    ├── index.html                  # HTML entry point
    ├── package.json                # React package configurations
    ├── vite.config.js              # Vite bundler options
    ├── src/                        # Source folder
    │   ├── main.jsx                # React mount entry
    │   ├── App.jsx                 # App shell with providers
    │   ├── components/             # Custom layout and modal components
    │   ├── context/                # Context API state stores (Auth / Expenses / Theme)
    │   ├── pages/                  # Views (Dashboard, Expenses, Add, Reports, Settings)
    │   └── utils/                  # Fetch wrappers & helpers
```

---

## 🏃 Getting Started

### Prerequisites
Make sure you have [Node.js](https://nodejs.org/) installed.

### Installation
From the root directory of the project, run:
```bash
npm run install-all
```
*(Note: We have also pre-configured direct installation hooks if you prefer installing in separate folders).*

### Launching the Application
To run both the **Backend** (Express on port 5000) and **Frontend** (Vite on port 5173) concurrently, execute from the root directory:
```bash
npm run dev
```

### Mock Credentials
To test out the application right away, use the pre-seeded account:
- **Email:** `john.doe@example.com`
- **Password:** `password`
*(Or simply toggle to register mode to create a new profile!)*
