import type { Asset, CrewRun, Decision, ProductionPlan, Project, ProjectStage, SparkInput, StudioDNA, StudioSnapshot } from './types'

const stages: ProjectStage[] = ['spark', 'development', 'script', 'storyboard', 'voice', 'animation', 'review', 'delivered']

export function validateSpark(input: SparkInput): string[] {
  const errors: string[] = []
  if (!input.idea.trim()) errors.push('Give your spark an idea')
  if (!input.title.trim()) errors.push('Give this project a working title')
  if (!input.ageBand) errors.push('Choose an audience age')
  if (!input.format) errors.push('Choose a format')
  return errors
}

export function buildProductionPlan(input: SparkInput, dna: StudioDNA): ProductionPlan {
  const slug = input.title.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/(^-|-$)/g, '') || 'new-story'
  return {
    id: `plan-${slug}`,
    spark: { ...input, memoryIds: [...input.memoryIds] },
    crewIds: ['crew-story', 'crew-child', 'crew-art'],
    dnaPrinciples: dna.storyPrinciples.slice(0, 2),
    createdAt: new Date().toISOString(),
    milestones: [
      { id: `${slug}-spark`, stage: 'spark', title: 'Shape the story spark', description: 'Clarify the emotional promise and central question.', status: 'active' },
      { id: `${slug}-development`, stage: 'development', title: 'Build the concept package', description: 'Develop characters, world rules, and a beat outline.', status: 'upcoming' },
      { id: `${slug}-script`, stage: 'script', title: 'Write the production draft', description: 'Turn approved beats into a timed script.', status: 'upcoming' },
      { id: `${slug}-storyboard`, stage: 'storyboard', title: 'Prepare the visual plan', description: 'Translate the script into boards and an animatic brief.', status: 'upcoming' },
    ],
  }
}

export function createProjectFromPlan(snapshot: StudioSnapshot, plan: ProductionPlan, id = `project-${Date.now()}`): StudioSnapshot {
  const project: Project = {
    id,
    title: plan.spark.title.trim(),
    logline: plan.spark.idea.trim(),
    creativeGoal: plan.spark.creativeGoal.trim(),
    kind: plan.spark.format.toLowerCase().includes('episode') ? 'episode' : 'short',
    ageBand: plan.spark.ageBand,
    format: plan.spark.format,
    tone: plan.spark.tone,
    stage: 'spark',
    health: 'on-track',
    owner: 'You',
    dueDate: new Date(Date.now() + 21 * 86400000).toISOString().slice(0, 10),
    accent: '#ee6c4d',
    updatedAt: new Date().toISOString(),
    memoryIds: [...plan.spark.memoryIds],
    assetIds: [],
    crewRunIds: [],
    plan,
  }
  return { ...snapshot, projects: [...(snapshot.projects ?? []), project] }
}

export function moveProjectStage(project: Project, nextStage: ProjectStage): Project {
  const currentIndex = stages.indexOf(project.stage)
  const nextIndex = stages.indexOf(nextStage)
  if (Math.abs(nextIndex - currentIndex) !== 1) return project
  return { ...project, stage: nextStage, updatedAt: new Date().toISOString() }
}

export function selectProject(snapshot: StudioSnapshot, id: string): Project | undefined {
  return snapshot.projects.find((project) => project.id === id)
}

export function projectProgress(project: Project): number {
  return Math.round((stages.indexOf(project.stage) / (stages.length - 1)) * 100)
}

function previewFor(snapshot: StudioSnapshot, run: CrewRun, stepIndex: number): string {
  const project = selectProject(snapshot, run.projectId)!
  const memory = snapshot.memory.filter((entry) => project.memoryIds.includes(entry.id))
  if (stepIndex === 0) {
    return `${project.title}: ${project.logline} Emotional direction: ${project.creativeGoal || project.tone}. The child drives the turning point.`
  }
  if (stepIndex === 1) {
    const context = memory.map((entry) => entry.title).join(', ') || snapshot.dna.audiencePromise
    return `${project.title} audience pass for ages ${project.ageBand}: keep the stakes reassuring and the choice legible. Applied memory: ${context}.`
  }
  return `${project.title} visual direction: ${snapshot.dna.visualLanguage.slice(0, 2).join(', ')}. Story principle: ${snapshot.dna.storyPrinciples[0]}. Use ${project.tone.toLowerCase()} light, expressive silhouettes, and one recurring motif from the central idea.`
}

export function startStorySparkRun(snapshot: StudioSnapshot, projectId: string, id = `run-${Date.now()}`): StudioSnapshot {
  const project = selectProject(snapshot, projectId)
  if (!project || project.stage !== 'spark') return snapshot
  const existing = snapshot.crewRuns.find((run) => run.projectId === projectId && run.status !== 'complete')
  if (existing) return snapshot
  const run: CrewRun = {
    id,
    projectId,
    title: `${project.title} · Story Spark`,
    status: 'running',
    currentStep: 0,
    revisionCount: 0,
    createdAt: new Date().toISOString(),
    steps: [
      { crewId: 'crew-story', title: 'Shape the emotional engine', status: 'active' },
      { crewId: 'crew-child', title: 'Review audience clarity and safety', status: 'waiting' },
      { crewId: 'crew-art', title: 'Frame the concept direction', status: 'waiting', checkpoint: true },
    ],
  }
  return {
    ...snapshot,
    crewRuns: [...snapshot.crewRuns, run],
    projects: snapshot.projects.map((item) => item.id === projectId ? { ...item, crewRunIds: [...item.crewRunIds, id], updatedAt: new Date().toISOString() } : item),
  }
}

export function progressCrewRun(snapshot: StudioSnapshot, runId: string): StudioSnapshot {
  const run = snapshot.crewRuns.find((item) => item.id === runId)
  if (!run || run.status !== 'running') return snapshot
  const steps = run.steps.map((step) => ({ ...step }))
  const index = run.currentStep
  steps[index] = { ...steps[index], status: 'complete', outputPreview: previewFor(snapshot, run, index) }
  const atCheckpoint = index === steps.length - 1
  if (!atCheckpoint) steps[index + 1] = { ...steps[index + 1], status: 'active' }
  const nextRun: CrewRun = { ...run, steps, currentStep: atCheckpoint ? steps.length : index + 1, status: atCheckpoint ? 'checkpoint' : 'running' }
  return { ...snapshot, crewRuns: snapshot.crewRuns.map((item) => item.id === runId ? nextRun : item) }
}

export function approveCrewRun(snapshot: StudioSnapshot, runId: string, rationale: string, decisionId = `decision-${Date.now()}`): StudioSnapshot {
  const run = snapshot.crewRuns.find((item) => item.id === runId)
  if (!run || run.status !== 'checkpoint' || !rationale.trim()) return snapshot
  const decision: Decision = { id: decisionId, question: 'Is this concept direction ready to promote?', outcome: 'approved', rationale: rationale.trim(), actor: 'You', createdAt: new Date().toISOString(), relatedObjectIds: [run.projectId, run.id] }
  return { ...snapshot, decisions: [...(snapshot.decisions ?? []), decision], crewRuns: snapshot.crewRuns.map((item) => item.id === runId ? { ...item, status: 'approved', decisionId } : item) }
}

export function requestCrewRunRevision(snapshot: StudioSnapshot, runId: string, rationale: string, decisionId = `decision-${Date.now()}`): StudioSnapshot {
  const run = snapshot.crewRuns.find((item) => item.id === runId)
  if (!run || run.status !== 'checkpoint' || !rationale.trim()) return snapshot
  const decision: Decision = { id: decisionId, question: 'Is this concept direction ready to promote?', outcome: 'revision-requested', rationale: rationale.trim(), actor: 'You', createdAt: new Date().toISOString(), relatedObjectIds: [run.projectId, run.id] }
  const steps = run.steps.map((step, index) => ({ ...step, status: index === 0 ? 'active' as const : 'waiting' as const, outputPreview: undefined }))
  return { ...snapshot, decisions: [...(snapshot.decisions ?? []), decision], crewRuns: snapshot.crewRuns.map((item) => item.id === runId ? { ...item, status: 'running', currentStep: 0, steps, revisionCount: (item.revisionCount ?? 0) + 1 } : item) }
}

export function promoteApprovedConcept(snapshot: StudioSnapshot, runId: string, assetId = `asset-${Date.now()}`): StudioSnapshot {
  const run = snapshot.crewRuns.find((item) => item.id === runId)
  if (!run || run.status !== 'approved' || run.promotedAssetId) return snapshot
  const project = selectProject(snapshot, run.projectId)!
  const output = run.steps.map((step) => step.outputPreview).filter(Boolean).join(' ')
  const asset: Asset = { id: assetId, title: `${project.title} · approved concept`, type: 'concept', status: 'approved', projectIds: [project.id], tags: [project.title, 'approved concept'], version: 1, createdBy: 'Story Spark crew + You', accent: project.accent, provenance: `Approved local preview from ${run.title}; Studio DNA and ${project.memoryIds.length} memory reference(s) attached. ${output}`, provenanceRunId: run.id }
  const decisionId = run.decisionId!
  return {
    ...snapshot,
    assets: [...snapshot.assets, asset],
    projects: snapshot.projects.map((item) => item.id === project.id ? { ...item, stage: 'development', assetIds: [...item.assetIds, asset.id], updatedAt: new Date().toISOString() } : item),
    crewRuns: snapshot.crewRuns.map((item) => item.id === runId ? { ...item, status: 'complete', promotedAssetId: asset.id } : item),
    decisions: snapshot.decisions.map((decision) => decision.id === decisionId ? { ...decision, relatedObjectIds: [...decision.relatedObjectIds, asset.id] } : decision),
  }
}
