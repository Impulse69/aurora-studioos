import { render, screen } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { describe, expect, it } from 'vitest'
import { StudioProvider, useStudio } from './StudioProvider'
import type { StudioRepository } from '../data/repository'
import { seedStudio } from '../data/seed'
import { buildProductionPlan } from '../domain/studio'

function Probe() {
  const { studio, createProject } = useStudio()
  const plan = buildProductionPlan({ idea: 'A small star gets lost.', title: 'Pocket Star', ageBand: '4–6', format: '7 min short', tone: 'Gentle', creativeGoal: 'Practice asking for directions.', memoryIds: [] }, studio.dna)
  return <button onClick={() => createProject(plan)}>{studio.projects.length} projects</button>
}

describe('StudioProvider', () => {
  it('loads and persists a created project', async () => {
    let saved = seedStudio
    const repository: StudioRepository = { load: () => seedStudio, save: (next) => { saved = next } }
    render(<StudioProvider repository={repository}><Probe /></StudioProvider>)
    expect(screen.getByRole('button')).toHaveTextContent('3 projects')
    await userEvent.click(screen.getByRole('button'))
    expect(screen.getByRole('button')).toHaveTextContent('4 projects')
    expect(saved.projects.at(-1)?.title).toBe('Pocket Star')
  })
})
