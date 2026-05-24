# Requirements: Phase 2 Database Schema & Core Models

## Overview
Establish a robust SQLite database for AgentClinic to persist agent profiles, staff details, ailments, therapies, and appointments.

## Functional Requirements

### 1. Persistence Layer
- SQLite database stored at `data/clinic.db`.
- Database file must be initialized automatically if it doesn't exist.

### 2. Schema Entities
- **Agents & Staff Profiles:** Keep track of users with name, role (agent/staff), specialty, status, and creation date.
- **Ailments:** A library of possible ailments with severity levels (low, medium, high, critical).
- **Therapies:** A list of available therapy treatments with duration in minutes.
- **Agent Ailments:** Association linking an agent to their active ailments.
- **Appointments:** Schedule sessions between an agent, staff member, ailment, and therapy on a specified date.

### 3. Migrations & Seeding
- Structured SQL migrations executed automatically on application boot.
- Migration engine must execute sequentially and only apply pending scripts.
- Support seeding the database with pre-populated records for developer testing.

## Non-Functional Requirements
- **Type Safety:** Full TypeScript typings for all database models.
- **Transactional Migrations:** All migrations run within an SQL transaction to ensure consistency.
- **Resilient Startup:** Graceful handling of database lock states or connection errors on server boot.
