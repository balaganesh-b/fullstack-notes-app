const API_BASE = "http://localhost:5000/api/notes";

export async function getNotes() {
  const res = await fetch(API_BASE);
  if (!res.ok) {
    throw new Error("Failed to fetch notes");
  }
  return res.json();
}

export async function createNote(note) {
  const res = await fetch(API_BASE, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(note),
  });
  if (!res.ok) {
    throw new Error("Failed to create note");
  }
  return res.json();
}

export async function updateNote(note) {
  if (!note.id) throw new Error("Note ID is required for update.");
  const res = await fetch(`${API_BASE}/${note.id}`, {
    method: "PUT",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ title: note.title, content: note.content }),
  });
  if (!res.ok) {
    throw new Error("Failed to update note");
  }
  return res.json();
}

export async function deleteNote(id) {
  const res = await fetch(`${API_BASE}/${id}`, {
    method: "DELETE",
  });
  if (!res.ok) {
    throw new Error("Failed to delete note");
  }
  return res.json();
}
