# CarePoint — Clinic Appointment CRUD MVP

A clinic appointment portfolio MVP using fictional sample data, with a Node.js REST API and SQLite persistence.

## Implemented
- Create, edit, delete and search appointment records
- Patient name, doctor, time and status fields
- SQLite persistence for API records
- Register/login interface with bearer-token storage
- Optional API authentication enforcement
- Responsive interface and safe text rendering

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

## Authentication and data
Authentication is optional by default. Set `AUTH_REQUIRED=true` and a random `SESSION_SECRET` of at least 32 characters to protect appointment API routes. Appointments use `data/app.sqlite`; password hashes use `data/users.json`.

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

## Not included yet
All authenticated users currently share the same dataset; per-user record ownership/isolation is not implemented. Calendar views, scheduling conflict detection, doctor/patient role separation, medical records, prescriptions, billing and audit logging. Never use real patient data. This is not a hospital information system.

## Stack
HTML · CSS · Vanilla JavaScript · Node.js · SQLite · Node test runner

## License
MIT
