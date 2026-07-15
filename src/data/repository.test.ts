import { describe, expect, it } from 'vitest'
import { createLocalStudioRepository } from './repository'
import { seedStudio } from './seed'

function memoryStorage(initial?: string): Storage {
  const values = new Map<string, string>(initial ? [['aurora-studio-v1', initial]] : [])
  return {
    getItem: (key) => values.get(key) ?? null,
    setItem: (key, value) => { values.set(key, value) },
    removeItem: (key) => { values.delete(key) },
    clear: () => values.clear(),
    key: (index) => [...values.keys()][index] ?? null,
    get length() { return values.size },
  }
}

describe('local studio repository', () => {
  it('returns the seeded studio when storage is empty', () => {
    const repository = createLocalStudioRepository(memoryStorage())
    expect(repository.load().projects).toHaveLength(seedStudio.projects.length)
    expect(repository.load().dna.mission).toBe(seedStudio.dna.mission)
  })

  it('round trips a studio snapshot', () => {
    const storage = memoryStorage()
    const repository = createLocalStudioRepository(storage)
    const changed = { ...seedStudio, projects: seedStudio.projects.slice(0, 1) }
    repository.save(changed)
    expect(repository.load().projects).toHaveLength(1)
  })

  it('falls back to seed for an unknown schema', () => {
    const repository = createLocalStudioRepository(memoryStorage(JSON.stringify({ version: 99, projects: [] })))
    expect(repository.load().version).toBe(1)
    expect(repository.load().projects.length).toBeGreaterThan(0)
  })

  it('reports storage write failures', () => {
    const storage = memoryStorage()
    storage.setItem = () => { throw new Error('quota exceeded') }
    const repository = createLocalStudioRepository(storage)
    expect(() => repository.save(seedStudio)).toThrow('Aurora could not save your latest changes')
  })
})
