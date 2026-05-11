# Production MVP Frontend

Simple React + Vite frontend for the Spring Boot backend (`assignment3`), with JWT auth, role-based UI visibility, plans/orders flow, and Docker production serving via Nginx.

## Environment

Create `.env` from `.env.example`:

```bash
VITE_API_BASE_URL=http://localhost:8080
```

## Run locally

```bash
npm install
npm run dev
```

Frontend dev URL: `http://localhost:5173`  
Backend URL: `http://localhost:8080`

## Build

```bash
npm run build
```

## Docker build

```bash
docker build -t production-mvp-frontend --build-arg VITE_API_BASE_URL=http://localhost:8080 .
```

## Docker Compose

```bash
docker compose up --build
```

Frontend URL: `http://localhost:3000`  
Backend URL: `http://localhost:8080`

## CORS note

If backend blocks browser calls, allow:
- origin: `http://localhost:3000`
- methods: `GET, POST, PUT, DELETE, OPTIONS`
- headers: `Authorization, Content-Type`
