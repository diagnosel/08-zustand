import type { Note } from '@/types/note';
import { notehub } from './client';

export async function deleteNote(id: Note['id']): Promise<Note> {
  const { data } = await notehub.delete<Note>(
    `/notes/${encodeURIComponent(id)}`,
  );
  return data;
}
