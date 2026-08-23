# Site Diary

## How to run
- Backend:
  - Navigate to project root
  - Run `node server.js`
  - API available at http://localhost:3000
- Frontend:
  - Navigate to `frontend/vue-project`
  - Run `npm install`
  - Run `npm run dev`
  - App available at http://localhost:5173

## Features
- Add diary entries with validation:
  - Date cannot be in the future
  - Notes required, max 500 characters
- Entries stored in memory, newest first
- Frontend supports:
  - List view of entries
  - Filter by contract name
  - Summary view (entries grouped by contract with counts)

## Decisions
- Used Express for backend, Vue 3 + Vite for frontend
- In-memory storage for simplicity
- Manual CORS middleware to fix preflight issues

## AI usage
- Used AI to scaffold backend routes, fix CORS, and outline frontend steps
- Verified logic and tested endpoints manually

## Next steps (if more time)
- Add styled UI design (modern CSS or Tailwind)
- Persist data in SQLite or JSON file
- Add error handling and tests
