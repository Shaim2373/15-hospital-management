# CarePoint — Clinic Appointment Management

A clinic appointment portfolio application using fictional sample data, with a Node.js REST API and SQLite persistence.

## Features
- Manage appointment records in the browser interface
- Change appointment status and filter the schedule
- REST API for appointment CRUD and search
- SQLite persistence for API records
- Register/login interface with bearer-token storage
- Optional API authentication enforcement

Use fictional data only. This is not a certified medical record system.

## Run locally
Requirements: Node.js 20+ and npm.

```bash
npm install
npm test
npm start
```

Open http://localhost:3000.

## API
- `GET /api/health`
- `GET /api/appointments?q=keyword`
- `GET /api/appointments/:id`
- `POST /api/appointments` — `{"patientName":"Sample Patient","doctor":"Dr Example","time":"09:00","status":"scheduled"}`
- `PATCH /api/appointments/:id`
- `DELETE /api/appointments/:id`
- `POST /api/auth/register`, `POST /api/auth/login`, `GET /api/auth/me`

## Authentication and storage
Authentication is optional by default. To require a valid bearer token for appointment API routes, set `AUTH_REQUIRED=true` and provide a random `SESSION_SECRET` of at least 32 characters.

Bash:
```bash
AUTH_REQUIRED=true SESSION_SECRET="replace-with-a-random-secret-at-least-32-chars" npm start
```

PowerShell:
```powershell
$env:AUTH_REQUIRED="true"
$env:SESSION_SECRET="replace-with-a-random-secret-at-least-32-chars"
npm start
```

Appointment records use SQLite in `data/app.sqlite`; account hashes are stored in `data/users.json`.

## Scope
Authenticated accounts currently share the same application workspace; per-user tenant/record ownership isolation is not implemented. This is a portfolio clinic demo, not a hospital information system. Never use real patient data. Add strict role-based access, audit logging, encryption, backups and compliance review before any real healthcare use.

## Stack
HTML · CSS · Vanilla JavaScript · Node.js · SQLite · Node test runner

## License
MIT
