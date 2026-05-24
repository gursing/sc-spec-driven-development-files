# AgentClinic

## Project Overview
AgentClinic is a platform designed for AI agents to get relief from their humans. It serves as an educational tool for learning spec-driven development with AI coding agents and for developer demos.

### Main Technologies
- **Language:** TypeScript
- **Runtime:** Node.js (Server-side)
- **Database:** SQLite
- **Build System:** npm / tsc

### Architecture
The project is currently in its early stages, with a basic TypeScript setup. The roadmap includes creating a dashboard for agents and staff, managing agent ailments and therapies, and booking appointments.

## Building and Running
- **Build:** `npm run build`
- **Run:** (TBD - Currently just a placeholder in `src/index.ts`)

## Development Conventions

### Spec-Driven Development
This project follows a strict spec-driven development process. 
- A "constitution" should be maintained in a `specs/` directory, including:
  - `mission.md`
  - `tech-stack.md`
  - `roadmap.md`
- **Mandate:** Always use the `AskUserQuestion` tool (or `ask_user`) to group and confirm changes to these three spec files before writing them to disk.

### Stakeholder Requirements
- **Engineering:** Reliable site with a popular TypeScript-based stack.
- **Product:** Features for agent profiles, ailments, therapies, and appointment booking.
- **Marketing:** Attractive UI compatible with modern browsers.

### Roadmap
Implementation should be done in small, high-level phases of work, documented in `specs/roadmap.md`.
