'use client';

import { useState } from 'react';
import { useMutation, useQueryClient } from '@tanstack/react-query';
import { useRouter } from 'next/navigation';
import { createNote } from '@/lib/api/browser';
import { useNoteDraftStore } from '@/lib/store/noteStore';
import { NOTE_TAGS } from '@/types/note';
import css from './NoteForm.module.css';

export default function NoteForm() {
  const router = useRouter();
  const queryClient = useQueryClient();
  const { draft, setDraft, clearDraft } = useNoteDraftStore();
  const [titleError, setTitleError] = useState('');

  const returnToNotes = () => {
    if (window.history.length > 1) {
      router.back();
    } else {
      router.replace('/notes/filter/all');
    }
  };

  const mutation = useMutation({
    mutationFn: createNote,
    onSuccess: async () => {
      clearDraft();
      await queryClient.invalidateQueries({ queryKey: ['notes'] });
      returnToNotes();
    },
  });

  const formAction = async (formData: FormData) => {
    const title = String(formData.get('title') ?? '').trim();
    const content = String(formData.get('content') ?? '');
    const tag = NOTE_TAGS.find((value) => value === formData.get('tag'));

    if (title.length < 3) {
      setTitleError('Use at least 3 characters.');
      return;
    }
    if (!tag || mutation.isPending) return;

    try {
      await mutation.mutateAsync({ title, content, tag });
    } catch {
      // Keep the draft so the user can try again.
    }
  };

  return (
    <form
      className={css.form}
      aria-busy={mutation.isPending}
      onReset={(event) => event.preventDefault()}
    >
      <div className={css.formGroup}>
        <label htmlFor="title">Title</label>
        <input
          id="title"
          type="text"
          name="title"
          className={css.input}
          value={draft.title}
          onChange={(event) => {
            setDraft({ title: event.target.value });
            setTitleError('');
          }}
          required
          minLength={3}
          maxLength={50}
          disabled={mutation.isPending}
          aria-describedby={titleError ? 'title-error' : undefined}
          aria-invalid={Boolean(titleError)}
        />
        {titleError && (
          <span id="title-error" className={css.error} role="alert">
            {titleError}
          </span>
        )}
      </div>
      <div className={css.formGroup}>
        <label htmlFor="content">Content</label>
        <textarea
          id="content"
          name="content"
          rows={8}
          className={css.textarea}
          value={draft.content}
          onChange={(event) => setDraft({ content: event.target.value })}
          maxLength={500}
          disabled={mutation.isPending}
        />
      </div>
      <div className={css.formGroup}>
        <label htmlFor="tag">Tag</label>
        <select
          id="tag"
          name="tag"
          className={css.select}
          value={draft.tag}
          onChange={(event) => {
            const tag = NOTE_TAGS.find((value) => value === event.target.value);
            if (tag) setDraft({ tag });
          }}
          disabled={mutation.isPending}
        >
          {NOTE_TAGS.map((tag) => (
            <option value={tag} key={tag}>
              {tag}
            </option>
          ))}
        </select>
      </div>
      {mutation.isError && (
        <p className={css.error} role="alert">
          Could not create the note. Your draft is still saved. Try again.
        </p>
      )}
      <div className={css.actions}>
        <button
          type="button"
          className={css.cancelButton}
          onClick={returnToNotes}
          disabled={mutation.isPending}
        >
          Cancel
        </button>
        <button
          type="submit"
          className={css.submitButton}
          formAction={formAction}
          disabled={mutation.isPending}
        >
          {mutation.isPending ? 'Creating...' : 'Create note'}
        </button>
      </div>
    </form>
  );
}
