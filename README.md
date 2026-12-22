# NoteHub

A notes app built with Next.js App Router, TypeScript, Axios, TanStack Query, Zustand and CSS Modules. Search, create and delete notes, change pages and open note details. The create form saves a draft in the browser.

## Run locally

Use Node.js 22.13 or later in the Node.js 22 release line.

```sh
nvm use
npm ci
cp .env.example .env.local
```

Get a personal token from the [NoteHub API docs](https://notehub-public.goit.study/api/docs) and set it in `.env.local`:

```env
NOTEHUB_TOKEN=your_personal_notehub_token
```

Keep `.env.local` out of Git and set `NOTEHUB_TOKEN` in Vercel. Set `SITE_URL` if you use a custom domain. The app uses the Vercel production URL when available and falls back to `http://localhost:3000` for local metadata. The server uses the token to call NoteHub. The browser calls this app's `/api/notes` routes.

```sh
npm run dev
```

## Routes

- `/`: home page.
- `/notes/filter/all`: all notes with search and pagination.
- `/notes/filter/Work`: notes with the Work tag. The sidebar links to all supported tags.
- `/notes/action/create`: create a note. Cancel keeps the draft. A successful save clears it.
- `/notes/[id]`: opens a note preview from the list or shows the full details on a direct visit.
- Unmatched URLs show the custom 404 page.

## Checks

```sh
npm run format:check
npm run lint
npm run typecheck
npm run build
```

## References

- [Assignment](https://www.edu.goit.global/uk/learn/39153109/52167586/52177935/homework)
- [GoIT styles for the Zustand assignment](https://github.com/goitacademy/react-notehub-styles/tree/hw-08).
- [GoIT styles in the base project](https://github.com/goitacademy/react-notehub-styles/tree/hw-06). See `GOIT_STYLES_LICENSE` for the MIT notice.
- [Sofiia Dorosh's example](https://github.com/sofiiadorosh/06-notehub-nextjs), used as a reference for routing and hydration.
