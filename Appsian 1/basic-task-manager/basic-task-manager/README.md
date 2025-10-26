# Basic Task Manager

A simple full-stack **Task Manager** app built with:

* **Backend:** .NET 8 Minimal API (in-memory)
* **Frontend:** React + TypeScript + Tailwind CSS

## Structure

```
basic-task-manager/
  backend/   → .NET 8 API
  frontend/  → React + TypeScript + Tailwind
```

## Prerequisites

* [.NET 8 SDK](https://dotnet.microsoft.com/)
* Node.js (LTS) + npm

## Run Backend

```bash
cd backend
dotnet run --project TaskApi.csproj
```

API runs at **[http://localhost:5000](http://localhost:5000)**

**Endpoints**

* `GET /api/tasks` – list tasks
* `POST /api/tasks` – create `{ "description": "text" }`
* `PUT /api/tasks/{id}/toggle` – toggle completion
* `DELETE /api/tasks/{id}` – delete task

## Run Frontend

```bash
cd frontend
npm install
npm start
```

Open **[http://localhost:3000](http://localhost:3000)**
(Backend expected at `http://localhost:5000`)

## Notes

* Tailwind configured via `tailwind.config.cjs`
* Data resets when backend restarts
* Update `baseURL` in `frontend/src/App.tsx` if backend port changes

## Troubleshooting

* Ensure backend runs before starting frontend
* Run `npm install` if missing scripts


