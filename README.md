# Full-Stack Note-taking App (React + Node)

A simple **Full-Stack Note-taking Application** built with:
- **Frontend:** React (Vite)
- **Backend:** Node.js + Express
- **Storage:** JSON file (no database required)

Users can create, edit, and delete notes. Notes are saved on the server
in a JSON file so they persist between restarts.

## ✨ Features

- Add new notes with title and content
- Edit existing notes
- Delete notes
- Responsive, clean UI
- Simple REST API using Express
- Notes stored in a JSON file (`server/data/notes.json`)

---

## 🧱 Project Structure

```text
fullstack-notes-app/
├── README.md
├── .gitignore
├── server/
│   ├── package.json
│   ├── server.js
│   └── data/
│       └── notes.json
└── client/
    ├── index.html
    ├── package.json
    ├── vite.config.js
    └── src/
        ├── main.jsx
        ├── App.jsx
        ├── api.js
        ├── styles.css
        └── components/
            ├── NoteForm.jsx
            └── NoteList.jsx
```

---

## 🚀 Getting Started

You need **Node.js 16+** installed.

### 1️⃣ Backend (Server)

```bash
cd server
npm install
npm start
```

This runs the backend at: **http://localhost:5000**

### 2️⃣ Frontend (Client)

In another terminal:

```bash
cd client
npm install
npm run dev
```

This runs the frontend (Vite dev server) at: **http://localhost:5173** (default).

The frontend is configured to call the backend API at `http://localhost:5000`.

---

## 🔌 API Endpoints

Base URL: `http://localhost:5000/api/notes`

- `GET /api/notes` – Get all notes
- `POST /api/notes` – Create a new note  
  **Body:** `{ "title": "My Note", "content": "Some text" }`
- `PUT /api/notes/:id` – Update an existing note  
  **Body:** `{ "title": "Updated", "content": "Updated text" }`
- `DELETE /api/notes/:id` – Delete a note

Notes are stored in `server/data/notes.json` as an array of objects:

```json
[
  {
    "id": "1",
    "title": "First Note",
    "content": "Hello, notes app!",
    "createdAt": "2025-12-10T10:00:00.000Z",
    "updatedAt": "2025-12-10T10:00:00.000Z"
  }
]
```

---

## 🧩 Ideas to Extend

- Add user authentication (login/register)
- Use a real database (MongoDB, PostgreSQL, etc.)
- Add search and filtering
- Add categories/tags for notes
- Deploy to Render / Railway (backend) and Netlify / Vercel (frontend)

---

## 📜 License

This project is created for learning and portfolio purposes.
Feel free to fork, modify, and showcase it in your GitHub and resume.
