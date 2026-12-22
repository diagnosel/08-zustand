import type { Metadata } from 'next';
import { pageMetadata } from '@/lib/metadata';
import {
  dehydrate,
  HydrationBoundary,
  QueryClient,
} from '@tanstack/react-query';
import { fetchNotes } from '@/lib/api';
import { notFound } from 'next/navigation';
import { NOTE_TAGS } from '@/types/note';
import NotesClient from './Notes.client';

export const dynamic = 'force-dynamic';

interface FilteredNotesProps {
  params: Promise<{ slug: string[] }>;
}

function getFilter(slug: string[]) {
  const [filter] = slug;
  const tag = NOTE_TAGS.find((noteTag) => noteTag === filter);

  if (slug.length !== 1 || (filter !== 'all' && !tag)) {
    notFound();
  }

  return { filter, tag };
}

export async function generateMetadata({
  params,
}: FilteredNotesProps): Promise<Metadata> {
  const { filter, tag } = getFilter((await params).slug);
  return pageMetadata(
    tag ? `${tag} notes | NoteHub` : 'All notes | NoteHub',
    tag
      ? `Browse notes tagged ${tag} in NoteHub.`
      : 'Browse and search all your notes in NoteHub.',
    `/notes/filter/${encodeURIComponent(filter)}`,
  );
}

export default async function FilteredNotes({ params }: FilteredNotesProps) {
  const { filter, tag } = getFilter((await params).slug);
  const queryClient = new QueryClient();
  const queryKey = ['notes', tag, '', 1];

  await queryClient.prefetchQuery({
    queryKey,
    queryFn: ({ signal }) => fetchNotes({ search: '', page: 1, tag, signal }),
  });

  // Prefetch stores errors instead of throwing them to the route boundary.
  if (queryClient.getQueryState(queryKey)?.status === 'error') {
    throw new Error('Please try again later.');
  }

  return (
    <HydrationBoundary state={dehydrate(queryClient)}>
      <NotesClient key={filter} tag={tag} />
    </HydrationBoundary>
  );
}
