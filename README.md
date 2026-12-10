# Darwin Liao — Portfolio

Complete Next.js portfolio source with Projects and Experience on the landing
page and a separate Research page. Includes the matching home and research
designs, project and experience detail popups, images, résumé files, thesis PDF,
configuration files, and the dependency lockfile.

## Run locally

Use Node.js 20.9 or newer with npm. Extract this archive into a fresh folder and
open a terminal inside `PortfolioWebsite`, beside `package.json`.

```bash
npm ci
npm run dev
```

Open http://localhost:3000. No environment variables are required.

If Turbopack fails on your machine, stop the development server and run:

```bash
npm run clean
npm run dev:webpack
```

Use one development server at a time. Run commands from this project folder.

## Check and preview the production build

```bash
npm run lint
npm run typecheck
npm run build
npm start
```

The project uses Next.js static export. `npm run build` creates `out/`, which can
be uploaded to Cloudflare Pages or another static host. `npm start` serves that
export locally at http://127.0.0.1:3000 using the included Node.js preview script.
Rebuild after making changes before using the production preview.

The first build downloads the Geist fonts through `next/font/google` and needs
an internet connection. Dependency installation also requires npm registry access.

## Included changes

- Landing page with open layouts, serif headings, a flat background, plain text
  links, and a draggable gallery of four projects.
- Landing-page cards, skill bubbles, hover lifts, and entrance animations removed.
- Responsive light and dark themes, with the selected theme saved in the browser.
- Light-mode backgrounds are blended 10% toward black; dark-mode backgrounds are
  blended 10% toward white. Borders and muted text are adjusted to suit the palette.
- A scrolling technology list sits below the home introduction. It supports
  pausing, a View all layout, and a static list for reduced-motion preferences.
- Project gallery with mouse dragging, native touch scrolling, Previous/Next
  controls, keyboard navigation, and image parallax. Reduced-motion preferences
  disable parallax and smooth scrolling. Descriptions and detail links stay visible.
- Experience summaries on the landing page, with a See more dialog for each role.
- Expanded Experience popups with role background, individual problem/contribution/
  result sections and explanations of how each technology was used.
- Experience popups use a wider desktop layout and a complete technology list
  below the introduction. Their opening statistics strip has been removed.
- Western's entry includes CS3388 (Computer Graphics I) and CS3305 (Operating
  Systems) teaching assistantships alongside the graduate-research work.
- Intellijoint VIEW's About my contribution and Project Lumi's About the project
  buttons open project-specific popups using the same reusable dialog.
- DiscordQuest's About the bot popup covers the game systems, shared guilds,
  deterministic offline simulation, snapshot persistence, interactive Discord
  commands, architecture, and automated tests. Its GitHub and Progress Quest
  links appear directly below the introduction.
  Its gallery image is an original Progress Quest screenshot; the source credit
  and license are in `public/projects/discordquest/progress-quest-license.txt`.
- Reusable `DetailDialog` component with arbitrary detail content, keyboard focus
  handling, Escape and backdrop dismissal, and scroll restoration.
- Shareable experience URLs: `/#experience-western`,
  `/#experience-intellijoint`, and `/#experience-ge`.
- Shareable project URLs: `/#project-intellijoint`, `/#project-discordquest`,
  and `/#project-lumi`.
- Navigation includes Home, Experience (`/#experience`), Research
  (`/research/`), and Résumé. Projects are directly on the landing page.
- The Research page shares the home page's plain header, flat light/dark palette,
  serif headings, open layouts, and text links.
- Research includes the master's thesis, the CASCON and CSNet conference papers,
  and the undergraduate university-information RAG system.
- Project and experience popups share URL state, including Back/Forward and
  refresh behavior. Close, Escape, and backdrop clicks dismiss the active popup.
- Removed duplicate files left by earlier partial updates.
- Theme-toggle lint error corrected; preference storage being blocked no longer
  prevents toggling the theme.
- Type-check, clean, and Webpack development commands, plus a production preview
  command that supports static export.

## Where to edit

| Content or behavior | File |
| --- | --- |
| Landing-page structure | `app/page.tsx` |
| Project gallery content and image settings | `data/projectPreviews.ts` |
| Draggable gallery and image parallax | `components/ProjectGallery.tsx` |
| Landing-page layout | `app/page.module.css` |
| Scrolling technology inventory | `data/technologies.ts` |
| Technology strip and its controls | `components/TechnologyConveyor.tsx` |
| Shared experience content | `data/experience.ts` |
| Experience summaries and popup content | `components/ExperienceSection.tsx` |
| Detailed experience rendering | `components/ExperienceDetails.tsx` |
| Project popup content | `data/projectDetails.ts` |
| Project popup buttons and rendering | `components/ProjectDetails.tsx` |
| Reusable popup behavior | `components/DetailDialog.tsx` |
| Shared popup URL state | `hooks/useDetailHash.ts` |
| Navigation and theme toggle | `components/SiteNavigation.tsx` |
| Theme colors and shared base styles | `app/globals.css` |
| Research page | `app/research/page.tsx` |
| Research layout | `app/research/page.module.css` |
| Thesis, paper, and undergraduate-project content | `data/research.ts` |
| Images, résumés, and thesis PDF | `public/` |

Dependencies and generated output (`node_modules/`, `.next/`, and `out/`) are
regenerated by the commands above and are excluded from the source archive.
