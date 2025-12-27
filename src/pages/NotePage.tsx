import { useParams, useOutletContext } from "react-router-dom";
import { useCallback, useMemo } from "react";
import { NoteEditor } from "../components/NoteEditor";
import type { Note } from "../types/note";

interface LayoutContext {
  notes: Note[];
  updateNote: (note: Note) => Promise<void>;
}

export function NotePage() {
  const { id } = useParams<{ id: string }>();
  const { notes, updateNote } = useOutletContext<LayoutContext>();

  // Get note from context (shared state) for live updates
  const note = useMemo(() => notes.find((n) => n.id === id), [notes, id]);

  const handleUpdate = useCallback(
    async (updatedNote: Note) => {
      await updateNote(updatedNote);
    },
    [updateNote]
  );

  // Note not found - show loading while sidebar redirects
  if (!note) {
    return (
      <div className="page-loading">
        <div className="loading-spinner" />
      </div>
    );
  }

  return <NoteEditor key={note.id} note={note} onUpdate={handleUpdate} />;
}
