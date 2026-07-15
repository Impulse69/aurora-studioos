import { Navigate, Route, Routes } from 'react-router-dom'
import { Shell } from './Shell'
import { HQPage } from '../features/hq/HQPage'
import { LaunchpadPage } from '../features/launchpad/LaunchpadPage'
import { ProjectsPage, ProjectPage } from '../features/projects/ProjectsPage'
import { CrewPage } from '../features/crew/CrewPage'
import { PromptLabPage } from '../features/prompts/PromptLabPage'
import { AssetsPage } from '../features/assets/AssetsPage'
import { ExperimentsPage } from '../features/experiments/ExperimentsPage'
import { MemoryPage } from '../features/memory/MemoryPage'
import { DnaPage } from '../features/dna/DnaPage'

export function AppRoutes() {
  return <Routes><Route element={<Shell />}>
    <Route index element={<HQPage />} /><Route path="launchpad" element={<LaunchpadPage />} />
    <Route path="projects" element={<ProjectsPage />} /><Route path="projects/:id" element={<ProjectPage />} />
    <Route path="crew" element={<CrewPage />} /><Route path="prompts" element={<PromptLabPage />} />
    <Route path="assets" element={<AssetsPage />} /><Route path="experiments" element={<ExperimentsPage />} />
    <Route path="memory" element={<MemoryPage />} /><Route path="dna" element={<DnaPage />} />
    <Route path="*" element={<Navigate to="/" replace />} />
  </Route></Routes>
}
