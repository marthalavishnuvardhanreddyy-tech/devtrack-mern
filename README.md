# DevTrack — Cloud & Engineering Task / Incident Tracker

DevTrack is a full-stack **MERN** (MongoDB, Express.js, React.js, Node.js) web application designed for engineering and DevOps teams to track incidents, bugs, security items, and feature tasks in one place.

## Problem Statement
Engineering and cloud operations teams often juggle incident triage, DevOps maintenance, and feature delivery across scattered notes. DevTrack provides a lightweight, structured board to log tasks with priority, category, status, assignee, and due dates, alongside real-time summary metrics and filtering.

## Features
- **Full CRUD Operations**: Create, read, update, and delete tasks/incidents.
- **Real-Time Summary Dashboard**: Live counts for Total, Open, In Progress, Resolved, and Critical Active items.
- **Multi-Criteria Filtering & Search**: Filter by status, priority, category (`Incident`, `DevOps`, `Bug`, `Feature`, `Security`), and keyword search across title, description, and assignee.
- **Quick Status Updates**: Change task status directly from any task card.
- **Validation & Error Handling**: Client-side form validation, Mongoose schema validation, and centralized Express error-handling middleware.

## Technologies Used
- **Frontend**: React 18, Vite, CSS3
- **Backend**: Node.js, Express.js
- **Database**: MongoDB, Mongoose ODM
- **Testing**: Node.js built-in test runner (`node --test`)

## Application Architecture
```text
devtrack-mern/
├── client/                  # React + Vite frontend
│   ├── src/
│   │   ├── api/taskApi.js   # Fetch wrapper for /api/tasks
│   │   ├── components/      # StatsBar, TaskForm, TaskCard
│   │   ├── App.jsx          # Main state & layout
│   │   └── index.css        # Responsive styling
│   └── vite.config.js       # Dev proxy to backend (/api -> :5000)
└── server/                  # Express + MongoDB backend
    ├── src/
    │   ├── config/db.js     # MongoDB connection
    │   ├── controllers/     # Request handlers (CRUD + stats)
    │   ├── middleware/      # 404 & centralized error handler
    │   ├── models/Task.js   # Mongoose schema & validations
    │   ├── routes/          # REST API routes (/api/tasks)
    │   ├── app.js           # Express app configuration
    │   └── server.js        # Server entry point
    └── tests/task.test.js   # API endpoint tests
```

## Setup & Installation

### Prerequisites
- Node.js (v18+ recommended)
- MongoDB (local instance or MongoDB Atlas connection string)

### 1. Backend Setup
```bash
cd server
npm install
cp .env.example .env   # Update MONGO_URI if using MongoDB Atlas
npm run dev            # Starts Express server on http://localhost:5000
```

### 2. Frontend Setup
```bash
cd client
npm install
npm run dev            # Starts Vite dev server on http://localhost:5173
```

### 3. Run Backend Tests
```bash
cd server
npm test
```

## API Endpoints
| Method | Endpoint | Description |
| --- | --- | --- |
| `GET` | `/api/health` | Health check |
| `GET` | `/api/tasks` | List tasks (supports `status`, `priority`, `category`, `search`) |
| `GET` | `/api/tasks/stats` | Get summary counts |
| `GET` | `/api/tasks/:id` | Get a single task |
| `POST` | `/api/tasks` | Create a new task |
| `PUT` | `/api/tasks/:id` | Update a task |
| `DELETE` | `/api/tasks/:id` | Delete a task |

## Known Limitations
- No user authentication/role-based access control (single-workspace board).
- Filtering is performed via query parameters on each request without pagination.

## Screenshots / Demo
> Add screenshots or a short screen recording link here before submitting.

## AI Development Experience (Code0)
During development, the **Code0 VS Code Extension** (`frigga.code0`) was used to assist with architecture, implementation, and debugging.

*(Update the 3–5 entries below with your exact observations after running and reviewing the code in VS Code with Code0):*

1. **Mongoose Schema & Validation Design**
   - **How Code0 helped**: Assisted in structuring `Task.js` with enum constraints, string length limits, and timestamps.
   - **Independently verified**: Tested invalid payloads (e.g., short title, invalid priority) against `POST /api/tasks` to confirm `400` responses.
   - **Outcome**: Clean, consistent validation errors returned to the frontend.

2. **Centralized Express Error Handling**
   - **How Code0 helped**: Generated the `errorHandler.js` middleware pattern for `ValidationError` and `CastError`.
   - **Independently verified**: Sent malformed ObjectIds to `GET /api/tasks/:id` and unknown routes to confirm JSON error responses.
   - **Outcome**: Predictable API error format across all endpoints.

3. **React State & Filtering Workflow**
   - **How Code0 helped**: Structured `App.jsx` with `useCallback` and `taskApi.js` for synchronized task list and stats updates.
   - **Independently verified**: Tested creating, editing, quick-status updating, and deleting tasks in the UI.
   - **Outcome**: Responsive UI with immediate stats synchronization.
