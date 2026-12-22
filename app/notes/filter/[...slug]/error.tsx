'use client';

export default function NotesError({ reset }: { reset: () => void }) {
  return (
    <main>
      <p role="alert">Could not fetch the list of notes. Please try again.</p>
      <button type="button" onClick={reset}>
        Try again
      </button>
    </main>
  );
}
