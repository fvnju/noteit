import { useState, useCallback } from "react";
import { NavLink, useNavigate, useLocation } from "react-router-dom";
import type { Note } from "../types/note";
import "./Sidebar.css";

interface SidebarProps {
  notes: Note[];
  onCreateNote: () => Promise<Note>;
  onDeleteNote: (id: string) => Promise<void>;
  isOpen?: boolean;
  onClose?: () => void;
}

export function Sidebar({
  notes,
  onCreateNote,
  onDeleteNote,
  isOpen = false,
  onClose,
}: SidebarProps) {
  const [search, setSearch] = useState("");
  const navigate = useNavigate();
  const location = useLocation();

  const filteredNotes = notes.filter((note) =>
    note.title.toLowerCase().includes(search.toLowerCase())
  );

  const handleCreateNote = async () => {
    const note = await onCreateNote();
    navigate(`/note/${note.id}`);
    onClose?.();
  };

  const handleNoteClick = () => {
    onClose?.();
  };

  const handleDeleteNote = useCallback(
    async (e: React.MouseEvent, noteId: string) => {
      e.preventDefault();
      e.stopPropagation();

      const isCurrentNote = location.pathname === `/note/${noteId}`;
      const noteIndex = notes.findIndex((n) => n.id === noteId);

      let nextNoteId: string | null = null;
      if (isCurrentNote && notes.length > 1) {
        if (noteIndex < notes.length - 1) {
          nextNoteId = notes[noteIndex + 1].id;
        } else if (noteIndex > 0) {
          nextNoteId = notes[noteIndex - 1].id;
        }
      }

      await onDeleteNote(noteId);

      if (isCurrentNote) {
        if (nextNoteId) {
          navigate(`/note/${nextNoteId}`);
        } else {
          navigate("/");
        }
      }
    },
    [notes, location.pathname, onDeleteNote, navigate]
  );

  const formatDate = (timestamp: number) => {
    const date = new Date(timestamp);
    const now = new Date();
    const diffDays = Math.floor(
      (now.getTime() - date.getTime()) / (1000 * 60 * 60 * 24)
    );

    if (diffDays === 0) return "Today";
    if (diffDays === 1) return "Yesterday";
    if (diffDays < 7) return `${diffDays} days ago`;
    return date.toLocaleDateString();
  };

  return (
    <aside className={`sidebar ${isOpen ? "open" : ""}`}>
      <div className="sidebar-header">
        <div className="logo">
          <svg
            width="24"
            height="24"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="2"
          >
            <path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z" />
            <polyline points="14,2 14,8 20,8" />
          </svg>
          <span>NoteIt</span>
        </div>
        <button className="new-note-btn" onClick={handleCreateNote}>
          <svg
            width="16"
            height="16"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="2"
          >
            <line x1="12" y1="5" x2="12" y2="19" />
            <line x1="5" y1="12" x2="19" y2="12" />
          </svg>
        </button>
      </div>

      <div className="search-container">
        <svg
          className="search-icon"
          width="16"
          height="16"
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth="2"
        >
          <circle cx="11" cy="11" r="8" />
          <line x1="21" y1="21" x2="16.65" y2="16.65" />
        </svg>
        <input
          type="text"
          className="search-input"
          placeholder="Search notes..."
          value={search}
          onChange={(e) => setSearch(e.target.value)}
        />
      </div>

      <nav className="notes-list">
        {filteredNotes.length === 0 && search && (
          <div className="no-results">No notes found</div>
        )}
        {filteredNotes.map((note) => (
          <NavLink
            key={note.id}
            to={`/note/${note.id}`}
            className={({ isActive }) =>
              `note-item ${isActive ? "active" : ""}`
            }
            onClick={handleNoteClick}
          >
            <div className="note-item-content">
              <span className="note-title">{note.title || "Untitled"}</span>
              <span className="note-date">{formatDate(note.updatedAt)}</span>
            </div>
            <button
              className="delete-btn"
              onClick={(e) => handleDeleteNote(e, note.id)}
              title="Delete note"
            >
              <svg
                width="14"
                height="14"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="2"
              >
                <polyline points="3,6 5,6 21,6" />
                <path d="M19,6v14a2,2,0,0,1-2,2H7a2,2,0,0,1-2-2V6M8,6V4a2,2,0,0,1,2-2h4a2,2,0,0,1,2,2V6" />
              </svg>
            </button>
          </NavLink>
        ))}
      </nav>
    </aside>
  );
}
