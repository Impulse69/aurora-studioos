import { createContext, useCallback, useContext, useMemo, useState, type ReactNode } from 'react'
import { approveCrewRun, createProjectFromPlan, progressCrewRun, promoteApprovedConcept, requestCrewRunRevision, startStorySparkRun } from '../domain/studio'
import type { ProductionPlan, StudioSnapshot } from '../domain/types'
import { createLocalStudioRepository, type StudioRepository } from '../data/repository'

interface StudioContextValue {
  studio: StudioSnapshot
  createProject(plan: ProductionPlan): string
  startRun(projectId: string): string
  progressRun(runId: string): void
  approveRun(runId: string, rationale: string): void
  requestRevision(runId: string, rationale: string): void
  promoteRun(runId: string): string
  error: string | null
}

const StudioContext = createContext<StudioContextValue | null>(null)

export function StudioProvider({ children, repository = createLocalStudioRepository(window.localStorage) }: { children: ReactNode; repository?: StudioRepository }) {
  const [studio, setStudio] = useState(() => repository.load())
  const [error, setError] = useState<string | null>(null)

  const createProject = useCallback((plan: ProductionPlan) => {
    const id = `project-${Date.now().toString(36)}`
    const next = createProjectFromPlan(studio, plan, id)
    try {
      repository.save(next)
      setStudio(next)
      setError(null)
      return id
    } catch (cause) {
      setError(cause instanceof Error ? cause.message : 'Aurora could not save your latest changes')
      return ''
    }
  }, [repository, studio])

  const persist = useCallback((next: StudioSnapshot) => {
    try {
      repository.save(next)
      setStudio(next)
      setError(null)
      return true
    } catch (cause) {
      setError(cause instanceof Error ? cause.message : 'Aurora could not save your latest changes')
      return false
    }
  }, [repository])

  const startRun = useCallback((projectId: string) => {
    const id = `run-${Date.now().toString(36)}`
    return persist(startStorySparkRun(studio, projectId, id)) ? id : ''
  }, [persist, studio])
  const progressRun = useCallback((runId: string) => { persist(progressCrewRun(studio, runId)) }, [persist, studio])
  const approveRun = useCallback((runId: string, rationale: string) => { persist(approveCrewRun(studio, runId, rationale)) }, [persist, studio])
  const requestRevision = useCallback((runId: string, rationale: string) => { persist(requestCrewRunRevision(studio, runId, rationale)) }, [persist, studio])
  const promoteRun = useCallback((runId: string) => {
    const id = `asset-concept-${Date.now().toString(36)}`
    return persist(promoteApprovedConcept(studio, runId, id)) ? id : ''
  }, [persist, studio])

  const value = useMemo(() => ({ studio, createProject, startRun, progressRun, approveRun, requestRevision, promoteRun, error }), [studio, createProject, startRun, progressRun, approveRun, requestRevision, promoteRun, error])
  return <StudioContext.Provider value={value}>{children}</StudioContext.Provider>
}

export function useStudio(): StudioContextValue {
  const value = useContext(StudioContext)
  if (!value) throw new Error('useStudio must be used inside StudioProvider')
  return value
}
