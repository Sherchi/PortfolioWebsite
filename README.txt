Experience section update

The ZIP contains the complete landing-page files from the previous update plus
the new Experience section. It can be copied into the original repository or
over the previous landing-page update.

Copy the app/, components/, and data/ folders into your repository. Merge the
folders and replace only the included files. Your existing public/ assets are
reused. No package or dependency changes are required.

Preview: npm run dev
Production check: npm run build

Main components
- components/ExperienceSection.tsx: role summaries and See more buttons.
- components/DetailDialog.tsx: a reusable controlled popup with arbitrary children.
- data/experience.ts: role details shared with the existing experience page.

The popup closes with Close, Escape, or a click on the backdrop. Tab and
Shift+Tab stay inside the popup, focus returns to the opener, and background
scrolling is restored when the popup closes or its component unmounts.

Each role has a shareable fragment URL:
/#experience-western
/#experience-intellijoint
/#experience-ge
Browser Back closes an opened role and Forward reopens it. Refreshing a role
URL opens its details again. The Experience menu now links to /#experience.
The existing /experience route is retained for old links and uses the same data.

For a future project popup, use DetailDialog with a stable id, isOpen, onClose,
title, optional eyebrow, and the project details as its children.

Optional incremental patch
If the previous landing-page ZIP has already been applied, use the included
experience-only.patch instead of copying the replacement files:

git apply --check /path/to/experience-only.patch
git apply /path/to/experience-only.patch

The patch was checked and applied against the exact previous landing-page files.
The production build and TypeScript checks passed. Browser checks covered all
three roles, both themes, keyboard focus, Escape, backdrop dismissal, history,
reloads, and 320/390 pixel popup layouts.

No commits, pushes, or deployments were performed.
