import { render, screen } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { MemoryRouter } from 'react-router-dom'
import { describe, expect, it } from 'vitest'
import { AppRoutes } from './App'
import { StudioProvider } from './StudioProvider'
import { seedStudio } from '../data/seed'
import type { StudioRepository } from '../data/repository'

const repository: StudioRepository = { load: () => seedStudio, save: () => undefined }

function renderAt(path: string) {
  return render(<StudioProvider repository={repository}><MemoryRouter initialEntries={[path]}><AppRoutes /></MemoryRouter></StudioProvider>)
}

describe('Aurora workspaces', () => {
  it('makes Creative HQ action-led', () => {
    renderAt('/')
    expect(screen.getByRole('heading', { name: /what will we make today/i })).toBeInTheDocument()
    expect(screen.getByRole('link', { name: /start from a spark/i })).toHaveAttribute('href', '/launchpad')
    expect(screen.getByText('Needs your eye')).toBeInTheDocument()
  })

  it('filters the asset library by search', async () => {
    renderAt('/assets')
    await userEvent.type(screen.getByLabelText(/search assets/i), 'Kofi')
    expect(screen.getByText('Kofi silhouette explorations')).toBeInTheDocument()
    expect(screen.queryByText('Mina · expression sheet')).not.toBeInTheDocument()
  })

  it('filters Studio Memory by category', async () => {
    renderAt('/memory')
    await userEvent.click(screen.getByRole('button', { name: 'Safety' }))
    expect(screen.getByText('Storm reassurance')).toBeInTheDocument()
    expect(screen.queryByText('Emotion before explanation')).not.toBeInTheDocument()
  })

  it('labels experiments as simulated', () => {
    renderAt('/experiments')
    expect(screen.getAllByText('Preview · no model called').length).toBeGreaterThan(0)
  })
})
