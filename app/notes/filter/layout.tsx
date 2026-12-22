import type { ReactNode } from 'react';
import css from './LayoutNotes.module.css';
import responsive from '@/app/Responsive.module.css';

export default function NotesLayout({
  children,
  sidebar,
}: {
  children: ReactNode;
  sidebar: ReactNode;
}) {
  return (
    <div className={`${css.container} ${responsive.filterLayout}`}>
      <aside className={`${css.sidebar} ${responsive.sidebar}`}>
        {sidebar}
      </aside>
      <div className={`${css.notesWrapper} ${responsive.notesWrapper}`}>
        {children}
      </div>
    </div>
  );
}
