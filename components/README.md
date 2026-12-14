# Portfolio component reference

The page files contain content and component arguments. Reusable layout code
lives in `Portfolio.tsx`, while the CSS is divided by responsibility under
`components/styles`.

## Page shell and hero

```tsx
<PortfolioPage>
  <PageHero
    eyebrow="Selected projects"
    title="Systems I've designed and built."
    aside="A short page description."
    actions={[{ href: "/#work", label: "View projects" }]}
  />
</PortfolioPage>
```

## Standard section

```tsx
<Section alternate>
  <SectionHeader
    eyebrow="Publications"
    title="Published research"
    meta="Peer-reviewed work"
  />
  <YourContent />
</Section>
```

Use `alternate` for the slightly lighter section background. `Section` adds the
standard border, width and vertical spacing.

## Numbered rows

```tsx
<NumberedSection
  eyebrow="Areas of work"
  title="What I focus on."
  items={[
    {
      title: "Full-stack development",
      description: "Frontend, backend and API work.",
      accent: "lime",
    },
  ]}
/>
```

Available accent names are `lime`, `violet`, `amber` and `blue`.

## Landing page

The landing page lives in `app/page.tsx` and `app/page.module.css`. It uses open
project layouts and plain technology text. The older preview and technology-chip
components remain available for the other page layouts.

## Project case study

```tsx
<ProjectCaseStudy
  number="01"
  category="Cybersecurity / Machine Learning"
  overline="Master's thesis project"
  title="OTA-Sentinel"
  description="Short project description."
  details={[
    { label: "Problem", value: "What the project addresses" },
    { label: "Approach", value: "How it works" },
  ]}
  technologies="Python / TensorFlow"
  accent="lime"
  action={{ href: "/research", label: "Read the research" }}
  visual={{
    variant: "pipeline",
    title: "OTA-Sentinel",
    meta: "System overview",
    footer: "Replace with project image",
  }}
/>
```

Visual variants are `pipeline`, `bars` and `leaderboard`. Use `reverse` to put
the project description before the visual on desktop, and `alternate` to use the
alternate section background.

`ProjectCardGrid` remains available for layouts that need a responsive grid.
The landing page uses its own open project layout, while the Research page uses
`ProjectCaseStudy` for the thesis details.

## Experience timeline

Edit the `experiences` array in `data/experience.ts` for the landing-page
`ExperienceSection` and its popups.
Give each entry a unique `id` and a short `preview` for the landing-page summary.
`ExperienceTimeline` remains available as a reusable component.

`ExperienceDetails` renders the expanded popup. Each entry's `details` contains
background paragraphs, individual problems and contributions, technology-use
explanations, and optional teaching courses and responsibilities.
The existing `contributions` and `technologies` fields remain available for the
reusable timeline. The `technologies` string also supplies the complete technology
list near the top of the popup; separate entries with ` / ` so names such as
`TCP/IP` stay intact.

Keep course subject descriptions in `teaching.courses[].focus`. Record confirmed
TA duties in `teaching.responsibilities` or the individual course's
`responsibilities` array, so curriculum descriptions stay distinct from personal
teaching responsibilities. Do not use in-popup hash links for section navigation:
the URL hash selects the active project or experience dialog.

## Detail popups

`DetailDialog` is a controlled component that accepts an `id`, `isOpen`,
`onClose`, `title`, an optional `eyebrow`, and arbitrary children. Both
`ExperienceSection` and `ProjectDetails` use it.

Set `size="wide"` for the Experience dialog. The default is 46rem wide and the
wide variant is 52rem; both use the same viewport-based width cap on small screens.

Edit project details in `data/projectDetails.ts`. Place a `ProjectDetailsButton`
where the trigger belongs and render `ProjectDetails` once on the page:

```tsx
<ProjectDetailsButton projectId="intellijoint" className={styles.projectLink}>
  About my contribution
</ProjectDetailsButton>
<ProjectDetails />
```

`hooks/useDetailHash.ts` keeps the buttons, project popup, and experience popup
in sync with the URL. Project links use `/#project-intellijoint`,
`/#project-discordquest`, and `/#project-lumi`. Project details can include an
optional image caption and external links below the introduction. Close returns to `#work`;
Back/Forward and refreshing a project link restore the selected details.

## Research page

Edit `data/research.ts` to update the master's thesis, the two conference papers,
and the undergraduate RAG project. The page's open layouts live in
`app/research/page.tsx` and `app/research/page.module.css`.

The CASCON paper links to its official conference listing; the CSNet paper links
to its DOI. The thesis PDF is served from `public/`, and the undergraduate project
links to its GitHub repository. Change a paper's `href` and `linkLabel` when a new
publication link becomes available.

Home and Research use the same plain navigation and flat palette. The
`data-landing-page` and `data-research-page` attributes select that shared palette
in `app/globals.css`. Neither page uses the template's entrance animation.

## Technology conveyor

Edit the labels in `data/technologies.ts`. `TechnologyConveyor` displays one
accessible list and an aria-hidden duplicate for the continuous CSS loop. Its
Pause/Resume control preserves the current animation position, while View all
switches to a wrapped list. Reduced-motion preferences automatically show the
static layout and hide the animation controls. Styling and animation speed live
in `styles/TechnologyConveyor.module.css`.

## Call to action

```tsx
<SplitCta
  eyebrow="Contact"
  title="Interested in working together?"
  action={{ href: "mailto:you@example.com", label: "Send an email" }}
/>
```

## Styling

The styles are organized as follows:

- `PortfolioShared.module.css`: page shell, heroes, sections, links, numbered
  rows, detail lists and calls to action.
- `HomePage.module.css`: home-page preview panels.
- `ProjectsPage.module.css`: project case studies and project visuals.
- `ExperiencePage.module.css`: professional-experience timeline.
- `ResearchPage.module.css`: publications, conferences and research areas.
- `SiteNavigation.module.css`: top navigation and theme toggle.
- `ProjectDetails.module.css`: project popup content.

Site-wide theme variables, base element rules and light/dark palettes remain in
`app/globals.css`.

## ProjectGallery

`ProjectGallery` displays the entries in `data/projectPreviews.ts` in a native
horizontally scrollable list. Visitors can drag the images with a mouse, swipe
with touch, use Previous/Next, or focus the gallery and press Left/Right or
Home/End. Text remains selectable, and links and popup buttons keep their normal
interaction. The existing project IDs and detail hashes are preserved.
The first and last projects stop centred in the viewport; the navigation controls
centre each project using the same positions.

Screenshot crops pan inside their frames as the gallery scrolls. The complete
OTA-Sentinel diagram uses `fit: "contain"` so its labels remain readable. Resize
observers recalculate the navigation state; animation work runs only when scroll
or size changes. Reduced-motion preferences disable parallax and smooth scrolling.
No additional dependencies are required. Styles live in
`styles/ProjectGallery.module.css`.
