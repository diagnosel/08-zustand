import type { Metadata } from 'next';
import { cache } from 'react';
import { notFound } from 'next/navigation';
import { pageMetadata } from '@/lib/metadata';
import {
  dehydrate,
  HydrationBoundary,
  QueryClient,
} from '@tanstack/react-query';
import { fetchNoteById } from '@/lib/api';
import NoteDetailsClient from './NoteDetails.client';
import css from './NoteDetails.module.css';

export const dynamic = 'force-dynamic';

interface NoteDetailsProps {
  params: Promise<{ id: string }>;
}

const getNote = cache((id: string) => fetchNoteById(id));

export async function generateMetadata({
  params,
}: NoteDetailsProps): Promise<Metadata> {
  const { id } = await params;
  const note = await getNote(id);

  if (!note) notFound();

  const summary = note.content.trim().replace(/\s+/g, ' ');
  return pageMetadata(
    `${note.title} | NoteHub`,
    summary.length > 150
      ? `${summary.slice(0, 149).trimEnd()}…`
      : summary || `Read ${note.title} in NoteHub.`,
    `/notes/${encodeURIComponent(id)}`,
  );
}

export default async function NoteDetails({ params }: NoteDetailsProps) {
  const { id } = await params;
  const queryClient = new QueryClient();
  const queryKey = ['note', id];

  const note = await getNote(id);

  if (!note) notFound();

  queryClient.setQueryData(queryKey, note);

  return (
    <main className={css.main}>
      <HydrationBoundary state={dehydrate(queryClient)}>
        <NoteDetailsClient />
      </HydrationBoundary>
    </main>
  );
}
