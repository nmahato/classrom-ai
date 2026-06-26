# Classroom AI Portal

A role-based classroom portal built with Angular 21, Kendo UI, and ASP.NET Core. It provides a unified experience for admins, teachers, students, and parents with seeded demo data and a generic login flow that redirects based on the user's assigned roles.

## Features

- Role-aware dashboard for admin, teacher, student, and parent users
- Classroom, subject, module, question, test, and assignment views
- Generic login that returns available roles and redirects accordingly
- SQLite-backed sample data for local development
- Swagger UI for backend API exploration

## Project Structure

- Angular frontend in the root folder
- ASP.NET Core backend in the ClassroomApi folder
- Sample startup helper in run-local.bat

## Prerequisites

- Node.js 20+
- npm
- .NET 10 SDK

## Getting Started

1. Install frontend dependencies:

   ```bash
   npm install
   ```

2. Install backend dependencies:

   ```bash
   cd ClassroomApi
   dotnet restore
   ```

3. Start the application locally:

   ```bash
   ./run-local.bat
   ```

   This launches:
   - Frontend at http://localhost:4201/
   - API at http://localhost:5180/swagger

## Manual Run

### Frontend

```bash
npm start -- --port 4201
```

### Backend

```bash
cd ClassroomApi
dotnet run --urls http://localhost:5180
```

## Demo Login

Sample seeded users are available for local testing, including:

- Admin: admin / admin123
- Teacher: teacher / teacher123
- Student: student / student123
- Parent: parent / parent123

## Build

### Frontend

```bash
npm run build
```

### Backend

```bash
cd ClassroomApi
dotnet build
```

## API Documentation

Once the backend is running, open:

- Swagger UI: http://localhost:5180/swagger
