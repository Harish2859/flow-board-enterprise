# flow-board-enterprise

An enterprise-level flow management platform built with a decoupled architecture, featuring a backend API server and a frontend client.

---

## 🛠️ Tech Stack & Features

* **Backend (`flow-board-server`):** Node.js/Express service integrated with PostgreSQL schema, JWT authentication gateway, and Role-Based Access Control (RBAC).
* **Frontend (`flow-board`):** Web user interface for workflow and task execution management.
* **Database:** PostgreSQL for relational data storage and access control management.

---

## 📁 Repository Structure

```text
flow-board-enterprise/
├── flow-board-server/   # Backend API service (JWT Auth, RBAC, PostgreSQL integration)
├── flow-board/          # Frontend client interface
└── .gitignore           # Version control ignore configuration

```

---

## 🚀 Getting Started

### Prerequisites

* Node.js (v18+)
* PostgreSQL instance running locally or hosted

### 1. Backend Setup (`flow-board-server`)

```bash
cd flow-board-server

# Install dependencies
npm install

# Set up environment variables (.env)
# Create a .env file with your database URI and JWT secret key:
# PORT=5000
# DATABASE_URL=postgresql://user:password@localhost:5432/flowboard
# JWT_SECRET=your_jwt_secret_key

# Start the development server
npm run dev

```

### 2. Frontend Setup (`flow-board`)

```bash
cd ../flow-board

# Install dependencies
npm install

# Start the frontend application
npm start

```

---

## 🔒 Features Overview (Phase 1)

* **PostgreSQL Schema:** Structured relational models for users, roles, and enterprise flow operations.
* **JWT Auth Gateway:** Secure token-based authentication for backend requests.
* **RBAC:** Multi-level permission management controlling access to endpoints and actions.
