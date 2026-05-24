# Plan: Phase 1 Server Foundation Setup

## Proposed Architecture
We will set up Express.js as the core web application framework for AgentClinic. 

## Step-by-Step Tasks

### 1. Specification & Tech Stack Alignment
- [x] Update `specs/tech-stack.md` to specify Express.js.

### 2. Configuration & Dependencies
- [x] Configure `tsconfig.json` for compilation to `dist/`.
- [x] Configure dependencies in `package.json`:
  - `express` for HTTP routing.
  - `@types/express`, `@types/node`, `typescript` for type safety.
  - `ts-node-dev` for real-time development reload.
  - `rimraf` for workspace cleanup.
- [x] Install dependencies using local cache directory to avoid system-level permissions conflict.

### 3. Server Implementation
- [x] Create server entrypoint at `src/index.ts`.
- [x] Define `/health` check route.
- [x] Start Express server on default port `3000` or environment port.
