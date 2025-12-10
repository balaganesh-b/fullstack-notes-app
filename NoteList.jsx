import React from "react";

function formatDate(isoString) {
  if (!isoString) return "";
  const date = new Date(isoString);
  return date.toLocaleString();
}

function NoteList({ notes, onEdit, onDelete }) {
  if (!notes || notes.length === 0) {
    return null;
  }

  return (
    <div className="notes-grid">
      {notes.map((note) => (
        <div key={note.id} className="note-card">
          <div className="note-card-header">
            <div className="note-title">{note.title}</div>
          </div>
          <div className="note-meta">
            Created: {formatDate(note.createdAt)}
            {note.updatedAt && note.updatedAt !== note.createdAt && (
              <span> • Updated: {formatDate(note.updatedAt)}</span>
            )}
          </div>
          <div className="note-content">{note.content}</div>
          <div className="note-actions">
            <button
              className="btn btn-secondary"
              onClick={() => onEdit(note)}
            >
              Edit
            </button>
            <button
              className="btn btn-danger"
              onClick={() => onDelete(note.id)}
            >
              Delete
            </button>
          </div>
        </div>
      ))}
    </div>
  );
}

export default NoteList;
