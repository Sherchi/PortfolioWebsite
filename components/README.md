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
    actions={[{ href: "/projects", label: "View projects" }]}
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

The Projects page uses `ProjectCardGrid`, which places these case studies into a
responsive three-, two- or one-column card grid. A standalone
`ProjectCaseStudy` remains wider for the featured home and research sections.

## Experience timeline

Edit the `experiences` array in `data/experience.ts`. Both the landing-page
`ExperienceSection` and the original experience route use this shared content.
Give each entry a unique `id` and a short `preview` for the landing-page summary.
`ExperienceTimeline` handles the original route's layout and contribution lists.

## Detail popups

`DetailDialog` is a controlled component that accepts an `id`, `isOpen`,
`onClose`, `title`, an optional `eyebrow`, and arbitrary children. Use it for
future project or experience popups. `ExperienceSection` demonstrates hash-based
links, browser history, and rendering the selected entry's details.

## Publications and conferences

Add objects to the `publications` or `conferences` arrays in
`app/research/page.tsx`. `PublicationList` and `ConferenceList` render them.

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

Site-wide theme variables, base element rules and light/dark palettes remain in
`app/globals.css`.
