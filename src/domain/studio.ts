import type { ProductionPlan, Project, ProjectStage, SparkInput, StudioDNA, StudioSnapshot } from './types'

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
