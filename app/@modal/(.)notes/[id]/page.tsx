import { fetchNoteById } from '@/lib/api';
import NotePreviewClient from './NotePreview.client';
import css from './NotePreview.module.css';
import responsive from '@/app/Responsive.module.css';

export const dynamic = 'force-dynamic';

export default async function NotePreview({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = await params;
  const note = await fetchNoteById(id);

  return (
    <NotePreviewClient>
      {note ? (
        <>
          <div className={css.header}>
            <h2 className={responsive.noteText}>{note.title}</h2>
          </div>
          <p className={css.tag}>{note.tag}</p>
          <p className={`${css.content} ${responsive.noteText}`}>
            {note.content}
          </p>
          <p className={css.date}>
            <time dateTime={note.createdAt}>
              {new Date(note.createdAt).toLocaleDateString('en-GB', {
                timeZone: 'UTC',
              })}
            </time>
          </p>
        </>
      ) : (
        <p role="alert">Note not found.</p>
      )}
    </NotePreviewClient>
  );
}
