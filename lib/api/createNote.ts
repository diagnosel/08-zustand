import type { NewNote, Note } from '@/types/note';
import { notehub } from './client';

export async function createNote(note: NewNote): Promise<Note> {
  const { data } = await notehub.post<Note>('/notes', note);
  return data;
}
