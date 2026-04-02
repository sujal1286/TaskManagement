# Task Management API

This project is a backend API for a simple task management application. It was built with Node.js, Express, TypeScript, Drizzle ORM, and MySQL.

The application supports:

- creating tasks
- listing all tasks
- fetching a task by id
- updating task details
- marking a task as completed
- deleting a task
- optional task category and due date

## Tech Stack

- Node.js
- Express 5
- TypeScript
- Drizzle ORM
- MySQL 8
- Docker Compose
- Zod
- Swagger UI

## Prerequisites

Before running the project, make sure these are installed on your machine:

- Node.js 18+ or newer
- npm
- Docker Desktop

If you are using PowerShell and `npm` is blocked by execution policy, use `npm.cmd` instead of `npm`.

## Project Setup

### 1. Clone the project

```bash
git clone <your-repository-url>
cd TaskManagement
```

If you already have the project folder, just open a terminal in:

```powershell
d:\IntenShipAssignment\TaskManagement
```

### 2. Install dependencies

```bash
npm install
```

If PowerShell blocks `npm`, run:

```powershell
npm.cmd install
```

### 3. Check the environment file

The project uses `.env` / `.env.example`.

Current local values:

```env
LOG_LEVEL='info'
NODE_ENV='development'
PORT='9000'
CORS_ORIGIN='http://localhost:3000'
DATABASE_URL='mysql://task_user:task_password@localhost:3307/task_management'
```

You usually do not need to change anything for local setup unless you want different database credentials or a different port.

## Database Setup with Docker

The database runs through Docker Compose. The container uses:

- MySQL image: `mysql:8.0`
- container name: `task_management_mysql`
- host port: `3307`
- database name: `task_management`
- username: `task_user`
- password: `task_password`

### 4. Start Docker Desktop

Open Docker Desktop and wait until it is fully running.

### 5. Start the MySQL container

```bash
docker compose up -d
```

Or with the package script:

```bash
npm run db:up
```

On PowerShell:

```powershell
npm.cmd run db:up
```

### 6. Check container status

```bash
docker compose ps
```

You should see the `mysql` service running.

### 7. Run database migrations

```bash
npm run db:migrate
```

Or in PowerShell:

```powershell
npm.cmd run db:migrate
```

This creates the `tasks` table in MySQL.

## Important Note About Docker Volume Reset

If you get an error like:

```txt
Access denied for user 'task_user'
```

it usually means MySQL was already initialized earlier with old credentials and Docker kept the old database volume.

In that case, reset the container and volume:

```bash
docker compose down -v
docker compose up -d
npm run db:migrate
```

PowerShell version:

```powershell
docker compose down -v
docker compose up -d
npm.cmd run db:migrate
```

`down -v` removes old database data, so use it only if you are okay resetting the local database.

## Running the Application

### 8. Start the development server

```bash
npm run dev
```

PowerShell version:

```powershell
npm.cmd run dev
```

If everything is working, the API will start on:

- API base URL: `http://localhost:9000/api/v1`
- Swagger docs: `http://localhost:9000/api/docs`
- Health route: `http://localhost:9000/api/v1/health`

## Step-by-Step Quick Start

If you want the shortest path from zero to running app, use this exact order:

```powershell
cd d:\IntenShipAssignment\TaskManagement
npm.cmd install
docker compose up -d
docker compose ps
npm.cmd run db:migrate
npm.cmd run dev
```

If MySQL credentials fail:

```powershell
docker compose down -v
docker compose up -d
npm.cmd run db:migrate
npm.cmd run dev
```

## API Endpoints

### Health

- `GET /api/v1/health`
- `GET /api/v1/health/detailed`

### Tasks

- `POST /api/v1/tasks`
- `GET /api/v1/tasks`
- `GET /api/v1/tasks/:taskId`
- `PATCH /api/v1/tasks/:taskId`
- `PATCH /api/v1/tasks/:taskId/complete`
- `DELETE /api/v1/tasks/:taskId`

## Example Request

### Create a task

Send this JSON body:

```json
{
  "title": "Finish internship assignment",
  "description": "Complete CRUD API and verify all routes",
  "category": "Interview",
  "dueDate": "2026-04-10T09:00:00.000Z"
}
```

Example with `curl`:

```bash
curl -X POST http://localhost:9000/api/v1/tasks ^
  -H "Content-Type: application/json" ^
  -d "{\"title\":\"Finish internship assignment\",\"description\":\"Complete CRUD API and verify all routes\",\"category\":\"Interview\",\"dueDate\":\"2026-04-10T09:00:00.000Z\"}"
```

If you use Swagger UI, open:

```txt
http://localhost:9000/api/docs
```

Then choose the `POST /api/v1/tasks/` endpoint, click `Try it out`, fill the request body, and execute.

## Validation Rules

- `title` is required
- `title` cannot be empty
- `taskId` must be a positive integer
- a completed task cannot be marked as completed again
- `dueDate` must be a valid date if provided

If you send `POST` or `PATCH` without a body, the API returns:

```txt
Request body is required
```

## Available Scripts

- `npm run dev` starts the development server
- `npm run build` builds the project into `dist`
- `npm run start` runs the built project
- `npm run typecheck` runs TypeScript checks
- `npm run lint:check` runs ESLint
- `npm run lint:fix` fixes ESLint issues
- `npm run format:check` checks formatting
- `npm run format:fix` formats files
- `npm run db:generate` generates a new Drizzle migration
- `npm run db:migrate` runs migrations
- `npm run db:studio` opens Drizzle Studio
- `npm run db:up` starts the MySQL container
- `npm run db:down` stops the MySQL container
- `npm run docs` regenerates Swagger JSON

## Project Structure

- `src/app.ts` configures middleware and routes
- `src/server.ts` starts the HTTP server
- `src/routes` contains route definitions
- `src/controllers` contains route handlers
- `src/services` contains business logic and database queries
- `src/validators` contains request validation
- `src/drizzle/schemas` contains database schemas
- `src/drizzle/migrations` contains SQL migrations
- `src/middlewares` contains global middleware
- `src/configs` contains environment, database, and Swagger setup
- `src/utils` contains shared helpers

## Build for Production

To create a production build:

```bash
npm run build
```

To run the built app:

```bash
npm run start
```

PowerShell version:

```powershell
npm.cmd run build
npm.cmd run start
```

## Stopping the Project

To stop the Node server, press `Ctrl + C`.

To stop the Docker container:

```bash
docker compose down
```

If you also want to remove the database volume:

```bash
docker compose down -v
```

## Troubleshooting

### 1. `Access denied for user 'task_user'`

Reset the MySQL volume:

```bash
docker compose down -v
docker compose up -d
npm run db:migrate
```

### 2. `Request body is required`

Make sure you send JSON in the request body and include:

```txt
Content-Type: application/json
```

### 3. Swagger opens but POST request fails

Use the `Try it out` button and make sure the request body is filled before executing.


## Summary

To run this project from scratch:

1. Install dependencies
2. Start Docker
3. Run MySQL with Docker Compose
4. Run migrations
5. Start the server
6. Open Swagger and test the endpoints
