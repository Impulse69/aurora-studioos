import type { StudioSnapshot } from '../domain/types'

export const seedStudio: StudioSnapshot = {
  version: 1,
  dna: {
    mission: 'Make brave, beautiful stories for growing minds.',
    audiencePromise: 'Every Aurora story leaves a child more curious, more capable, and more connected.',
    storyPrinciples: ['Wonder before lecture', 'Emotion earns the lesson', 'Children drive the change', 'Small stakes can feel enormous'],
    visualLanguage: ['Tactile shapes', 'Sunlit color', 'Expressive silhouettes', 'Worlds with handmade edges'],
    voicePrinciples: ['Warm, never winking', 'Simple, never simplistic', 'Musical without noise'],
    safetyRules: ['No peril without reassurance', 'Never shame curiosity', 'Adults support; children still act'],
  },
  projects: [
    { id: 'project-moonseed', title: 'The Moonseed Garden', logline: 'Mina plants a silver seed that only grows when someone shares a secret hope.', creativeGoal: 'Make vulnerability feel brave.', kind: 'episode', ageBand: '5–7', format: '11 min episode', tone: 'Tender wonder', stage: 'storyboard', health: 'on-track', owner: 'Ama', dueDate: '2026-07-28', accent: '#ef6a4c', updatedAt: '2026-07-15T08:30:00Z', memoryIds: ['memory-empathy', 'memory-mina'], assetIds: ['asset-mina', 'asset-moon-garden', 'asset-board'], crewRunIds: ['run-moonseed'] },
    { id: 'project-kofi', title: 'Kofi & the Borrowed Roar', logline: 'A soft-spoken lion cub borrows bigger roars until his own whisper saves the pride.', creativeGoal: 'Celebrate quiet forms of courage.', kind: 'short', ageBand: '4–6', format: '7 min short', tone: 'Playful heart', stage: 'development', health: 'at-risk', owner: 'Kojo', dueDate: '2026-07-22', accent: '#e8aa35', updatedAt: '2026-07-14T15:20:00Z', memoryIds: ['memory-courage'], assetIds: ['asset-kofi'], crewRunIds: [] },
    { id: 'project-rain', title: 'Rain Drum Radio', logline: 'Three friends turn a stormy day into a neighborhood radio show powered by found sounds.', creativeGoal: 'Show collaboration as joyful improvisation.', kind: 'episode', ageBand: '6–8', format: '11 min episode', tone: 'Rhythmic comedy', stage: 'script', health: 'on-track', owner: 'Esi', dueDate: '2026-08-04', accent: '#248ea6', updatedAt: '2026-07-13T11:00:00Z', memoryIds: ['memory-sound'], assetIds: ['asset-radio'], crewRunIds: [] },
  ],
  crew: [
    { id: 'crew-story', name: 'Nia', role: 'Story Editor', discipline: 'Narrative', note: 'Finds the emotional engine and turns sparks into playable beats.', color: '#ef6a4c' },
    { id: 'crew-child', name: 'Milo', role: 'Child Development Advisor', discipline: 'Audience', note: 'Keeps language, stakes, and learning honest for the age band.', color: '#e8aa35' },
    { id: 'crew-art', name: 'Safi', role: 'Art Director', discipline: 'Visual world', note: 'Translates story intent into shape, palette, and visual motifs.', color: '#248ea6' },
    { id: 'crew-prompt', name: 'Orin', role: 'Prompt Architect', discipline: 'Systems', note: 'Builds repeatable creative recipes with visible context and variables.', color: '#7b5aa6' },
    { id: 'crew-producer', name: 'Tala', role: 'Line Producer', discipline: 'Production', note: 'Turns ambition into milestones, dependencies, and calm next actions.', color: '#4d9b70' },
  ],
  assets: [
    { id: 'asset-mina', title: 'Mina · expression sheet', type: 'character', status: 'approved', projectIds: ['project-moonseed'], tags: ['Mina', 'expressions'], version: 4, createdBy: 'Safi', accent: '#ef6a4c', provenance: 'Art direction study · human authored' },
    { id: 'asset-moon-garden', title: 'Moonseed garden palette', type: 'world', status: 'approved', projectIds: ['project-moonseed'], tags: ['garden', 'night'], version: 2, createdBy: 'Safi', accent: '#635b9d', provenance: 'Experiment EX-18 · promoted with context' },
    { id: 'asset-board', title: 'Opening sequence boards', type: 'storyboard', status: 'in-review', projectIds: ['project-moonseed'], tags: ['sequence 01'], version: 3, createdBy: 'Ama', accent: '#de8b6d', provenance: 'Storyboard sprint · human authored' },
    { id: 'asset-kofi', title: 'Kofi silhouette explorations', type: 'character', status: 'draft', projectIds: ['project-kofi'], tags: ['Kofi', 'shape language'], version: 1, createdBy: 'Safi', accent: '#e8aa35', provenance: 'Preview generation · no model called' },
    { id: 'asset-radio', title: 'Rain Drum sound map', type: 'audio', status: 'draft', projectIds: ['project-rain'], tags: ['foley', 'rhythm'], version: 2, createdBy: 'Esi', accent: '#248ea6', provenance: 'Field notes · human authored' },
    { id: 'asset-bible', title: 'Aurora visual language', type: 'concept', status: 'approved', projectIds: [], tags: ['studio', 'style'], version: 6, createdBy: 'Studio', accent: '#4d9b70', provenance: 'Studio DNA source · curated' },
  ],
  prompts: [
    { id: 'prompt-beats', name: 'Seven-beat story garden', purpose: 'Grow a child-sized emotional arc from a one-line spark.', discipline: 'Story', body: 'For {audience}, turn {spark} into seven visual beats. Honor {principles}.', variables: ['audience', 'spark', 'principles'], version: 8, performanceNote: 'Strongest when one emotional contradiction is named.' },
    { id: 'prompt-character', name: 'Character truth finder', purpose: 'Find desire, fear, contradiction, and playable behavior.', discipline: 'Character', body: 'Explore {character} through desire, fear, contradiction, and three observable habits.', variables: ['character'], version: 5, performanceNote: 'Produces more specific behavior with a setting reference.' },
    { id: 'prompt-visual', name: 'World language board', purpose: 'Translate tone and story rules into an art-direction brief.', discipline: 'Visual', body: 'Create a visual language for {world}. Use {tone}; avoid {avoid}.', variables: ['world', 'tone', 'avoid'], version: 3, performanceNote: 'Pair with two approved assets for continuity.' },
    { id: 'prompt-review', name: 'Young audience clarity pass', purpose: 'Check comprehension without flattening wonder.', discipline: 'Audience', body: 'Review {draft} for a {age} audience. Flag unclear causality and unsafe imitation.', variables: ['draft', 'age'], version: 6, performanceNote: 'Best as a checkpoint, never an automatic rewrite.' },
  ],
  experiments: [
    { id: 'exp-18', title: 'Garden moonlight language', projectId: 'project-moonseed', promptTemplateId: 'prompt-visual', modelLabel: 'Preview simulator', output: 'Silver edges, indigo shadows, warm faces, and plants shaped like held breath.', rating: 5, status: 'promoted' },
    { id: 'exp-21', title: 'Kofi quiet courage beats', projectId: 'project-kofi', promptTemplateId: 'prompt-beats', modelLabel: 'Preview simulator', output: 'Kofi’s smallest sound becomes the only one the frightened fireflies trust.', rating: 4, status: 'promising' },
    { id: 'exp-24', title: 'Rain rhythm opening', projectId: 'project-rain', promptTemplateId: 'prompt-beats', modelLabel: 'Preview simulator', output: 'A drip becomes a beat; a window rattle answers; the whole block joins the chorus.', rating: 3, status: 'exploring' },
  ],
  memory: [
    { id: 'memory-empathy', title: 'Emotion before explanation', category: 'audience', content: 'Let the child feel the problem before a character names what it means.', tags: ['emotion', 'learning'], source: 'Audience review · Season 1' },
    { id: 'memory-mina', title: 'Mina protects other people’s hopes', category: 'canon', content: 'Mina may doubt herself, but she never makes a joke out of someone else’s hope.', tags: ['Mina', 'character'], source: 'Moonseed story bible' },
    { id: 'memory-courage', title: 'Courage can be quiet', category: 'style', content: 'Resolve courage stories through a specific caring action, not volume or victory.', tags: ['theme', 'courage'], source: 'Creative review 12' },
    { id: 'memory-sound', title: 'Musical play stays legible', category: 'lesson', content: 'Introduce one found sound at a time before combining patterns.', tags: ['music', 'clarity'], source: 'Animatic retrospective' },
    { id: 'memory-safety', title: 'Storm reassurance', category: 'safety', content: 'Show safe shelter and a calm adult presence before playful storm exploration.', tags: ['weather', 'safety'], source: 'Safety standard' },
    { id: 'memory-dialogue', title: 'Read-aloud dialogue', category: 'style', content: 'Prefer breath-sized phrases with one vivid verb over explanatory clauses.', tags: ['dialogue', 'voice'], source: 'Writing room pattern' },
  ],
  crewRuns: [
    { id: 'run-moonseed', projectId: 'project-moonseed', title: 'Moonseed opening review', status: 'checkpoint', currentStep: 2, steps: [
      { crewId: 'crew-story', title: 'Find the emotional turn', status: 'complete' },
      { crewId: 'crew-child', title: 'Review age-band clarity', status: 'complete' },
      { crewId: 'crew-art', title: 'Approve the visual motif', status: 'active', checkpoint: true },
    ] },
  ],
  decisions: [],
}
