# db-app

Full-stack React Router app with a SQLite database (via Node's built-in `node:sqlite`).

## Development

```bash
pnpm install
pnpm dev          # dev server with HMR at http://localhost:5173
```

Other scripts:

```bash
pnpm build        # production build to ./build
pnpm start        # serve the production build at http://localhost:3000
pnpm typecheck    # react-router typegen + tsc
pnpm lint         # oxlint
pnpm format       # oxfmt
```

## Docker

The app ships with a multi-stage `Dockerfile` and a `docker-compose.yml` that
bind-mounts `./data` into the container, so the SQLite database persists across
container restarts.

```bash
pnpm docker:up    # build image + start container (http://localhost:3000)
pnpm docker:logs  # follow container logs
pnpm docker:down  # stop and remove container
```

Equivalent raw commands:

```bash
docker compose up -d --build
docker compose logs -f
docker compose down
```

Without compose:

```bash
docker build -t db-app .
docker run -p 3000:3000 -v ./data:/app/data db-app
```

## Database

SQLite file lives at `data/app.db` (gitignored). Override the location with the
`SQLITE_DATABASE_PATH` environment variable. Tables are created automatically on
first startup (see `app/db.ts`).
