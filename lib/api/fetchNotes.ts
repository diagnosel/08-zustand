import type { FetchNotesParams, FetchNotesResponse } from '@/types/note';
import { notehub } from './client';

export async function fetchNotes({
  page,
  search,
  tag,
  signal,
}: FetchNotesParams): Promise<FetchNotesResponse> {
  const { data } = await notehub.get<FetchNotesResponse>('/notes', {
    params: {
      page,
      perPage: 12,
      ...(search ? { search } : {}),
      ...(tag ? { tag } : {}),
    },
    signal,
  });
  return data;
}
