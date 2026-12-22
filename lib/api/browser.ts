import axios from 'axios';
import type {
  FetchNotesParams,
  FetchNotesResponse,
  NewNote,
  Note,
} from '@/types/note';

const api = axios.create({ baseURL: '/api/notes' });

export async function fetchNotes({
  page,
  search,
  tag,
  signal,
}: FetchNotesParams): Promise<FetchNotesResponse> {
  const { data } = await api.get<FetchNotesResponse>('', {
    params: { page, search: search || undefined, tag },
    signal,
  });
  return data;
}

export async function fetchNoteById(
  id: Note['id'],
  signal?: AbortSignal,
): Promise<Note | null> {
  try {
    const { data } = await api.get<Note>(`/${encodeURIComponent(id)}`, {
      signal,
    });
    return data;
  } catch (error) {
    if (axios.isAxiosError(error) && error.response?.status === 404)
      return null;
    throw error;
  }
}

export async function createNote(note: NewNote): Promise<Note> {
  const { data } = await api.post<Note>('', note);
  return data;
}

export async function deleteNote(id: Note['id']): Promise<Note> {
  const { data } = await api.delete<Note>(`/${encodeURIComponent(id)}`);
  return data;
}
