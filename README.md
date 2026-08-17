# Chairman's Run Sheet

A responsive preparation, timing, and notes workspace for a Life and Ministry Meeting chairman, designed with ASL use in mind.

## What is included

- Workbook-colored meeting sections
- Editable weekly rundown, songs, prayers, comments, participants, and part timing
- ASL title-sign guidance for talks and assignments
- Counsel-point, commendation, and counsel notes for Bible Reading and Apply Yourself assignments
- Independent timer state for every meeting part
- Local browser auto-save
- Optional Supabase email sign-in and cross-device synchronization
- Light and dark themes
- GitHub Pages deployment workflow

## Run locally

```bash
npm install
npm run dev
```

The app works immediately in local mode. Data stays in the current browser until Supabase is configured.

## Enable cross-device sync

1. Create a Supabase project.
2. Run [`supabase/schema.sql`](supabase/schema.sql) in the Supabase SQL editor.
3. Copy `.env.example` to `.env.local` and add the project URL and public anonymous key.
4. In Supabase Authentication settings, add the local and deployed app URLs as allowed redirect URLs.
5. Restart the development server.

The browser receives only the public anonymous key. Row-level security restricts each meeting document to its signed-in user.

## Deploy to GitHub Pages

1. Push the project to a GitHub repository using `main` as the default branch.
2. In repository settings, set Pages to use GitHub Actions.
3. Add `VITE_SUPABASE_URL` and `VITE_SUPABASE_ANON_KEY` as repository Actions secrets if cloud sync is enabled.
4. Run the **Deploy to GitHub Pages** workflow or push to `main`.

The Vite build uses relative asset paths, so it works on both user and project GitHub Pages URLs.

## Source note

The meeting structure follows the official Life and Ministry meeting order and chairman instructions. This independent tool is not affiliated with or endorsed by JW.ORG.
