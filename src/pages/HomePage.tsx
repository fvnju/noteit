import { useOutletContext } from "react-router-dom";
import { EmptyState } from "../components/EmptyState";
import type { Note } from "../types/note";

interface LayoutContext {
  notes: Note[];
  createNote: () => Promise<Note>;
}

export function HomePage() {
  const { notes, createNote } = useOutletContext<LayoutContext>();

  return <EmptyState onCreateNote={createNote} />;
}
