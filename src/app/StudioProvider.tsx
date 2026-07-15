import { createContext, useCallback, useContext, useMemo, useState, type ReactNode } from 'react'
import { createProjectFromPlan } from '../domain/studio'
import type { ProductionPlan, StudioSnapshot } from '../domain/types'
import { createLocalStudioRepository, type StudioRepository } from '../data/repository'

interface StudioContextValue {
  studio: StudioSnapshot
  createProject(plan: ProductionPlan): string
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

  const value = useMemo(() => ({ studio, createProject, error }), [studio, createProject, error])
  return <StudioContext.Provider value={value}>{children}</StudioContext.Provider>
}

export function useStudio(): StudioContextValue {
  const value = useContext(StudioContext)
  if (!value) throw new Error('useStudio must be used inside StudioProvider')
  return value
}
