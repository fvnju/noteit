import { useState, useEffect, useCallback } from "react";
import type { Note } from "../types/note";
import * as db from "../lib/db";

export function useNotes() {
  const [notes, setNotes] = useState<Note[]>([]);
  const [loading, setLoading] = useState(true);

  const loadNotes = useCallback(async () => {
    try {
      const allNotes = await db.getAllNotes();
      setNotes(allNotes);
    } catch (error) {
      console.error("Failed to load notes:", error);
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    loadNotes();
  }, [loadNotes]);

  const createNote = useCallback(async (): Promise<Note> => {
    const now = Date.now();
    const newNote: Note = {
      id: crypto.randomUUID(),
      title: "Untitled",
      content: JSON.stringify([
        {
          type: "paragraph",
          content: [],
        },
      ]),
      createdAt: now,
      updatedAt: now,
    };
    await db.createNote(newNote);
    setNotes((prev) => [newNote, ...prev]);
    return newNote;
  }, []);

  const updateNote = useCallback(async (note: Note): Promise<void> => {
    const updated = { ...note, updatedAt: Date.now() };
    await db.updateNote(updated);
    setNotes((prev) =>
      prev
        .map((n) => (n.id === note.id ? updated : n))
        .sort((a, b) => b.updatedAt - a.updatedAt)
    );
  }, []);

  const deleteNote = useCallback(async (id: string): Promise<void> => {
    await db.deleteNote(id);
    setNotes((prev) => prev.filter((n) => n.id !== id));
  }, []);

  return {
    notes,
    loading,
    createNote,
    updateNote,
    deleteNote,
    refreshNotes: loadNotes,
  };
}

export function useNote(id: string | undefined) {
  const [note, setNote] = useState<Note | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    if (!id) {
      setNote(null);
      setLoading(false);
      return;
    }

    setLoading(true);
    db.getNoteById(id)
      .then((n) => setNote(n ?? null))
      .catch(console.error)
      .finally(() => setLoading(false));
  }, [id]);

  return { note, loading, setNote };
}
