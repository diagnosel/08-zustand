'use client';

import css from './Loader.module.css';
interface LoaderProps {
  message?: string;
}
export default function Loader({ message = 'Loading notes...' }: LoaderProps) {
  return (
    <p className={css.message} role="status">
      {message}
    </p>
  );
}
