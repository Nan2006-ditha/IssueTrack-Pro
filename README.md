# 🐞 Issue Tracker (MERN)

A simple bug and task tracker built with **MongoDB, Express.js, React.js and Node.js** for the Frigga Cloud Software Developer Intern assessment.

🔗 Repository:https://github.com/Nan2006-ditha/IssueTrack-Pro

## 🎯 Problem statement

Small teams often track bugs and tasks in chat messages or spreadsheets, so work gets lost and nobody is sure of the current status. Issue Tracker gives a team one place to log, assign, filter and update issues.

## ✨ Features

- ➕ Create, view, edit and delete issues
- 📝 Fields: title, description, priority (Low / Medium / High), status (Open / In Progress / Done) and assignee
- 🔄 Change an issue's status directly from its card
- 🔍 Filter by status and priority, and search by title
- 🧹 Clear filters button (appears only when a filter is active)
- 📊 Dashboard counts by status
- 💬 Filter-aware empty states, loading state and error banner
- ✅ Validation on the frontend and the backend, with clear error messages
- 📱 Responsive layout (desktop and mobile)

## 🛠️ Technologies used

| Layer | Technology |
|---|---|
| Frontend | React 18, Vite, plain CSS, Axios |
| Backend | Node.js, Express 4 (ES modules) |
| Database | MongoDB, Mongoose 8 |
| Tools | VS Code, Git, GitHub, Code0 VS Code extension |

## 🏗️ Architecture

```
React (Vite)  --Axios / JSON-->  Express REST API  --Mongoose-->  MongoDB
```

A request flows through: route, validation middleware, controller, Mongoose model. Every error ends up in one central error handler that returns a consistent JSON response.

### 📁 Folder structure

```
frigga-issue-tracker/
├── server/
│   ├── app.js                      Express app (exported so tests can use it)
│   ├── server.js                   Loads .env, connects to MongoDB, starts the server
│   ├── config/db.js                MongoDB connection
│   ├── models/Issue.js             Mongoose schema
│   ├── controllers/issueController.js   CRUD, filters and stats logic
│   ├── routes/issueRoutes.js       Route table
│   ├── middleware/validate.js      Body and id validation
│   ├── middleware/errorHandler.js  404 and central error handler
│   └── tests/validation.test.js    10 checks that need no database
├── client/
│   └── src/
│       ├── main.jsx, App.jsx, styles.css
│       ├── api/issues.js           Axios calls and error helper
│       └── components/             IssueForm, IssueList, Filters, Stats
├── docs/                           Screenshots and Code0 activity record
├── .env.example
└── README.md
```

### 🗄️ Database schema (Issue)

| Field | Type | Rules |
|---|---|---|
| title | String | required, 3-100 characters |
| description | String | up to 500 characters |
| priority | String | Low, Medium or High (default Medium) |
| status | String | Open, In Progress or Done (default Open) |
| assignee | String | up to 50 characters |
| createdAt / updatedAt | Date | added automatically |

## ⚙️ Setup and installation

Requirements: Node.js 18 or newer, and MongoDB (local or MongoDB Atlas).

```bash
git clone https://github.com/Kiranthr/frigga-issue-tracker.git
cd frigga-issue-tracker
```

### 🔐 Environment variables

| File | Variable | Example |
|---|---|---|
| server/.env | PORT | 5000 |
| server/.env | MONGO_URI | mongodb://127.0.0.1:27017/issue_tracker |
| server/.env | CLIENT_URL | http://localhost:5173 |
| client/.env (optional) | VITE_API_URL | http://localhost:5000/api |

Copy `.env.example` to `server/.env` and set your own `MONGO_URI`. Never commit `.env`.

## 🚀 Running the application

Backend:
```bash
cd server
npm install
cp .env.example .env      # on Windows: copy .env.example .env
npm run dev               # http://localhost:5000
```

Frontend (in a second terminal):
```bash
cd client
npm install
npm run dev               # http://localhost:5173
```

Open **http://localhost:5173** in your browser. Use `localhost`, not `127.0.0.1`, because the server only allows the origin set in `CLIENT_URL`.

## 📡 API documentation

Base URL: `http://localhost:5000/api`

| Method | Endpoint | Description |
|---|---|---|
| GET | /health | Health check, returns `{ "status": "ok" }` |
| GET | /issues?status=&priority=&search= | List issues (newest first), with optional filters |
| GET | /issues/stats/summary | Counts per status and total |
| GET | /issues/:id | Get one issue |
| POST | /issues | Create an issue (title required) |
| PUT | /issues/:id | Update an issue (any subset of fields) |
| DELETE | /issues/:id | Delete an issue |

Example `POST /issues` body:
```json
{ "title": "Login button not working", "description": "Nothing happens on click", "priority": "High", "assignee": "Asha" }
```

Errors return `{ "message": "...", "errors": [...] }` with status **400** (invalid input, bad id or malformed JSON), **404** (not found) or **500** (server error).

## 🧪 Testing

| Check | Result |
|---|---|
| Validation and invalid-request tests, `npm run test:validation` in `server` (10 cases, no database needed) | 10/10 passed |
| Client production build, `npm run build` in `client` | Passed |
| Live API checks against MongoDB: health, create, list, get, update, delete, stats, filters and search, invalid input, missing ids (scripted with Node `fetch` / PowerShell) | 27/27 passed |
| UI lifecycle in the browser: create, edit, change status, filter, search, delete | Passed |

The scripted API checks cover every endpoint, including the error cases (400 for short title, bad priority, malformed JSON and bad id; 404 for an unused valid id).

For convenience, an importable Postman collection with the same endpoint cases is included at [`docs/postman/issue-tracker.postman_collection.json`](docs/postman/issue-tracker.postman_collection.json). Import it, start the backend, and run the requests in order.

## 📸 Screenshots

| | |
|---|---|
| ![Home with issues](docs/01-home-with-issues.png) | ![Edit form](docs/02-edit-form.png) |
| ![Filtered board](docs/03-filtered-board.png) | ![Mobile view](docs/04-mobile-view.png) |
| ![Done filter empty state](docs/05-done-filter-empty-state.png) | ![Title search result](docs/06-title-search-result.png) |

## 🤖 AI development experience: how I used Code0

I used the **Code0 VS Code extension** (shown as "CodeZero" inside VS Code, with the Copilot provider) for five tasks. The full record with exact prompts and outputs is in [`docs/CODE0_ACTIVITIES.md`](docs/CODE0_ACTIVITIES.md).

### 1️⃣ Clear filters button
- **Task performed:** Add a button that resets the search, status and priority filters, shown only when a filter is active.
- **Prompt given to Code0:** Asked it to add a "Clear filters" button to `Filters.jsx` that resets all three filters, only visible when at least one is set, using the existing plain CSS and no new libraries.
- **How Code0 assisted:** It changed `Filters.jsx` and `styles.css`, noted that `App.jsx` needed no change, and ran the client build, which passed.
- **What I independently verified:** [CONFIRM: describe what you saw in the browser]
- **Final result:** Button implemented and the build passes.

![Code0 task 1 prompt](docs/code0-task1-clear-filters.png)
![Code0 task 1 result](docs/code0-task1-output.png)

### 2️⃣ Sort option (planned, not implemented)
- **Task performed:** Plan a newest/oldest sort option for the API and UI.
- **Prompt given to Code0:** Asked it to add an optional `sort` query parameter to `GET /api/issues` and a sort dropdown in the UI.
- **How Code0 assisted:** It produced a plan covering the controller, tests, dropdown and CSS, and I approved it. The build step then stopped because Code0 reported the repository was not checked out in its work session.
- **What I independently verified:** Confirmed that no sort code was added.
- **Final result:** Not implemented. I kept it out of the feature list and noted it under known limitations.

### 3️⃣ Validation review
- **Task performed:** Review `validate.js` and `Issue.js` for missing or weak input checks (review only, no code changes).
- **Prompt given to Code0:** Asked it to list missing or weak checks (data types, extra fields, long input) with one or two lines of explanation each, without changing code.
- **How Code0 assisted:** It listed four possible gaps: empty or non-object bodies are not checked, unknown fields are silently ignored, description and assignee length is checked before trimming, and Mongoose can cast non-strings if the middleware is bypassed.
- **What I independently verified:** [CONFIRM: which findings you accepted or ignored and why]
- **Final result:** Review recorded; no code changed by Code0.

### 4️⃣ Troubleshooting section
- **Task performed:** Draft four troubleshooting entries for this README.
- **Prompt given to Code0:** Asked it to read the README, `app.js` and `.env.example` and draft fixes for a MongoDB connection failure, a CORS error on 127.0.0.1, port 5000 in use, and a "cannot reach the server" message, without inventing features.
- **How Code0 assisted:** It drafted all four items from those files.
- **What I independently verified:** I hit the port-in-use error and the 127.0.0.1 CORS mismatch myself while developing, and corrected the port item so it also says to update `VITE_API_URL` when `PORT` changes.
- **Final result:** Troubleshooting section added below.

### 5️⃣ Filter-aware empty state
- **Task performed:** Show different empty-list text depending on whether filters are active.
- **Prompt given to Code0:** Asked it to show "No issues match your filters" when filters are active and "No issues yet. Add your first issue." otherwise, passing the needed prop from `App.jsx`.
- **How Code0 assisted:** It updated `IssueList.jsx` and `App.jsx` and ran the client build, which passed.
- **What I independently verified:** [CONFIRM: describe both messages in the browser]
- **Final result:** Implemented and the build passes.

Other AI assistants (Claude, ChatGPT and Copilot) were also used for planning, UI design and documentation. Those uses are separate from the Code0 activities above.

## 🩺 Troubleshooting

- **MongoDB connection fails:** Make sure MongoDB is running and `MONGO_URI` in `server/.env` is correct. The example value is `mongodb://127.0.0.1:27017/issue_tracker`.
- **CORS error on 127.0.0.1:** The server only allows the origin in `CLIENT_URL` (default `http://localhost:5173`). Open the app at `localhost`, or set `CLIENT_URL` to the origin you use.
- **Port 5000 already in use:** Stop the other process, or change `PORT` in `server/.env`. If you change it, also set `VITE_API_URL` in `client/.env` to the same port.
- **"Cannot reach the server" in the UI:** Check the backend is running and that `VITE_API_URL` points to it (default `http://localhost:5000/api`).

## ⚠️ Known limitations

- No authentication or user accounts
- No pagination (fine for small teams)
- Not deployed; runs locally
- Open the app at `http://localhost:5173` (`127.0.0.1` is blocked by CORS in this setup)
- Newest/oldest sorting is not implemented (see Code0 activity 2)


