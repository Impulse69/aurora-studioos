import { render, screen } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { MemoryRouter, Route, Routes } from 'react-router-dom'
import { describe, expect, it } from 'vitest'
import { StudioProvider } from '../../app/StudioProvider'
import { LaunchpadPage } from './LaunchpadPage'
import type { StudioRepository } from '../../data/repository'
import { seedStudio } from '../../data/seed'

describe('Launchpad', () => {
  it('turns a spark into a saved production plan without leaving the flow', async () => {
    let saved = seedStudio
    const repository: StudioRepository = { load: () => seedStudio, save: (next) => { saved = next } }
    render(
      <StudioProvider repository={repository}>
        <MemoryRouter initialEntries={['/launchpad']}>
          <Routes>
            <Route path="/launchpad" element={<LaunchpadPage />} />
            <Route path="/projects/:id" element={<h1>Project workbench</h1>} />
          </Routes>
        </MemoryRouter>
      </StudioProvider>,
    )
    await userEvent.click(screen.getByRole('button', { name: /shape this spark/i }))
    expect(screen.getByText('Give your spark an idea')).toBeInTheDocument()
    await userEvent.type(screen.getByLabelText(/rough idea/i), 'A shy cloud learns to paint the sunrise.')
    await userEvent.type(screen.getByLabelText(/working title/i), 'Cloud Painter')
    await userEvent.click(screen.getByRole('button', { name: /shape this spark/i }))
    await userEvent.selectOptions(screen.getByLabelText(/audience/i), '5–7')
    await userEvent.selectOptions(screen.getByLabelText(/format/i), '7 min short')
    await userEvent.click(screen.getByRole('button', { name: /choose context/i }))
    expect(screen.getByText('Wonder before lecture')).toBeInTheDocument()
    await userEvent.click(screen.getByLabelText(/Emotion before explanation/i))
    await userEvent.click(screen.getByRole('button', { name: /build my plan/i }))
    expect(screen.getByText('Your production trail')).toBeInTheDocument()
    expect(screen.getByText('Nia')).toBeInTheDocument()
    await userEvent.click(screen.getByRole('button', { name: /launch project/i }))
    expect(await screen.findByRole('heading', { name: 'Project workbench' })).toBeInTheDocument()
    expect(saved.projects.at(-1)?.title).toBe('Cloud Painter')
    expect(saved.projects.at(-1)?.memoryIds).toEqual(['memory-empathy'])
  })
})
