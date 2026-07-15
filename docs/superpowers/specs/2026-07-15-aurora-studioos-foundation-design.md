# Aurora StudioOS Foundation Design

**Date:** 2026-07-15
**Status:** Approved for planning

## Product intent

Aurora StudioOS is the production desk for a children's animation studio. The first release gives producers one calm, trustworthy place to understand the slate, spot blocked work, open an episode, and move it through a clearly defined production pipeline. It establishes the interaction and data boundaries needed for future AI-assisted writing, storyboarding, voice, animation, and review workflows without pretending those integrations already exist.

## First-release scope

The foundation includes:

- An overview dashboard with slate health, active production counts, schedule pressure, recent activity, and the next work requiring attention.
- An episode workspace with search, filters, sorting, stage and risk indicators, owners, due dates, progress, and a create-episode flow.
- An episode detail view with synopsis, metadata, production-stage progress, tasks, activity, and a clearly labeled AI-assist control surface.
- Safe, reversible local interactions: create an episode, update its production stage, toggle tasks, filter the slate, and persist changes in the browser.
- Responsive layouts and accessible keyboard, focus, color-contrast, and reduced-motion behavior.

The release does not include authentication, multi-user synchronization, uploads, billing, real model calls, or a durable server database. AI actions are represented as disabled or simulated workflow affordances with honest status copy.

## Recommended approach

Build a Vite-powered React and TypeScript single-page application. Use feature-oriented modules, a typed repository interface, seeded demo data, and a local-storage implementation. UI code consumes the repository and domain services rather than reading storage directly. This keeps the first release fast and demonstrable while preserving a clean seam for a later API and orchestration service.

Two alternatives were considered:

1. A full backend-first application with authentication and database persistence. This is premature before the episode workflow is validated and would spend effort on infrastructure rather than studio operations.
2. A static dashboard prototype. This is visually quick but cannot validate episode creation, filtering, stage transitions, tasks, or persistence.

## Experience direction

The interface should feel like a sunlit animation production desk: precise enough for operational work, warm enough for a children's storytelling studio, and distinctly editorial rather than SaaS-generic.

- **Palette:** warm parchment and ink as the main field, with saturated coral, marigold, pool blue, and leaf green reserved for stage and priority signals.
- **Typography:** a characterful display face for page titles and episode names paired with a highly readable humanist sans for operational content. Fonts must include resilient fallbacks and must not block rendering.
- **Composition:** a stable left navigation rail, a generous main canvas, an asymmetric command header, and layered paper-like cards. Small illustrated geometric marks provide identity without becoming decoration-heavy.
- **Motion:** a restrained staged entrance, responsive hover/focus feedback, and short progress transitions. Reduced-motion preferences disable nonessential animation.
- **Memorable device:** every episode receives a bold story-color tab and production “trail” that makes its current stage legible at a glance.

## Information architecture

The application has two primary destinations in this release:

1. **Overview** — studio-wide status and priority queue.
2. **Episodes** — searchable slate and episode detail.

Future navigation labels such as Assets, Calendar, Team, and Automations may appear as clearly marked unavailable destinations only if they help communicate product direction. They must not imply working features.

## Core domain model

### Episode

- `id`: stable string identifier
- `number`: season-relative episode number
- `title`: required display title
- `synopsis`: short editorial description
- `season`: positive integer
- `stage`: one of `concept`, `script`, `storyboard`, `voice`, `animation`, `review`, `complete`
- `status`: one of `on-track`, `at-risk`, `blocked`
- `progress`: integer from 0 to 100 derived from completed tasks and stage position
- `owner`: responsible team member
- `dueDate`: ISO date
- `accent`: approved story-color token
- `updatedAt`: ISO timestamp
- `tasks`: ordered production tasks
- `activity`: reverse-chronological activity records

### Production task

- `id`, `title`, `stage`, `assignee`, `dueDate`, `completed`

### Activity record

- `id`, `type`, `message`, `actor`, `createdAt`

## Production rules

- Episodes begin in `concept` unless another initial stage is deliberately selected during creation.
- Stage movement is one step forward or backward at a time. Moving backward is allowed because review commonly returns work to an earlier discipline.
- Completing a task recalculates progress and records activity.
- Stage changes record activity and update the episode timestamp.
- A blocked episode remains blocked until explicitly changed; completing a task must not silently clear risk state.
- Invalid or incomplete episode creation shows inline validation and does not write partial data.
- Storage failures retain the current screen state where possible and show a non-destructive error message.

## Component and module boundaries

- `app`: routing, shell, providers, and global error boundary.
- `features/dashboard`: aggregate presentation and priority queue derived from episode data.
- `features/episodes`: slate, filters, episode creation, detail, stages, tasks, and activity.
- `domain`: types, stage definitions, validation, progress calculation, and transition rules without React dependencies.
- `data`: repository contract, seed data, and local-storage adapter.
- `components`: reusable visual primitives that contain no episode business rules.
- `styles`: design tokens, typography, global layout, and motion/accessibility rules.

Each feature owns its UI and orchestration. Domain functions remain deterministic and unit-testable. The storage adapter is replaceable without changing feature components.

## Data flow

At startup, the episode provider loads the local repository. If no saved slate exists, it installs seeded studio data. Screens select derived metrics and filtered episode views from provider state. Mutations pass through typed actions, apply domain validation, persist through the repository, and then update the UI. Failed persistence surfaces an error and avoids reporting a false success.

## Dashboard behavior

The overview answers three questions in order:

1. What needs attention today?
2. Is the season on schedule?
3. Where is production work accumulating?

It includes a greeting and date context, a priority queue, three or four compact health metrics, a production-stage distribution, active episode cards, and recent activity. Dashboard cards link into the relevant episode detail.

## Episode management behavior

The episode slate supports text search and filters for production stage and health status. Empty results explain why nothing matches and offer a reset. The create flow requires title, episode number, season, owner, due date, and synopsis, with sensible defaults for stage and status. Selecting a row or card opens a dedicated episode view.

The detail view leads with the episode's current production position, owner, due date, and risk. It then exposes tasks and activity. Stage controls explain the resulting move before committing it. The AI-assist area offers examples such as “develop story beats” or “prepare storyboard brief,” but the first release labels them as preview actions and produces only local simulated activity.

## Error and empty states

- A top-level error boundary provides a retry action for unexpected rendering failures.
- Repository errors appear in-context without clearing loaded data.
- Validation errors are associated with their fields and summarized for screen readers.
- Empty slate, empty filtered results, and empty activity each receive purposeful copy and one next action.
- Unknown episode URLs return to the slate with a clear not-found state.

## Testing strategy

- **Unit tests:** domain validation, progress calculation, stage transition rules, dashboard aggregation, and repository serialization.
- **Component tests:** filter behavior, creation validation, task completion, stage movement, empty states, and persistence error feedback.
- **Integration tests:** create an episode, find it in the slate, open it, advance its stage, complete a task, reload state, and confirm persistence.
- **Build verification:** type checking, linting, production build, and a browser smoke test at desktop and mobile widths.
- **Accessibility checks:** keyboard navigation, visible focus, semantic labels, dialog focus handling, color contrast, and reduced motion.

## Project structure

```text
aurora-studioos/
├── docs/superpowers/
│   ├── specs/
│   └── plans/
├── public/
├── src/
│   ├── app/
│   ├── components/
│   ├── data/
│   ├── domain/
│   ├── features/
│   │   ├── dashboard/
│   │   └── episodes/
│   ├── styles/
│   ├── test/
│   └── main.tsx
├── index.html
├── package.json
├── tsconfig.json
└── vite.config.ts
```

## Acceptance criteria

The foundation is complete when a producer can open the application, understand studio health, browse and filter episodes, create a valid episode, inspect its production history, move it one stage, complete a task, and see those changes survive a reload. The experience must remain coherent at common mobile and desktop widths, pass the automated test suite and production build, and never represent a simulated AI action as a real external job.
