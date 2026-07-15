import type { StudioSnapshot } from '../domain/types'
import { seedStudio } from './seed'

const STORAGE_KEY = 'aurora-studio-v1'

function normalize(snapshot: StudioSnapshot): StudioSnapshot {
  return {
    ...snapshot,
    decisions: snapshot.decisions ?? [],
    crewRuns: (snapshot.crewRuns ?? []).map((run) => ({ revisionCount: 0, ...run })),
  }
}

export interface StudioRepository {
  load(): StudioSnapshot
  save(snapshot: StudioSnapshot): void
}

export function createLocalStudioRepository(storage: Storage): StudioRepository {
  return {
    load() {
      try {
        const raw = storage.getItem(STORAGE_KEY)
        if (!raw) return structuredClone(seedStudio)
        const parsed = JSON.parse(raw) as StudioSnapshot
        return parsed.version === 1 ? normalize(parsed) : structuredClone(seedStudio)
      } catch {
        return structuredClone(seedStudio)
      }
    },
    save(snapshot) {
      try {
        storage.setItem(STORAGE_KEY, JSON.stringify(snapshot))
      } catch {
        throw new Error('Aurora could not save your latest changes')
      }
    },
  }
}
