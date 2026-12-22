import { createNote, fetchNotes } from '@/lib/api';
import { noteErrorResponse, noteResponse } from '@/lib/api/noteResponse';
import { NOTE_TAGS } from '@/types/note';

export async function GET(request: Request) {
  const { searchParams } = new URL(request.url);
  const page = Number(searchParams.get('page') ?? 1);
  const search = searchParams.get('search') ?? '';
  const filter = searchParams.get('tag');
  const tag = NOTE_TAGS.find((value) => value === filter);

  if (!Number.isSafeInteger(page) || page < 1 || (filter !== null && !tag)) {
    return noteResponse({ message: 'Invalid page or tag.' }, 400);
  }

  try {
    return noteResponse(
      await fetchNotes({ page, search, tag, signal: request.signal }),
    );
  } catch (error) {
    return noteErrorResponse(error);
  }
}

export async function POST(request: Request) {
  if (request.headers.get('sec-fetch-site') === 'cross-site') {
    return noteResponse({ message: 'Open NoteHub to create a note.' }, 403);
  }

  let input: unknown;
  try {
    input = await request.json();
  } catch {
    return noteResponse({ message: 'Invalid note.' }, 400);
  }

  if (!input || typeof input !== 'object') {
    return noteResponse({ message: 'Invalid note.' }, 400);
  }
  const { title, content, tag: inputTag } = input as Record<string, unknown>;
  const tag = NOTE_TAGS.find((value) => value === inputTag);
  if (typeof title !== 'string' || typeof content !== 'string' || !tag) {
    return noteResponse({ message: 'Invalid note.' }, 400);
  }
  const trimmedTitle = title.trim();
  if (
    trimmedTitle.length < 3 ||
    trimmedTitle.length > 50 ||
    content.length > 500
  ) {
    return noteResponse({ message: 'Invalid note.' }, 400);
  }

  try {
    return noteResponse(
      await createNote({ title: trimmedTitle, content, tag }),
      201,
    );
  } catch (error) {
    return noteErrorResponse(error);
  }
}
