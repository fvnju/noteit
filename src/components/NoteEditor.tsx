import { useEffect, useRef, useState, useCallback } from "react";
import { useCreateBlockNote } from "@blocknote/react";
import { BlockNoteView } from "@blocknote/mantine";
import type { Note } from "../types/note";
import "@blocknote/mantine/style.css";
import "./NoteEditor.css";

interface NoteEditorProps {
  note: Note;
  onUpdate: (note: Note) => Promise<void>;
}

export function NoteEditor({ note, onUpdate }: NoteEditorProps) {
  const [title, setTitle] = useState(note.title);
  const saveTimeoutRef = useRef<ReturnType<typeof setTimeout> | null>(null);
  const noteIdRef = useRef(note.id);

  const editor = useCreateBlockNote({
    initialContent: JSON.parse(note.content),
  });

  // Reset editor when note changes
  useEffect(() => {
    if (note.id !== noteIdRef.current) {
      noteIdRef.current = note.id;
      setTitle(note.title);
      const content = JSON.parse(note.content);
      editor.replaceBlocks(editor.document, content);
    }
  }, [note.id, note.title, note.content, editor]);

  const saveNote = useCallback(
    (updatedTitle?: string, updatedContent?: string) => {
      if (saveTimeoutRef.current) {
        clearTimeout(saveTimeoutRef.current);
      }

      saveTimeoutRef.current = setTimeout(() => {
        onUpdate({
          ...note,
          title: updatedTitle ?? title,
          content: updatedContent ?? JSON.stringify(editor.document),
        });
      }, 500);
    },
    [note, title, editor, onUpdate]
  );

  const handleTitleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const newTitle = e.target.value;
    setTitle(newTitle);
    saveNote(newTitle);
  };

  const handleEditorChange = () => {
    saveNote(undefined, JSON.stringify(editor.document));
  };

  // Cleanup on unmount
  useEffect(() => {
    return () => {
      if (saveTimeoutRef.current) {
        clearTimeout(saveTimeoutRef.current);
      }
    };
  }, []);

  return (
    <div className="note-editor">
      <div className="note-editor-header">
        <input
          type="text"
          className="note-title-input"
          value={title}
          onChange={handleTitleChange}
          placeholder="Untitled"
        />
      </div>
      <div className="note-editor-content">
        <BlockNoteView editor={editor} onChange={handleEditorChange} />
      </div>
    </div>
  );
}
