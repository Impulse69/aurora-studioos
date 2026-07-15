# Aurora StudioOS

Aurora StudioOS is a local-first creative operating system for a children's animation studio. The MVP turns a rough idea into a saved project and structured production plan, then keeps its crew, prompts, assets, experiments, studio knowledge, and creative identity connected.

## Run locally

```powershell
npm install
npm run dev
```

Open the local address printed by Vite.

## Quality checks

```powershell
npm test
npm run typecheck
npm run build
```

## Product structure

- **Creative HQ** — studio attention, project momentum, crew pulse, and reusable discoveries.
- **Launchpad** — a four-step Spark → Shape → Context → Plan workflow.
- **Projects** — the creative workbench and production trail.
- **AI Crew** — specialist roles, visible steps, and human checkpoints.
- **Prompt Lab** — reusable, versioned creative recipes.
- **Assets** — searchable materials with provenance.
- **Experiments** — comparable creative trials and promoted discoveries.
- **Studio Memory** — canon, audience truths, decisions, and lessons.
- **Studio DNA** — the studio's durable mission and creative guardrails.

Domain rules live separately from React. A versioned repository adapter owns browser persistence, making a future server repository replaceable without rewriting the screens.

## Simulation boundary

This MVP does not contact an AI model. Crew runs, experiments, and generated-output examples are clearly labeled `Preview · no model called`. The interfaces establish the context, provenance, and human-approval model for future integrations.

## Reset local data

In the browser's developer console, run:

```js
localStorage.removeItem('aurora-studio-v1')
location.reload()
```
