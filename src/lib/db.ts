import { openDB, type DBSchema, type IDBPDatabase } from "idb";
import type { Note } from "../types/note";

interface NoteitDB extends DBSchema {
  notes: {
    key: string;
    value: Note;
    indexes: { "by-updated": number };
  };
}

const DB_NAME = "noteit-db";
const DB_VERSION = 1;

let dbPromise: Promise<IDBPDatabase<NoteitDB>> | null = null;

export function getDB() {
  if (!dbPromise) {
    dbPromise = openDB<NoteitDB>(DB_NAME, DB_VERSION, {
      upgrade(db) {
        const store = db.createObjectStore("notes", { keyPath: "id" });
        store.createIndex("by-updated", "updatedAt");
      },
    });
  }
  return dbPromise;
}

export async function getAllNotes(): Promise<Note[]> {
  const db = await getDB();
  const notes = await db.getAllFromIndex("notes", "by-updated");
  return notes.reverse(); // Most recent first
}

export async function getNoteById(id: string): Promise<Note | undefined> {
  const db = await getDB();
  return db.get("notes", id);
}

export async function createNote(note: Note): Promise<void> {
  const db = await getDB();
  await db.add("notes", note);
}

export async function updateNote(note: Note): Promise<void> {
  const db = await getDB();
  await db.put("notes", note);
}

export async function deleteNote(id: string): Promise<void> {
  const db = await getDB();
  await db.delete("notes", id);
}
