# CarePoint — Clinic Appointment Management

Clinic appointment dashboard with fictional sample data, a browser-local demo UI, and a separately testable Node.js REST API.

## Browser UI
- Manage appointment records
- Change appointment status and filter the daily schedule
- Browser-local sample data and localStorage persistence

The browser UI currently stores demo state in localStorage; it is **not yet wired to the REST API**. Use fictional data only.

## REST API
- `GET /api/health`
- `GET /api/appointments?q=keyword`
- `GET /api/appointments/:id`
- `POST /api/appointments` — `{"patientName":"Sample Patient","doctor":"Dr Example","time":"09:00","status":"scheduled"}`
- `PATCH /api/appointments/:id`
- `DELETE /api/appointments/:id`
- Optional bearer-token authentication via `/api/auth/register`, `/api/auth/login`, and `/api/auth/me`
- SQLite persistence and request validation

## Run and test
Requirements: Node.js 20+ and npm.

```bash
npm install
npm test
npm start
```

Open http://localhost:3000.

To require authentication, set a random `SESSION_SECRET` of at least 32 characters and enable `AUTH_REQUIRED=true`.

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

Credentials are stored in `data/users.json`; appointment records use SQLite in `data/app.sqlite`.

## Limitations
The UI and API are separate; authentication is optional unless enabled. This is a portfolio demo, not a hospital information system. Never use real patient data.

## Stack
HTML · CSS · Vanilla JavaScript · Node.js · SQLite

## License
MIT
