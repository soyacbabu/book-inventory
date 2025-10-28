# Book Inventory (Node + Express + MongoDB) + React Frontend

This repo contains a backend (Express + Mongoose) and a frontend (React) for a simple book inventory app.

Quick start (run backend and frontend separately):

1) Backend
- cd backend
- copy `.env.example` to `.env` and set `MONGO_URI` (or run a local mongodb)
- npm install
- npm run dev  # or npm start

	Default backend port: 5000
	Example MongoDB URI (Atlas):
	MONGO_URI=mongodb+srv://<username>:<password>@cluster0.example.mongodb.net/book-inventory?retryWrites=true&w=majority

2) Frontend
- cd frontend
- npm install
- npm start

	Default frontend port: 3000
	The frontend expects the backend API at: http://localhost:5000/api
	If your backend runs elsewhere, set the env variable before starting the frontend:
	On PowerShell:
	$env:REACT_APP_API_URL='http://localhost:5000/api'; npm start

API endpoints:
- POST /api/books -> add book
- GET /api/books -> list books
- PUT /api/books/:id -> update
- DELETE /api/books/:id -> delete

Notes & assumptions:
- I used the DB name `book-inventory` by default. If you need the literal name `book inventory` with a space, encode it as `%20` in the URI (see `.env.example`).
- This is a minimal scaffold; run `npm install` in each folder to install dependencies.

Optional improvements:
- Add production build and proxy config for Create React App
- Add authentication and validation libraries
- Add tests and CI

Submission checklist
- Ensure `.gitignore` contains `node_modules/`, `backend/.env`, and `frontend/node_modules/` (done)
- Confirm `README.md` includes run instructions, ports, and a MongoDB URI placeholder (done)
- Tag a commit or create a GitHub release to mark this submission. Example commands:
	- git tag -a v1.0.0 -m "Submit book-inventory v1"
	- git push origin v1.0.0
	Or create a release in GitHub UI (Releases → Draft a new release)
- Take screenshots of the running app (frontend at http://localhost:3000 and backend logs) and upload them alongside the GitHub repo link if required.

Notes
- This repository uses `book-inventory` as the default database name. If you prefer a different name, update `MONGO_URI` in your `.env` accordingly.
- If you want, I can create a release tag and prepare a small PR with any final polish (toasts/dark mode) before you submit.

