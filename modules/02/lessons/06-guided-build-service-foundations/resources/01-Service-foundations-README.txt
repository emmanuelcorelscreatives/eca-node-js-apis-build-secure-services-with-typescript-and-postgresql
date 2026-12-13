Node.js APIs: Build Secure Services with TypeScript and PostgreSQL — Lesson 6: Guided build: Service foundations
Resource: Service foundations README
Purpose: A copyable development handoff for the demonstrated skeleton.

# order-api

Requires Node.js 24.12 or newer.

From the project folder, install the locked dependencies:

    npm ci

Create the local settings file once. On macOS or Linux:

    cp .env.example .env

In PowerShell:

    Copy-Item .env.example .env

The example sets PORT=3000. Keep .env out of version control. After changing .env, stop and restart the development process.

Check the TypeScript source:

    npm run typecheck

Start the development server:

    npm run dev

With PORT=3000, request http://127.0.0.1:3000/health in another terminal:

    curl -i http://127.0.0.1:3000/health

In PowerShell, use curl.exe instead of curl. Use the port printed by the server if you changed PORT. Stop the server with Control-C.

Verified course plan date: 2026-11-03