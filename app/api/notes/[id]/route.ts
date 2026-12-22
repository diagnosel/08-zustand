import { deleteNote, fetchNoteById } from '@/lib/api';
import { noteErrorResponse, noteResponse } from '@/lib/api/noteResponse';

type NoteRoute = { params: Promise<{ id: string }> };
const noteIdPattern = /^[A-Za-z0-9_-]+$/;

export async function GET(request: Request, { params }: NoteRoute) {
  const { id } = await params;
  if (!noteIdPattern.test(id)) {
    return noteResponse({ message: 'Invalid note ID.' }, 400);
  }

  try {
    const note = await fetchNoteById(id, request.signal);
    return note
      ? noteResponse(note)
      : noteResponse({ message: 'Note not found.' }, 404);
  } catch (error) {
    return noteErrorResponse(error);
  }
}

export async function DELETE(request: Request, { params }: NoteRoute) {
  if (request.headers.get('sec-fetch-site') === 'cross-site') {
    return noteResponse({ message: 'Open NoteHub to delete a note.' }, 403);
  }

  const { id } = await params;
  if (!noteIdPattern.test(id)) {
    return noteResponse({ message: 'Invalid note ID.' }, 400);
  }

  try {
    return noteResponse(await deleteNote(id));
  } catch (error) {
    return noteErrorResponse(error);
  }
}
