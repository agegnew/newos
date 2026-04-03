# Web

Scaffolded by LTS-OS on 2026-04-03.

## Stack
- **Frontend**: nextjs on port 10006 — http://localhost:10006
- **Backend**: express on port 10007 — http://localhost:10007
- **Database**: postgresql on port 10008

## Commands

```bash
docker compose up -d       # Start all services
docker compose down        # Stop all services
docker compose logs -f     # Follow all logs
docker compose restart     # Restart all services
docker compose ps          # Check container status
```

## Database

- **Connection**: `postgresql://app_user:3b47a4915ffe3bba9ffcfae69d70d13f@localhost:10008/web`
- The `.mcp.json` in this directory configures Claude to access the database directly.

## Development

- **Frontend**: http://localhost:10006 (hot-reload enabled via volume mount)
- **Backend**: http://localhost:10007 (hot-reload via nodemon/tsx)
- All services share a Docker network for internal communication.

## Project Structure

```
web/
  frontend/          — nextjs application
  backend/           — express API server
  docker-compose.yml — Container orchestration
  .env               — Environment variables
  CLAUDE.md          — This file
  .mcp.json          — Claude MCP config for database access
```

## Ports

These ports are managed by LTS-OS. Do not change them manually.
- Frontend: 10006
- Backend: 10007
- Database: 10008
