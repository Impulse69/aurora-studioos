export type ProjectStage = 'spark' | 'development' | 'script' | 'storyboard' | 'voice' | 'animation' | 'review' | 'delivered'
export type ProjectHealth = 'on-track' | 'at-risk' | 'blocked'

export interface SparkInput {
  idea: string
  title: string
  ageBand: string
  format: string
  tone: string
  creativeGoal: string
  memoryIds: string[]
}

export interface StudioDNA {
  mission: string
  audiencePromise: string
  storyPrinciples: string[]
  visualLanguage: string[]
  voicePrinciples: string[]
  safetyRules: string[]
}

export interface Milestone {
  id: string
  stage: ProjectStage
  title: string
  description: string
  status: 'complete' | 'active' | 'upcoming'
}

export interface ProductionPlan {
  id: string
  spark: SparkInput
  milestones: Milestone[]
  crewIds: string[]
  dnaPrinciples: string[]
  createdAt: string
}

export interface Project {
  id: string
  title: string
  logline: string
  creativeGoal: string
  kind: 'idea' | 'short' | 'episode' | 'special'
  ageBand: string
  format: string
  tone: string
  stage: ProjectStage
  health: ProjectHealth
  owner: string
  dueDate: string
  accent: string
  updatedAt: string
  memoryIds: string[]
  assetIds: string[]
  crewRunIds: string[]
  plan?: ProductionPlan
}

export interface CrewMember {
  id: string
  name: string
  role: string
  discipline: string
  note: string
  color: string
}

export interface Asset {
  id: string
  title: string
  type: 'character' | 'world' | 'script' | 'storyboard' | 'audio' | 'concept'
  status: 'draft' | 'approved' | 'in-review'
  projectIds: string[]
  tags: string[]
  version: number
  createdBy: string
  accent: string
  provenance: string
  provenanceRunId?: string
}

export interface PromptTemplate {
  id: string
  name: string
  purpose: string
  discipline: string
  body: string
  variables: string[]
  version: number
  performanceNote: string
}

export interface Experiment {
  id: string
  title: string
  projectId: string
  promptTemplateId: string
  modelLabel: string
  output: string
  rating: number
  status: 'promising' | 'exploring' | 'promoted'
}

export interface MemoryEntry {
  id: string
  title: string
  category: 'canon' | 'audience' | 'style' | 'safety' | 'decision' | 'lesson'
  content: string
  tags: string[]
  source: string
}

export interface CrewStep {
  crewId: string
  title: string
  status: 'complete' | 'active' | 'waiting'
  checkpoint?: boolean
  outputPreview?: string
}

export interface Decision {
  id: string
  question: string
  outcome: 'approved' | 'revision-requested'
  rationale: string
  actor: string
  createdAt: string
  relatedObjectIds: string[]
}

export interface CrewRun {
  id: string
  projectId: string
  title: string
  status: 'queued' | 'running' | 'checkpoint' | 'approved' | 'complete'
  currentStep: number
  steps: CrewStep[]
  decisionId?: string
  promotedAssetId?: string
  revisionCount?: number
  createdAt?: string
}

export interface StudioSnapshot {
  version: 1
  projects: Project[]
  crew: CrewMember[]
  assets: Asset[]
  prompts: PromptTemplate[]
  experiments: Experiment[]
  memory: MemoryEntry[]
  crewRuns: CrewRun[]
  decisions: Decision[]
  dna: StudioDNA
}
