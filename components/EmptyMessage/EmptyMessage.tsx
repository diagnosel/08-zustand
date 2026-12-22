'use client';

import css from './EmptyMessage.module.css';
export default function EmptyMessage() {
  return (
    <p className={css.message} role="status">
      No notes found.
    </p>
  );
}
