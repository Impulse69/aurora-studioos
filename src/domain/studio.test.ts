import { describe, expect, it } from 'vitest'
import { buildProductionPlan, createProjectFromPlan, moveProjectStage, validateSpark } from './studio'
import type { SparkInput, StudioDNA, StudioSnapshot } from './types'

const spark: SparkInput = {
  idea: 'A shy cloud learns to paint the sunrise with help from a noisy toucan.',
  title: 'Cloud Painter',
  ageBand: '5–7',
  format: '7 min short',
  tone: 'Wonder-filled comedy',
  creativeGoal: 'Help children see asking for help as a strength.',
  memoryIds: ['memory-empathy'],
}

const dna: StudioDNA = {
  mission: 'Make brave, beautiful stories for growing minds.',
  audiencePromise: 'Every story leaves a child more curious and more capable.',
  storyPrinciples: ['Wonder before lecture', 'Emotion earns the lesson'],
  visualLanguage: ['Tactile shapes', 'Sunlit color'],
  voicePrinciples: ['Warm, never winking'],
  safetyRules: ['No peril without reassurance'],
}

describe('Launchpad domain', () => {
  it('requires an idea and title', () => {
    expect(validateSpark({ ...spark, idea: '', title: '' })).toEqual([
      'Give your spark an idea',
      'Give this project a working title',
    ])
  })

  it('builds a deterministic plan shaped by Studio DNA', () => {
    const plan = buildProductionPlan(spark, dna)
    expect(plan.milestones.map((milestone) => milestone.stage)).toEqual([
      'spark', 'development', 'script', 'storyboard',
    ])
    expect(plan.dnaPrinciples).toEqual(['Wonder before lecture', 'Emotion earns the lesson'])
    expect(plan.crewIds).toEqual(['crew-story', 'crew-child', 'crew-art'])
  })

  it('creates one new project with the plan attached', () => {
    const snapshot = { projects: [] } as unknown as StudioSnapshot
    const next = createProjectFromPlan(snapshot, buildProductionPlan(spark, dna), 'project-new')
    expect(next.projects).toHaveLength(1)
    expect(next.projects[0].title).toBe('Cloud Painter')
    expect(next.projects[0].plan?.milestones).toHaveLength(4)
  })

  it('only moves a project one production stage at a time', () => {
    const project = createProjectFromPlan(
      { projects: [] } as unknown as StudioSnapshot,
      buildProductionPlan(spark, dna),
      'project-new',
    ).projects[0]
    expect(moveProjectStage(project, 'development').stage).toBe('development')
    expect(moveProjectStage(project, 'storyboard').stage).toBe('spark')
  })
})
