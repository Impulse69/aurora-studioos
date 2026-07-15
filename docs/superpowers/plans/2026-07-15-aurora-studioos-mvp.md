# Aurora StudioOS MVP Implementation Plan

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:subagent-driven-development (recommended) or superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** Build a polished local-first Aurora StudioOS MVP that carries a creator from a spark in Launchpad to a saved project and structured production plan, while making all nine creative workspaces feel coherent and connected.

**Architecture:** A Vite React/TypeScript SPA uses a typed studio snapshot, deterministic domain commands, and a versioned local-storage repository. Feature screens share one studio provider and navigation shell; Launchpad is the primary vertical slice, while the other workspaces expose meaningful seeded data and cross-links without pretending to offer real AI execution.

**Tech Stack:** React 19, TypeScript, Vite, React Router, Lucide React, Vitest, Testing Library, CSS custom properties, localStorage.

---

## File map

- `package.json`, `vite.config.ts`, `tsconfig*.json`, `index.html`: build, test, and runtime configuration.
- `src/domain/types.ts`: shared project, plan, crew, asset, prompt, experiment, memory, and DNA types.
- `src/domain/studio.ts`: pure validation, plan generation, project creation, selectors, and stage rules.
- `src/domain/studio.test.ts`: domain behavior tests.
- `src/data/seed.ts`: one cohesive seeded studio snapshot.
- `src/data/repository.ts`: versioned local-storage repository.
- `src/data/repository.test.ts`: serialization and fallback tests.
- `src/app/StudioProvider.tsx`: load, mutate, and persist studio state.
- `src/app/App.tsx`, `src/app/Shell.tsx`: routes and application chrome.
- `src/components/*`: buttons, badges, empty states, artwork, and shared cards.
- `src/features/hq/HQPage.tsx`: action-led Creative HQ.
- `src/features/launchpad/LaunchpadPage.tsx`: spark-to-plan flow.
- `src/features/launchpad/LaunchpadPage.test.tsx`: primary interaction test.
- `src/features/projects/ProjectsPage.tsx`, `ProjectPage.tsx`: project list and connected workbench.
- `src/features/crew/CrewPage.tsx`: specialist roster and run-plan preview.
- `src/features/prompts/PromptLabPage.tsx`: template recipes and variable preview.
- `src/features/assets/AssetsPage.tsx`: searchable asset specimens and provenance.
- `src/features/experiments/ExperimentsPage.tsx`: experiment comparison bench.
- `src/features/memory/MemoryPage.tsx`: reusable studio knowledge.
- `src/features/dna/DnaPage.tsx`: durable identity and guardrails.
- `src/styles/*`: design tokens, layout, feature styles, responsive rules, and motion.

### Task 1: Bootstrap the tested application

**Files:** Create `package.json`, `index.html`, `tsconfig.json`, `tsconfig.app.json`, `tsconfig.node.json`, `vite.config.ts`, `src/main.tsx`, `src/test/setup.ts`

- [ ] Write the minimal Vitest configuration and a smoke test that imports the future domain module.
- [ ] Run `npm test -- --run` and verify failure because `src/domain/studio.ts` does not exist.
- [ ] Add the Vite/React entry point and dependency configuration.
- [ ] Run `npm install` and then `npm test -- --run`; retain the expected missing-module failure for Task 2.
- [ ] Commit with `chore: bootstrap Aurora StudioOS`.

### Task 2: Define the domain and prove the Launchpad rules

**Files:** Create `src/domain/types.ts`, `src/domain/studio.ts`, `src/domain/studio.test.ts`

- [ ] Write failing tests for required spark fields, deterministic milestone generation, Studio DNA labels in the plan, unique project creation, and one-step stage movement.

```ts
expect(validateSpark({ ...validSpark, idea: '' })).toContain('Give your spark an idea')
expect(buildProductionPlan(validSpark, dna).milestones.map((m) => m.stage))
  .toEqual(['spark', 'development', 'script', 'storyboard'])
expect(createProjectFromPlan(snapshot, plan).projects).toHaveLength(snapshot.projects.length + 1)
expect(moveProjectStage(project, 'storyboard')).toEqual(project)
```

- [ ] Run `npm test -- --run src/domain/studio.test.ts` and verify failures for missing exports.
- [ ] Implement typed unions, `validateSpark`, `buildProductionPlan`, `createProjectFromPlan`, `moveProjectStage`, `selectProject`, and dashboard selectors with no browser dependencies.
- [ ] Re-run the domain tests and verify they pass.
- [ ] Commit with `feat: add creative studio domain`.

### Task 3: Add seeded studio data and persistence

**Files:** Create `src/data/seed.ts`, `src/data/repository.ts`, `src/data/repository.test.ts`

- [ ] Write failing repository tests proving seed fallback, round-trip serialization, schema-version rejection, and storage-write failure reporting.
- [ ] Run `npm test -- --run src/data/repository.test.ts` and verify missing repository failures.
- [ ] Implement `StudioRepository`, `createLocalStudioRepository(storage)`, schema version `1`, and a rich seed containing at least three projects, five crew members, six assets, four prompts, three experiments, six memory entries, and complete Studio DNA.
- [ ] Re-run repository and domain tests and verify they pass.
- [ ] Commit with `feat: add local studio repository`.

### Task 4: Build the provider, shell, and visual system

**Files:** Create `src/app/StudioProvider.tsx`, `src/app/App.tsx`, `src/app/Shell.tsx`, `src/components/Logo.tsx`, `src/components/Badge.tsx`, `src/components/Artwork.tsx`, `src/styles/tokens.css`, `src/styles/global.css`, `src/styles/shell.css`

- [ ] Write a failing provider test that loads seed state and persists a created project through the repository contract.
- [ ] Run the test and verify the missing provider failure.
- [ ] Implement the provider API `{ studio, createProject, error }`, application routes, responsive navigation, contextual header, mobile navigation drawer, and not-found route.
- [ ] Establish the paper/ink/coral/marigold/pool/leaf/plum token system, editorial typography stack, visible focus, reduced motion, and reusable surface styles.
- [ ] Re-run all tests and verify they pass.
- [ ] Commit with `feat: add Aurora application shell`.

### Task 5: Implement Launchpad end to end

**Files:** Create `src/features/launchpad/LaunchpadPage.tsx`, `src/features/launchpad/LaunchpadPage.test.tsx`, `src/styles/launchpad.css`

- [ ] Write failing interaction tests for empty submission, step progression, visible DNA principles, memory selection, plan preview, project creation, and navigation to the new workbench.
- [ ] Run `npm test -- --run src/features/launchpad/LaunchpadPage.test.tsx` and verify the page is missing.
- [ ] Implement a four-step uninterrupted flow: Spark, Shape, Context, Plan. Keep entered data when moving backward, show a live idea card, recommend a three-person Story Spark crew, and create only after explicit plan confirmation.
- [ ] Re-run Launchpad and full tests and verify they pass.
- [ ] Commit with `feat: build spark to production Launchpad`.

### Task 6: Build Creative HQ and Projects workbench

**Files:** Create `src/features/hq/HQPage.tsx`, `src/features/projects/ProjectsPage.tsx`, `src/features/projects/ProjectPage.tsx`, `src/styles/hq.css`, `src/styles/projects.css`

- [ ] Write failing component tests for action queue links, project search, project detail lookup, and the newly created plan appearing after Launchpad completion.
- [ ] Run the tests and verify missing-screen failures.
- [ ] Implement the HQ hero, approval queue, active Aurora Threads, crew pulse, discovery shelf, searchable project gallery, and project workbench with milestones, connected context, crew, assets, and next action.
- [ ] Re-run all tests and verify they pass.
- [ ] Commit with `feat: add creative HQ and project workbench`.

### Task 7: Make the seven supporting workspaces coherent

**Files:** Create `src/features/crew/CrewPage.tsx`, `src/features/prompts/PromptLabPage.tsx`, `src/features/assets/AssetsPage.tsx`, `src/features/experiments/ExperimentsPage.tsx`, `src/features/memory/MemoryPage.tsx`, `src/features/dna/DnaPage.tsx`, `src/styles/workspaces.css`

- [ ] Write failing tests for asset search, memory category filtering, prompt template selection, and simulated-label visibility.
- [ ] Run those tests and verify missing-screen failures.
- [ ] Implement purposeful read-and-explore screens using the shared seeded snapshot: crew role cards, prompt recipe details, asset provenance drawer, experiment comparisons, memory filters, and DNA principle panels.
- [ ] Ensure every simulated artifact says `Preview · no model called`, every empty filter has a reset, and all cross-links point to working routes.
- [ ] Re-run all tests and verify they pass.
- [ ] Commit with `feat: connect creative studio workspaces`.

### Task 8: Refine and verify the complete story

**Files:** Modify all feature styles and tests as evidence requires; create `README.md`

- [ ] Run `npm run test`, `npm run typecheck`, and `npm run build`; resolve every error and warning caused by project code.
- [ ] Start the local app and verify desktop and mobile: HQ → Launchpad → complete four steps → confirm plan → project workbench → supporting workspace cross-links → reload persistence.
- [ ] Verify keyboard-only navigation, visible focus, dialog/drawer focus, reduced motion, empty filters, not-found route, and simulated AI labeling.
- [ ] Run the React best-practices review and address material issues.
- [ ] Write a concise README with setup, commands, architecture, local-persistence reset, and simulation boundary.
- [ ] Re-run the complete test, typecheck, and build commands.
- [ ] Commit with `docs: finish Aurora StudioOS MVP`.
