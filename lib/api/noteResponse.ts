import { NoteHubError } from './client';

export function noteResponse(body: unknown, status = 200) {
  return Response.json(body, {
    status,
    headers: { 'Cache-Control': 'no-store' },
  });
}

export function noteErrorResponse(error: unknown) {
  if (error instanceof NoteHubError && error.status === 404) {
    return noteResponse({ message: 'Note not found.' }, 404);
  }
  return noteResponse(
    { message: 'Could not complete the NoteHub request.' },
    502,
  );
}
