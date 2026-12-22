'use client';

import { useCallback, type ReactNode } from 'react';
import { useRouter } from 'next/navigation';
import Modal from '@/components/Modal/Modal';
import css from './NotePreview.module.css';
import responsive from '@/app/Responsive.module.css';

export default function NotePreviewClient({
  children,
}: {
  children: ReactNode;
}) {
  const router = useRouter();
  const close = useCallback(() => router.back(), [router]);

  return (
    <Modal label="Note preview" onClose={close}>
      <div className={`${css.container} ${responsive.previewPanel}`}>
        <div className={css.item}>
          <button type="button" className={css.backBtn} onClick={close}>
            Close
          </button>
          {children}
        </div>
      </div>
    </Modal>
  );
}
