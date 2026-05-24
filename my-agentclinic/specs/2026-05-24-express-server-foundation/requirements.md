# Requirements: Phase 1 Server Foundation Setup

## Overview
Set up a robust, scalable backend server foundation for AgentClinic using Express.js and TypeScript.

## Functional Requirements
1. **HTTP Server:** A running Express server capable of handling JSON payloads.
2. **Health Check Endpoint:**
   - URL: `/health`
   - Method: `GET`
   - Response status: `200 OK`
   - Response format: JSON
   - Response payload:
     ```json
     {
       "status": "ok",
       "message": "AgentClinic Server is running"
     }
     ```

## Non-Functional Requirements
1. **TypeScript Support:** Full server-side TypeScript compilation and execution support.
2. **Hot-Reloading:** Fast development cycle with automatic server restarts when code changes.
3. **Build System:** Production compilation step converting TypeScript (`.ts`) files to JavaScript (`.js`) in a separate build folder (`dist/`).
4. **Code Cleanliness:** Clean workspace with build directories removed before compiling.
