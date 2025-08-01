# TodoList App

A TODO list application built with **React** (frontend) and **Node.js/Express** (backend) with **PostgreSQL** as the database.


- **Frontend**: React with TypeScript, MUI, React Router
- **Backend**: Node.js, Express, TypeScript, Sequelize
- **Database**: PostgreSQL
- **Authentication**: JWT

## Quick Start with Docker

After configuring environment variables:

**Backend** (`backend/.env`):
```env
# Database
DB_HOST=db
DB_PORT=5432
DB_NAME=todolist_db
DB_USER=postgres
DB_PASS=password123

# Server
PORT=3000

# JWT
JWT_SECRET=your-secret
```

**Frontend** (`frontend/.env`):
```env
VITE_API_BASE_URL=http://localhost:3000
```
Run Docker Compose:

```bash
# From the backend folder
cd backend
docker-compose up -d

# From the frontend folder
cd ../frontend
docker-compose up -d
```

### Access the application

- **Frontend**: http://localhost:5173
- **Backend API**: http://localhost:3000
- **Database**: localhost:5432

## 🛠️ Local Development

### Backend

#### 1. Navigate to the backend folder
```bash
cd backend
```

#### 2. Install dependencies
```bash
npm install
```

#### 3. Configure environment variables
Create a `.env` file in the `backend` folder:

#### 4. Setup database
Create the database in PostgreSQL

##### Run migrations
```bash
npm run db:migrate
```

#### 5. Run in development mode

```bash
npm run dev
```

The server will be available at: http://localhost:3000

#### Available scripts:
- `npm run dev` - Run in development mode with hot reload
- `npm run build` - Compile TypeScript
- `npm start` - Run in production mode
- `npm run db:migrate` - Run database migrations
- `npm run db:migrate:undo` - Undo last migration

### Frontend

#### 1. Navigate to the frontend folder
```bash
cd frontend
```

#### 2. Install dependencies
```bash
npm install
```

#### 3. Configure environment variables
Create a `.env` file in the `frontend` folder

#### 4. Run in development mode
```bash
npm run dev
```

The application will be available at: http://localhost:5173

#### Available scripts:
- `npm run dev` - Run in development mode
- `npm run build` - Build for production
- `npm run preview` - Preview production build
- `npm run lint` - Run linter

## 📚 API Endpoints

For detailed API endpoints and schemas, see the [OpenAPI specification](backend/docs/openapi.yaml).