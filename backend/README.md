# AI Task Processing Backend System

## Architecture
```
backend/
├── api/           # Node.js Express API Service
├── worker/        # Python Worker Service  
└── README.md
```

## Prerequisites
- MongoDB (local or MongoDB Atlas)
- Redis (local or Redis Cloud)
- Node.js 18+
- Python 3.10+

## Environment Variables
Copy `.env.example` to `.env` in both `api/` and `worker/` folders.

```
MONGO_URI=mongodb://localhost:27017/taskflow
REDIS_URL=redis://localhost:6379
JWT_SECRET=your-super-secret-jwt-key-here
PORT=5000
```

## Setup & Run

### 1. API Service (Node.js)
```bash
cd backend/api
npm install
npm start
```
API runs on http://localhost:5000

### 2. Worker Service (Python) - Run SEPARATELY
```bash
cd backend/worker
pip install -r requirements.txt
python worker.py
```

### 3. Test Flow
1. Start MongoDB + Redis
2. Start API service (`npm start`)
3. Start Worker (`python worker.py`)  
4. Register/Login via POST /api/auth/register, /api/auth/login
5. Create task: POST /api/tasks {title, input, operation}
6. Watch task status change from pending → running → success

## API Endpoints
```
POST /api/auth/register    # Create account
POST /api/auth/login       # Login (JWT cookie)
GET  /api/tasks            # Get user tasks
POST /api/tasks            # Create task (queues job)
```

## Operations
- `uppercase` - Convert to UPPERCASE
- `lowercase` - convert to lowercase  
- `reverse` - Reverse string
- `wordcount` - Count words

## Folder Structure Details
- `api/config/` - DB/Redis connections
- `api/models/` - Mongoose schemas
- `api/controllers/` - Request handlers
- `api/middleware/` - Auth/Rate limiting
- `api/services/` - BullMQ queue service

