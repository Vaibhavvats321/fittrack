# FitnessTrack

Full-stack fitness tracking app (client + server).

## Summary
This repository contains a React + Vite client and an Express/MongoDB server. The README below documents the tech stack, key dependency versions (from package.json), and commands to install, run, and build the project on Windows (PowerShell examples).

## Tech stack
- Frontend: React (with Vite)
  - UI: MUI (Material UI) and MUI X components
  - State: Redux Toolkit + react-redux, redux-persist
  - Router: react-router-dom
  - Styling: styled-components
  - Other: axios, dayjs, framer-motion
- Backend: Node.js + Express
  - Database: MongoDB (via mongoose)
  - Auth: jsonwebtoken, bcrypt
  - Utilities: dotenv, cors, nodemon (dev runtime)

## Key versions (from package.json)
Client (frontend):
- react: ^19.1.1
- vite: ^7.1.7
- @mui/material: ^7.3.4
- @mui/icons-material: ^7.3.4
- @mui/x-charts / x-date-pickers: ^8.14.1
- @reduxjs/toolkit: ^2.9.1
- react-redux: ^9.2.0
- react-router-dom: ^7.9.4
- styled-components: ^6.1.19

Server (backend):
- express: ^5.1.0
- mongoose: ^8.19.2
- jsonwebtoken: ^9.0.2
- bcrypt: ^6.0.0
- dotenv: ^17.2.3
- cors: ^2.8.5
- nodemon: ^3.1.10

Notes on Node version: package.json files do not specify an `engines` field. For these dependency versions (Vite 7 / React 19 / Express 5 / recent Mongoose), it's recommended to use a modern LTS Node.js (for example Node 18 or Node 20). If you need an exact Node version for deployment, pick an active LTS (>=18). If you use a Node version manager (nvm / nvm-windows), pin the version in your dev environment.

## Repository layout
- `/client` - React + Vite frontend
- `/server` - Express backend

## Environment variables
The server likely needs at minimum the following environment variables (create a `.env` file inside `/server`):
- MONGO_URI - MongoDB connection string
- JWT_SECRET - Secret used to sign JWT tokens
- PORT - (optional) port the Express server should listen on (defaults often to 3000/5000)

Adjust names to match your server code if it uses different variable names.

## Quick start (development)
Open two terminals (one for server, one for client). Examples below are PowerShell commands.

1) Install dependencies (client and server):

```powershell
# from repo root
cd server
npm install

# in a second terminal
cd client
npm install
```

2) Run the server (dev):

```powershell
# from server folder
# if you want live-reload and nodemon is installed as a dependency:
npx nodemon index.js

# or just run with node if you don't want autoreload:
node index.js
```

3) Run the client (dev):

```powershell
# from client folder
npm run dev
```

Vite's dev server typically serves the frontend at http://localhost:5173 by default. The backend commonly runs on port 5000 or as configured in your `.env`.

If you need to proxy API requests from the client to the server in development, add an appropriate proxy configuration to the Vite dev server or use full URLs in your frontend API calls (e.g., `http://localhost:5000/api/...`).

## Build / Production
To build the client for production and prepare the server:

```powershell
# build frontend
cd client
npm run build

# the production artifacts are in client/dist by default (Vite)
# serve them with a static server or integrate them into the Express server
```

If you want the Express server to serve the built frontend, copy or point the server's static middleware to `client/dist` (not implemented in this repo by default).

## Useful scripts (from package.json)
Client (`/client/package.json`):
- `npm run dev` - start vite dev server
- `npm run build` - produce production build
- `npm run preview` - locally preview the built production files
- `npm run lint` - run ESLint

Server (`/server/package.json`):
- No start script is defined. The `main` entry is `index.js`. Use `node index.js` or `npx nodemon index.js` during development.

## Troubleshooting
- "Missing env variables": create `.env` in `/server` and set `MONGO_URI`, `JWT_SECRET`, `PORT` as needed.
- "Frontend cannot reach backend": check ports and CORS. Ensure server `PORT` and client API base URLs match. Use `cors()` in Express (already listed as a dependency).
- "Build errors" on node-gyp native deps: ensure a compatible Node version, and that Windows build tools are installed if a native module is required.

## Next steps / suggestions
- Add a `start` and `dev` script to the server `package.json` for convenience:

```json
"scripts": {
  "start": "node index.js",
  "dev": "nodemon index.js"
}
```

- Add a minimal README in `/client` and `/server` for per-directory docs (optional).
- Add `.env.example` listing expected environment variables.

## Contact
If something in this README is incorrect (different env variable names or port choices), open the server entry point (e.g., `server/index.js`) and adjust the README accordingly.

---
Generated: README.md (automatically created from package.json metadata).