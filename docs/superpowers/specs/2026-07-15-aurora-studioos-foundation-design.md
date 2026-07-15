# Aurora StudioOS Foundation Design

**Date:** 2026-07-15
**Status:** Locked product specification

## Product intent

Aurora StudioOS is an AI-native creative operating system for a children's animation studio. It is the headquarters where a rough spark becomes a finished episode: ideas are developed, references and generated assets stay connected, prompts improve through experimentation, specialist AI crew members collaborate under human direction, production moves forward, and every useful decision becomes reusable studio knowledge.

Production management remains the backbone, but tracking is not the product's center of gravity. The center is the **creative workbench**: a living project space that combines intent, context, assets, experiments, AI work, decisions, and delivery state.

## Product principles

1. **Creation before administration.** The home screen leads with what can be made or unblocked, not reporting widgets.
2. **Human direction is explicit.** AI crew members propose and produce drafts; people approve decisions and control progression.
3. **Everything has provenance.** Outputs retain their source prompt, model, inputs, creator, project, and version lineage.
4. **Experiments are durable knowledge.** Failed and successful generations both become searchable evidence instead of disappearing into chat history.
5. **Context is assembled, not copied.** Projects, assets, prompt templates, and Studio Memory can be intentionally attached to a crew run.
6. **Children's content safety is structural.** Age band, learning intent, character rules, tone, and safety constraints travel with every creative brief.
7. **Orchestration stays honest.** The foundation simulates AI work locally and never represents a preview as a real model run.

## Scope decomposition

Aurora contains several substantial systems. They share one shell and domain language, but each has a separate responsibility and can evolve independently:

- **Projects & Production** — ideas, episode briefs, production stages, owners, tasks, approvals, and delivery.
- **Asset Library** — characters, locations, references, scripts, boards, audio, generated outputs, metadata, versions, and usage links.
- **Prompt Lab** — reusable prompt templates, variables, context slots, versions, quality notes, and project-specific prompt instances.
- **Experiments** — comparable generation runs, inputs, outputs, ratings, observations, and promoted winners.
- **AI Crew** — named specialist roles, capabilities, instructions, handoffs, run plans, human checkpoints, and run history.
- **Studio Memory** — canon, audience guidance, style rules, lessons, decisions, reusable patterns, and retrieval tags.
- **Studio DNA** — the studio's durable creative identity: mission, audience promise, storytelling principles, visual language, voice, and non-negotiable safety rules.

The initial implementation proves the shared operating model through one complete vertical slice rather than deeply implementing all six systems.

## Foundation release

The first release includes:

- A **Creative HQ** dashboard centered on an action queue, active projects, recent creative outputs, crew activity, and reusable discoveries.
- A guided **Launchpad** that turns a spark into a structured production plan in one session by capturing intent, audience, format, tone, Studio DNA, selected memory, crew recommendations, and milestones.
- A project **Workbench** with an episode brief, connected assets, experiments, crew plan, production trail, decisions, and next actions.
- A lightweight **Asset Library** with searchable seeded assets, type and project filters, detail metadata, provenance, and attach-to-project behavior.
- A **Prompt Lab** with reusable seeded templates, variable editing, version metadata, and “send to experiment” behavior.
- An **Experiment Bench** that creates a simulated run from a prompt instance, records model/settings metadata, produces local sample output, accepts a rating and notes, and can promote the result to a project asset.
- An **AI Crew** roster and run-plan preview. A simulated “Story Spark” crew run produces an auditable sequence of specialist steps and pauses at a human approval checkpoint.
- A **Studio Memory** browser with searchable canon, audience, style, safety, and lesson entries that can be attached as context.
- A **Studio DNA** profile with editable-feeling, seeded identity cards that show which principles automatically shape new work.
- Browser persistence through a typed local repository.

The release does not include authentication, multi-user synchronization, uploads, billing, a durable server database, vector search, or real model calls. Those integrations have explicit architectural seams but no false implementation.

## Recommended technical approach

Build a Vite-powered React and TypeScript single-page application. Use feature-oriented modules, typed domain services, a repository contract, seeded studio data, and a local-storage adapter. Feature code consumes domain and repository interfaces rather than storage directly.

The main alternative—a backend and orchestration service first—would make provenance and real runs more realistic, but it would delay validation of the creative workflow. A static concept prototype would communicate the vision quickly but could not prove context attachment, experiment promotion, crew checkpoints, or cross-workspace continuity.

## Experience direction

The product should feel like an editorial animation studio crossed with a director's control room: tactile, imaginative, and operationally calm. It must avoid both generic enterprise dashboards and neon “AI command center” clichés.

- **Palette:** warm paper and deep ink form the workspace; story coral, marigold, pool blue, leaf green, and plum identify creative disciplines and content types.
- **Typography:** an expressive editorial display face for project titles paired with a readable humanist sans for operational detail. Resilient fallbacks prevent blocked rendering.
- **Composition:** a slim studio rail, a persistent contextual command bar, and a spacious canvas made of layered work surfaces rather than uniform metric cards.
- **Creative object language:** assets appear as pinned specimens, prompts as recipe cards, crew members as annotated role stamps, and production stages as a continuous story trail.
- **Motion:** a restrained staged entrance, tactile selection states, and visible handoff transitions. Reduced-motion preferences disable nonessential animation.
- **Memorable device:** the **Aurora Thread**—a colored line that visually connects a project's source idea to prompts, experiments, assets, approvals, and its current production stage.

## Information architecture

The primary navigation contains:

1. **Creative HQ** — action queue and studio activity.
2. **Launchpad** — uninterrupted spark-to-production-plan flow.
3. **Projects** — ideas, episodes, workbenches, and production.
4. **AI Crew** — specialist roster, run plans, and checkpoints.
5. **Prompt Lab** — templates, variables, and versions.
6. **Assets** — searchable creative library and provenance.
7. **Experiments** — run comparisons and promoted discoveries.
8. **Studio Memory** — reusable canon, rules, decisions, and lessons.
9. **Studio DNA** — durable studio identity and creative guardrails.

Navigation destinations included in the foundation must have purposeful working screens. Unimplemented future capabilities are labeled “coming later” and do not present dead controls.

## Core domain model

### Creative project

- `id`, `title`, `logline`, `creativeGoal`
- `kind`: `idea`, `short`, `episode`, or `special`
- `ageBand`, `format`, `season`, `episodeNumber`
- `stage`: `spark`, `development`, `script`, `storyboard`, `voice`, `animation`, `review`, or `delivered`
- `health`: `on-track`, `at-risk`, or `blocked`
- `owner`, `dueDate`, `accent`, `updatedAt`
- ordered references to tasks, assets, experiments, memory, decisions, and crew runs

### Asset

- `id`, `title`, `type`, `status`, `projectIds`, `tags`
- `thumbnail`, `version`, `createdAt`, `createdBy`
- `provenance`: source type, source prompt/run when applicable, model label, input asset IDs, and parent version ID

### Prompt template

- `id`, `name`, `purpose`, `discipline`, `body`, `variables`, `contextSlots`
- `version`, `tags`, `updatedAt`, `performanceNote`

### Experiment

- `id`, `projectId`, `promptTemplateId`, resolved prompt, context references
- model label, settings, output, rating, notes, status, createdAt
- optional promoted asset ID

### Crew member and crew run

- Crew member: `id`, `name`, `role`, `discipline`, `instructions`, capabilities, and avatar token.
- Crew run: `id`, `projectId`, goal, ordered steps, attached context, status, current step, createdAt, and output references.
- Crew step: assigned crew member, instruction, status, output summary, and optional human checkpoint.

### Memory entry

- `id`, `title`, `category`, `content`, `tags`, `source`, `updatedAt`, and related project IDs.
- Categories: `canon`, `audience`, `style`, `safety`, `decision`, and `lesson`.

### Studio DNA

- `mission`, `audiencePromise`, `storyPrinciples`, `visualLanguage`, `voicePrinciples`, and `safetyRules`.
- DNA is global studio context. Launchpad shows the applied principles, and crew runs snapshot their labels alongside selected project memory.

### Production task and decision

- Task: `id`, `title`, `stage`, `assignee`, `dueDate`, `completed`.
- Decision: `id`, `question`, `outcome`, `rationale`, `actor`, `createdAt`, and related object IDs.

## Cross-system rules

- A new project begins at `spark` and receives a stable ID before related objects can be attached.
- Every AI-originated asset or experiment retains provenance. Promotion copies the result into an asset but preserves the experiment link.
- Prompt template edits create a new version rather than silently rewriting prior experiment history.
- Context attached to a crew run is snapshotted as references and labels so the run remains auditable after source objects change.
- Crew runs advance step by step. A human checkpoint cannot be bypassed by a simulated or future automated continuation.
- Production stages move one step forward or backward at a time. Moving backward is allowed after review.
- Blocked health remains blocked until explicitly changed; unrelated task completion does not clear it.
- Deleting a referenced object is outside the foundation release. This avoids broken lineage while deletion policies are not yet designed.
- Invalid forms show inline errors and never persist partial objects.
- Storage failures retain current screen state where possible and show a non-destructive error message.

## Primary vertical flow: spark to concept package

1. A creator enters Launchpad with a rough idea and selects audience, format, tone, and creative goal.
2. Launchpad applies visible Studio DNA principles and lets the creator attach relevant Studio Memory.
3. The creator reviews the suggested “Story Spark” crew and a generated local production plan containing concept, development, and delivery milestones.
4. Confirming the plan creates a project and opens its workbench without breaking the session.
5. Starting the simulated crew run records its plan and generates local draft outputs for completed steps.
6. The run pauses at the concept approval checkpoint.
7. The creator approves the direction, records a decision, and promotes the winning output into a concept asset.
8. The project advances from `spark` to `development`; Creative HQ and connected workspaces update.

This flow demonstrates orchestration, context, provenance, human approval, assets, memory, and production continuity without a real model integration.

## Component and module boundaries

- `app`: routing, shell, providers, top-level error boundary, and command palette.
- `features/hq`: aggregated action queue, project momentum, crew activity, discoveries, and recent outputs.
- `features/launchpad`: guided spark capture, context selection, crew recommendation, plan preview, and project creation.
- `features/projects`: project creation, workbench, production trail, tasks, decisions, and related-object panels.
- `features/assets`: library, filters, metadata, provenance, and project attachment.
- `features/prompts`: template library, variable resolver, versions, and experiment handoff.
- `features/experiments`: experiment creation, simulated execution, rating, notes, comparison, and promotion.
- `features/crew`: roster, run-plan builder, simulated step runner, checkpoint approval, and run history.
- `features/memory`: entry browser, filters, detail, and context attachment.
- `features/dna`: studio identity profile and applied-principle presentation.
- `domain`: types, validation, stage rules, provenance rules, prompt resolution, crew transitions, and dashboard aggregation without React dependencies.
- `data`: repository contract, seed data, local-storage adapter, and migration version.
- `components`: reusable visual primitives containing no studio business rules.
- `styles`: tokens, typography, layout, motion, responsive rules, and accessibility states.

Each feature owns its interface and orchestration. Domain functions remain deterministic and unit-testable. Cross-feature actions use typed application commands rather than importing another feature's internal components.

## Data flow

At startup, the studio provider loads one versioned repository snapshot. If none exists, it installs seeded data spanning all workspaces. Screens derive their views through selectors. Mutations pass through typed commands, apply domain validation, persist the complete next snapshot, and then update interface state. Failed persistence reports an error and avoids presenting false success.

A future server repository can replace local storage without changing domain functions or feature screens. A future model gateway can replace the simulator behind a `GenerationGateway` contract. The gateway accepts a resolved prompt, explicit context references, and run metadata, then returns an auditable result; it does not own business state.

## Creative HQ behavior

The home screen answers four questions in order:

1. What can I create or unblock now?
2. Which project has momentum or risk?
3. What has the AI crew produced and where is human approval needed?
4. What useful asset, prompt, or lesson should the studio reuse?

It includes a contextual greeting, a primary “Start from a spark” action, a human approval queue, active project threads, recent outputs, crew pulse, and a small discovery shelf. Operational metrics support these objects but do not dominate the page.

## Workspace behavior

### Projects

Search and filters cover stage, health, kind, and owner. The workbench makes the Aurora Thread visible and offers contextual next actions. Unknown project URLs return a clear not-found state.

### Assets

The library supports search plus type and project filters. Asset detail exposes version and provenance. The foundation uses local visual placeholders and text outputs; upload controls are clearly unavailable.

### Prompt Lab

Templates expose purpose, variables, context slots, version, and performance note. Resolving a template validates required variables before creating an experiment draft.

### Experiments

The bench displays prompt, context, settings, output, rating, notes, and promotion state. Simulated outputs are visibly labeled. Promotion is idempotent and cannot create duplicate assets.

### AI Crew

The roster explains each specialist's role and boundaries. Run plans show every step before start. Checkpoints require an explicit human approval action and create a decision record.

### Studio Memory

Entries are searchable by text, category, and tag. Attaching memory adds a reference to a project or pending crew run; it does not duplicate or edit the entry.

## Error, empty, and safety states

- A top-level error boundary provides a retry action for unexpected rendering failures.
- Repository errors appear in context without clearing loaded data.
- Validation errors are associated with fields and summarized for screen readers.
- Each empty workspace explains its purpose and offers one valid next action.
- Simulated outputs carry a persistent “Preview · no model called” label.
- Crew checkpoints distinguish pending, approved, and revision-requested states using text and icons as well as color.
- Audience and safety memory attached to a run remains visible beside its generated output.

## Testing strategy

- **Unit tests:** project validation, stage transitions, prompt resolution, provenance preservation, crew step transitions, checkpoint rules, promotion idempotency, selectors, and repository serialization/migration.
- **Component tests:** project creation, cross-workspace search and filters, required prompt variables, experiment notes/rating, memory attachment, crew checkpoint approval, empty states, and persistence error feedback.
- **Integration test:** create a spark, attach memory, start the simulated Story Spark run, reach and approve the checkpoint, promote its output to an asset, advance the project, reload, and confirm all references and provenance persist.
- **Build verification:** type checking, linting, production build, and browser smoke tests at desktop and mobile widths.
- **Accessibility checks:** keyboard navigation, visible focus, semantic labeling, dialog focus management, color contrast, and reduced motion.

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
│   │   ├── hq/
│   │   ├── projects/
│   │   ├── assets/
│   │   ├── prompts/
│   │   ├── experiments/
│   │   ├── crew/
│   │   └── memory/
│   ├── styles/
│   ├── test/
│   └── main.tsx
├── index.html
├── package.json
├── tsconfig.json
└── vite.config.ts
```

## Acceptance criteria

The foundation is complete when a creator can enter Launchpad with a spark, see the Studio DNA shaping it, attach Studio Memory, review a suggested crew and structured production plan, create the project without leaving the flow, run the clearly simulated Story Spark workflow, approve its human checkpoint, promote the result into a provenance-linked asset, advance the project to development, and see the updated state reflected across Creative HQ and all connected workspaces after reload.

All nine primary workspaces must be coherent at common mobile and desktop widths. The application must pass automated tests and a production build, preserve lineage across promoted outputs, prevent checkpoint bypass, and never imply that a simulated AI action contacted a real model.
