# Renish R — portfolio

Next.js 16, React 19 and TypeScript. The nine interactive keycaps link to examples of my work. The keypad uses a locally rendered WebP sprite and a separate base. The fonts, profile image and project covers are local.

## Development

Use Node.js 22.6 or later. Run `npm ci`, then `npm run dev`. Run `npm test`, `npm run lint` and `npm run build` before deploying. Use `npm start` to serve the production build.

## Projects

The home page reads public, non-archived repositories owned by [ren-ishh](https://github.com/ren-ishh), excluding forks, the profile README and this portfolio. The three most recently pushed projects appear first. View all projects searches by name or technology.

Next.js refreshes the cached data on demand after one hour. The existing daily Vercel cron also invalidates the home page. New repositories require no code changes. Set a description and website on GitHub to populate a new card. Optional titles, cover paths, additional technologies and the local backup list live in `src/lib/github.ts`. The GitHub website field controls the live link. The page labels the backup list when the API is unavailable.

## Environment

All variables are optional for local development. Store secrets in the deployment environment or an untracked `.env.local`.

- `GITHUB_TOKEN` increases the API rate limit. Use a server-only token with public read access.
- `CRON_SECRET` authenticates Vercel's daily request to `/api/revalidate`. The endpoint rejects requests until this is set.
- `NEXT_PUBLIC_EMAILJS_SERVICE_ID`, `NEXT_PUBLIC_EMAILJS_TEMPLATE_ID` and `NEXT_PUBLIC_EMAILJS_PUBLIC_KEY` enable EmailJS. The form uses `to_name`, `from_name`, `reply_to` and `message`. Without those settings, the form opens a prefilled draft in the visitor’s mail app.

## Assets

The keyboard was modeled in Blender, with icons from Simple Icons and Lucide. Key coordinates in `Keypad.tsx` match the 1296 × 1166 base and a three-by-three sprite. The TerraVise and Paprish Foods covers use images from their respective project repositories. The QuickRent cover uses a [car photograph from Unsplash](https://images.unsplash.com/photo-1503376780353-7e6692767b70).
