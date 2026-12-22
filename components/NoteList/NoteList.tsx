'use client';

import Link from 'next/link';
import type { Note } from '@/types/note';
import css from './NoteList.module.css';
import responsive from '@/app/Responsive.module.css';

interface NoteListProps {
  notes: Note[];
  onDelete: (id: Note['id']) => void;
  isDeleting: boolean;
}

export default function NoteList({
  notes,
  onDelete,
  isDeleting,
}: NoteListProps) {
  return (
    <ul className={`${css.list} ${responsive.noteList}`}>
      {notes.map((note) => (
        <li className={css.listItem} key={note.id}>
          <h2 className={css.title}>{note.title}</h2>
          <p className={css.content}>{note.content}</p>
          <div className={`${css.footer} ${responsive.noteActions}`}>
            <span className={css.tag}>{note.tag}</span>
            <Link className={css.link} href={`/notes/${note.id}`}>
              View details
            </Link>
            <button
              className={css.button}
              type="button"
              onClick={() => onDelete(note.id)}
              disabled={isDeleting}
              aria-label={`Delete ${note.title}`}
            >
              Delete
            </button>
          </div>
        </li>
      ))}
    </ul>
  );
}
