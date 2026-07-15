import { describe, expect, it } from 'vitest'
import { createLocalStudioRepository } from '../../data/repository'
import { seedStudio } from '../../data/seed'
import {
  approveCrewRun,
  buildProductionPlan,
  createProjectFromPlan,
  progressCrewRun,
  promoteApprovedConcept,
  startStorySparkRun,
} from '../../domain/studio'

function memoryStorage(): Storage {
  const values = new Map<string, string>()
  return {
    getItem: (key) => values.get(key) ?? null,
    setItem: (key, value) => { values.set(key, value) },
    removeItem: (key) => { values.delete(key) },
    clear: () => values.clear(),
    key: (index) => [...values.keys()][index] ?? null,
    get length() { return values.size },
  }
}

describe('Spark to Approved Concept', () => {
  it('preserves the run, approval, concept asset, provenance, and Development stage through reload', () => {
    const plan = buildProductionPlan({
      idea: 'Lumi follows a fallen star through a forest that changes with her feelings.',
      title: 'Lumi and the Lost Little Star',
      ageBand: '5–7',
      format: '7 min short',
      tone: 'Tender wonder',
      creativeGoal: 'Help children name uncertainty without losing curiosity.',
      memoryIds: ['memory-empathy'],
    }, seedStudio.dna)
    let studio = createProjectFromPlan(structuredClone(seedStudio), plan, 'project-lumi')

    studio = startStorySparkRun(studio, 'project-lumi', 'run-lumi')
    studio = progressCrewRun(studio, 'run-lumi')
    studio = progressCrewRun(studio, 'run-lumi')
    studio = progressCrewRun(studio, 'run-lumi')

    const checkpoint = studio.crewRuns.find((run) => run.id === 'run-lumi')!
    expect(checkpoint.status).toBe('checkpoint')
    expect(checkpoint.steps.every((step) => step.outputPreview?.includes('Lumi'))).toBe(true)
    expect(checkpoint.steps[1].outputPreview).toContain('Emotion before explanation')
    expect(checkpoint.steps[2].outputPreview).toContain('Wonder before lecture')

    studio = approveCrewRun(studio, 'run-lumi', 'The emotional promise and moonlit visual motif are clear and age-appropriate.', 'decision-lumi')
    studio = promoteApprovedConcept(studio, 'run-lumi', 'asset-lumi-concept')

    const repository = createLocalStudioRepository(memoryStorage())
    repository.save(studio)
    const reloaded = repository.load()
    const project = reloaded.projects.find((item) => item.id === 'project-lumi')!
    const run = reloaded.crewRuns.find((item) => item.id === 'run-lumi')!
    const asset = reloaded.assets.find((item) => item.id === 'asset-lumi-concept')!
    const decision = reloaded.decisions.find((item) => item.id === 'decision-lumi')!

    expect(project.stage).toBe('development')
    expect(project.assetIds).toContain(asset.id)
    expect(run.promotedAssetId).toBe(asset.id)
    expect(asset.provenanceRunId).toBe(run.id)
    expect(asset.projectIds).toContain(project.id)
    expect(decision.rationale).toContain('age-appropriate')
    expect(decision.relatedObjectIds).toEqual(expect.arrayContaining([project.id, run.id, asset.id]))
  })
})
