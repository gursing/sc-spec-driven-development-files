# Plan: Phase 2 Database Schema & Core Models

## Step-by-Step Tasks

### 1. Project Dependencies & Configuration
- [ ] Install SQLite dependencies (`better-sqlite3` and `@types/better-sqlite3`).
- [ ] Add db setup NPM script to `package.json`.

### 2. SQL Migration Scripts
- [ ] Create `src/db/migrations/001_create_agents.sql`.
- [ ] Create `src/db/migrations/002_create_ailments_and_therapies.sql`.
- [ ] Create `src/db/migrations/003_create_appointments.sql`.

### 3. Database Module Implementation
- [ ] Create TypeScript types in `src/db/types.ts`.
- [ ] Implement database connection exporter in `src/db/index.ts`.
- [ ] Implement robust SQL execution runner in `src/db/migrate.ts`.
- [ ] Implement seed data injector in `src/db/seed.ts`.
- [ ] Write the primary bootstrap file `src/db/run-setup.ts`.

### 4. Application Server Integration
- [ ] Update server entrypoint `src/index.ts` to run database migrations on server boot.
