import 'server-only';
import type { Metadata } from 'next';

const vercelUrl = process.env.VERCEL_PROJECT_PRODUCTION_URL;
export const metadataBase = new URL(
  process.env.SITE_URL ||
    (vercelUrl ? `https://${vercelUrl}` : 'http://localhost:3000'),
);

export function pageMetadata(
  title: string,
  description: string,
  path: string,
): Metadata {
  return {
    title,
    description,
    alternates: { canonical: path },
    openGraph: {
      title,
      description,
      url: path,
      images: [
        {
          url: 'https://ac.goit.global/fullstack/react/notehub-og-meta.jpg',
          alt: 'NoteHub',
        },
      ],
    },
  };
}
