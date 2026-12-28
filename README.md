# Renish R — portfolio

Next.js 16, React 19 and TypeScript. Swipe through the project rail or use the arrow buttons. The fonts, profile image and project covers are local.

## Development

Use Node.js 22.6 or later. Run `npm ci`, then `npm run dev`. Run `npm test`, `npm run lint` and `npm run build` before deploying. Use `npm start` to serve the production build.

## Interactive terminal

Press Ctrl/⌘ K to focus the prompt. Enter `help` or expand the window for clickable examples. Tab completes unique prefixes, including project slugs. The arrow keys recall commands in this tab. Nothing typed is executed as shell code.

- `ls`, `find python` and `open TerraVise` explore the same repository feed as the project cards.
- `git log` displays the last five portfolio commits. `git log quickrent` reads the selected public repository from GitHub on demand. The request uses only a known slug. A link to GitHub remains available if the request fails.
- `stats` shows the most recent 28 days of contributions. Select any bar to read its count.
- `cd projects`, `whoami`, `theme` and `shuffle` work from the prompt or help window.

## Lab

The Lab section and terminal launch the same interactive tools. Use the Terminal button or Ctrl/⌘ K to return.

- `game` launches Peak Run and `glide` launches the flight game. Use the screen, controller buttons, ↑ or A to jump or climb. P toggles pause. Escape pauses a running round and exits from the paused screen. Each mode saves its own best score locally.
- `terrain` adjusts the wireframe landscape and exports the current frame as a PNG. The height field uses Canvas 2D. Animation pauses when the tab is hidden, the canvas is offscreen or the visitor prefers reduced motion.
- `audio` switches between frequency and waveform views. A silent demonstration runs until the visitor chooses an audio file. Web Audio analyzes it locally. The app never requests microphone access or uploads audio.

## Projects

Select a skill to filter the cards, or switch to the list for direct GitHub links. The TerraVise and QuickRent details link to specific lines in pinned revisions of the source.

The home page reads public, non-archived repositories owned by [ren-ishh](https://github.com/ren-ishh), excluding forks, the profile README and this portfolio. TerraVise is pinned first when present. The remaining projects follow GitHub push order. Search by repository, title or technology.

The heatmap reads the public GitHub contribution calendar hourly. It joins dates with counts from GitHub’s accessible tooltips. If the calendar markup changes or the service is unavailable, the site links to GitHub instead of showing unverified numbers.

Next.js refreshes the cached data on demand after one hour. The existing daily Vercel cron also invalidates the home page. New repositories require no code changes. Set a description and website on GitHub to populate a new card. Optional titles, cover paths, additional technologies and the local backup list live in `src/lib/github.ts`. The GitHub website field controls the live link. The page labels the backup list when the API is unavailable.

## Environment

All variables are optional for local development. Store secrets in the deployment environment or an untracked `.env.local`.

- `GITHUB_TOKEN` increases the API rate limit. Use a server-only token with public read access.
- `CRON_SECRET` authenticates Vercel's daily request to `/api/revalidate`. The endpoint rejects requests until this is set.
- `NEXT_PUBLIC_EMAILJS_SERVICE_ID`, `NEXT_PUBLIC_EMAILJS_TEMPLATE_ID` and `NEXT_PUBLIC_EMAILJS_PUBLIC_KEY` enable EmailJS. The form uses `to_name`, `from_name`, `reply_to` and `message`. Without those settings, the form opens a prefilled draft in the visitor’s mail app.

## Assets

The TerraVise cover is a custom contour illustration. The Paprish Foods cover comes from its project repository. The QuickRent cover uses a [car photograph from Unsplash](https://images.unsplash.com/photo-1503376780353-7e6692767b70).

Additional Unsplash photographs used for the backdrop and project covers

- [alpine](https://images.unsplash.com/photo-1458668383970-8ddd3927deed)
- [night](https://images.unsplash.com/photo-1519681393784-d120267933ba)
- [projects/business-card](https://images.unsplash.com/photo-1486312338219-ce68d2c6f44d)
- [projects/business-management-system-](https://images.unsplash.com/photo-1497366754035-f200968a6e72)
- [projects/student-institution-management-system](https://images.unsplash.com/photo-1497366811353-6870744d04b2)
- [projects/text-game](https://images.unsplash.com/photo-1511512578047-dfb367046420)
- [projects/portfolio2](https://images.unsplash.com/photo-1517694712202-14dd9538aa97)
- [projects/campus-connect](https://images.unsplash.com/photo-1523580494863-6f3031224c94)
- [projects/project121](https://images.unsplash.com/photo-1524178232363-1fb2b075b655)
