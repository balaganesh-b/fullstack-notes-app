import React, { useEffect, useState } from "react";
import { getNotes, createNote, updateNote, deleteNote } from "./api.js";
import NoteForm from "./components/NoteForm.jsx";
import NoteList from "./components/NoteList.jsx";

function App() {
  const [notes, setNotes] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [editingNote, setEditingNote] = useState(null);

  const loadNotes = async () => {
    try {
      setLoading(true);
      const data = await getNotes();
      setNotes(data);
      setError("");
    } catch (err) {
      console.error(err);
      setError("Failed to load notes. Make sure the backend is running.");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    loadNotes();
  }, []);

  const handleCreate = async (note) => {
    try {
      const created = await createNote(note);
      setNotes((prev) => [...prev, created]);
    } catch (err) {
      console.error(err);
      setError("Failed to create note.");
    }
  };

  const handleUpdate = async (note) => {
    try {
      const updated = await updateNote(note);
      setNotes((prev) => prev.map((n) => (n.id === updated.id ? updated : n)));
      setEditingNote(null);
    } catch (err) {
      console.error(err);
      setError("Failed to update note.");
    }
  };

  const handleDelete = async (id) => {
    const confirmDelete = window.confirm("Delete this note?");
    if (!confirmDelete) return;

    try {
      await deleteNote(id);
      setNotes((prev) => prev.filter((n) => n.id !== id));
    } catch (err) {
      console.error(err);
      setError("Failed to delete note.");
    }
  };

  const onEdit = (note) => {
    setEditingNote(note);
  };

  const onCancelEdit = () => {
    setEditingNote(null);
  };

  return (
    <div className="app-container">
      <header className="app-header">
        <h1>📝 Note-taking App</h1>
        <p>Full-Stack app built with React & Node.js</p>
      </header>

      <main className="app-main">
        <section className="form-section">
          <h2>{editingNote ? "Edit Note" : "Create a Note"}</h2>
          <NoteForm
            key={editingNote ? editingNote.id : "new"}
            initialData={editingNote}
            onSubmit={editingNote ? handleUpdate : handleCreate}
            onCancel={editingNote ? onCancelEdit : null}
          />
        </section>

        <section className="list-section">
          <h2>Your Notes</h2>
          {loading && <p>Loading notes...</p>}
          {error && <p className="error-text">{error}</p>}
          {!loading && notes.length === 0 && <p>No notes yet. Create your first note!</p>}
          <NoteList notes={notes} onEdit={onEdit} onDelete={handleDelete} />
        </section>
      </main>

      <footer className="app-footer">
        <p>Built for learning and portfolio projects.</p>
      </footer>
    </div>
  );
}

export default App;
