import 'server-only';
import axios from 'axios';

export class NoteHubError extends Error {
  constructor(public readonly status?: number) {
    super('The NoteHub request failed.');
  }
}

export const notehub = axios.create({
  baseURL: 'https://notehub-public.goit.study/api',
  timeout: 15000,
  maxRedirects: 0,
  headers: {
    Authorization: `Bearer ${process.env.NOTEHUB_TOKEN}`,
  },
});

// Keep the upstream request configuration out of errors and logs.
notehub.interceptors.response.use(undefined, (error: unknown) => {
  throw new NoteHubError(
    axios.isAxiosError(error) ? error.response?.status : undefined,
  );
});
