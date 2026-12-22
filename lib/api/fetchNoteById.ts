import type { Note } from '@/types/note';
import { NoteHubError, notehub } from './client';

export async function fetchNoteById(
  id: Note['id'],
  signal?: AbortSignal,
): Promise<Note | null> {
  try {
    const { data } = await notehub.get<Note>(
      `/notes/${encodeURIComponent(id)}`,
      {
        signal,
      },
    );
    return data;
  } catch (error) {
    if (error instanceof NoteHubError && error.status === 404) return null;
    throw error;
  }
}
