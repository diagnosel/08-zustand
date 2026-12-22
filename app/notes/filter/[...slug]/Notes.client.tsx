'use client';

import { useState } from 'react';
import Link from 'next/link';
import {
  keepPreviousData,
  useMutation,
  useQuery,
  useQueryClient,
} from '@tanstack/react-query';
import { useDebouncedCallback } from 'use-debounce';
import { deleteNote, fetchNotes } from '@/lib/api/browser';
import type { NoteTag } from '@/types/note';
import SearchBox from '@/components/SearchBox/SearchBox';
import Pagination from '@/components/Pagination/Pagination';
import NoteList from '@/components/NoteList/NoteList';
import Loader from '@/components/Loader/Loader';
import ErrorMessage from '@/components/ErrorMessage/ErrorMessage';
import EmptyMessage from '@/components/EmptyMessage/EmptyMessage';
import css from '../../NotesPage.module.css';
import responsive from '@/app/Responsive.module.css';

export default function NotesClient({ tag }: { tag?: NoteTag }) {
  const [searchInput, setSearchInput] = useState('');
  const [search, setSearch] = useState('');
  const [page, setPage] = useState(1);
  const queryClient = useQueryClient();

  const { data, isPending, isFetching, isError, isPlaceholderData, refetch } =
    useQuery({
      queryKey: ['notes', tag, search, page],
      queryFn: ({ signal }) => fetchNotes({ search, page, tag, signal }),
      placeholderData: keepPreviousData,
    });

  const deleteMutation = useMutation({
    mutationFn: deleteNote,
    onSuccess: async (_note, id) => {
      if (data?.notes.length === 1 && page > 1)
        setPage((currentPage) => currentPage - 1);
      queryClient.removeQueries({ queryKey: ['note', id] });
      await queryClient.invalidateQueries({ queryKey: ['notes'] });
    },
  });

  const updateSearch = useDebouncedCallback((value: string) => {
    setSearch(value.trim());
    setPage(1);
  }, 300);

  const handleSearch = (value: string) => {
    setSearchInput(value);
    deleteMutation.reset();
    updateSearch(value);
  };

  const handlePageChange = (nextPage: number) => {
    if (isPlaceholderData) return;
    deleteMutation.reset();
    setPage(nextPage);
  };

  return (
    <main className={`${css.app} ${responsive.notesPage}`} aria-label="Notes">
      <header className={`${css.toolbar} ${responsive.toolbar}`}>
        <SearchBox value={searchInput} onChange={handleSearch} />
        {data && data.totalPages > 1 && (
          <Pagination
            totalPages={data.totalPages}
            currentPage={page}
            onPageChange={handlePageChange}
          />
        )}
        <Link className={css.button} href="/notes/action/create">
          Create note +
        </Link>
      </header>
      <section aria-label="Notes list" aria-busy={isFetching}>
        {isPending && <Loader />}
        {isFetching && !isPending && <Loader message="Updating notes..." />}
        {isError && (
          <>
            <ErrorMessage message="Could not fetch the list of notes. Please try again." />
            <button
              type="button"
              className={responsive.retryButton}
              onClick={() => void refetch()}
            >
              Try again
            </button>
          </>
        )}
        {deleteMutation.isError && (
          <ErrorMessage message="Could not delete the note. It is still saved. Try again." />
        )}
        {!isError && data && data.notes.length > 0 && (
          <NoteList
            notes={data.notes}
            onDelete={(id) => deleteMutation.mutate(id)}
            isDeleting={deleteMutation.isPending || isPlaceholderData}
          />
        )}
        {!isError && !isFetching && data?.notes.length === 0 && (
          <EmptyMessage />
        )}
      </section>
    </main>
  );
}
