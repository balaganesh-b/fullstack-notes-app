const express = require("express");
const cors = require("cors");
const fs = require("fs");
const path = require("path");

const app = express();
const PORT = process.env.PORT || 5000;

app.use(cors());
app.use(express.json());

const dataDir = path.join(__dirname, "data");
const notesFilePath = path.join(dataDir, "notes.json");

// Ensure data directory and file exist
function ensureDataFile() {
  if (!fs.existsSync(dataDir)) {
    fs.mkdirSync(dataDir, { recursive: true });
  }
  if (!fs.existsSync(notesFilePath)) {
    fs.writeFileSync(notesFilePath, "[]", "utf-8");
  }
}

function readNotes() {
  ensureDataFile();
  const raw = fs.readFileSync(notesFilePath, "utf-8");
  try {
    return JSON.parse(raw);
  } catch (err) {
    console.error("Failed to parse notes.json, resetting file.", err);
    fs.writeFileSync(notesFilePath, "[]", "utf-8");
    return [];
  }
}

function writeNotes(notes) {
  fs.writeFileSync(notesFilePath, JSON.stringify(notes, null, 2), "utf-8");
}

// Simple ID generator
function generateId() {
  return Date.now().toString(36) + Math.random().toString(36).substring(2, 8);
}

// Routes
app.get("/", (req, res) => {
  res.send("Notes API is running. Use /api/notes");
});

// Get all notes
app.get("/api/notes", (req, res) => {
  const notes = readNotes();
  res.json(notes);
});

// Create note
app.post("/api/notes", (req, res) => {
  const { title, content } = req.body;
  if (!title || !content) {
    return res.status(400).json({ message: "Title and content are required." });
  }

  const notes = readNotes();
  const now = new Date().toISOString();

  const newNote = {
    id: generateId(),
    title,
    content,
    createdAt: now,
    updatedAt: now
  };

  notes.push(newNote);
  writeNotes(notes);

  res.status(201).json(newNote);
});

// Update note
app.put("/api/notes/:id", (req, res) => {
  const { id } = req.params;
  const { title, content } = req.body;

  const notes = readNotes();
  const index = notes.findIndex((n) => n.id === id);

  if (index === -1) {
    return res.status(404).json({ message: "Note not found." });
  }

  if (!title || !content) {
    return res.status(400).json({ message: "Title and content are required." });
  }

  const updatedNote = {
    ...notes[index],
    title,
    content,
    updatedAt: new Date().toISOString()
  };

  notes[index] = updatedNote;
  writeNotes(notes);

  res.json(updatedNote);
});

// Delete note
app.delete("/api/notes/:id", (req, res) => {
  const { id } = req.params;

  const notes = readNotes();
  const index = notes.findIndex((n) => n.id === id);

  if (index === -1) {
    return res.status(404).json({ message: "Note not found." });
  }

  const updatedNotes = notes.filter((n) => n.id !== id);
  writeNotes(updatedNotes);

  res.json({ message: "Note deleted." });
});

app.listen(PORT, () => {
  ensureDataFile();
  console.log(`Server running on http://localhost:${PORT}`);
});
