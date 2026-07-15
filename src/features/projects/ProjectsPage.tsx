import { ArrowLeft, ArrowRight, Calendar, CheckCircle2, Plus, RotateCcw, Search, Sparkles, Users } from 'lucide-react'
import { Link, useParams } from 'react-router-dom'
import { useState } from 'react'
import { useStudio } from '../../app/StudioProvider'
import { EmptyState, HealthDot, PageHeader, StagePill } from '../../components/UI'
import { projectProgress, selectProject } from '../../domain/studio'
import type { CrewRun } from '../../domain/types'

export function ProjectsPage() {
  const { studio } = useStudio()
  const [query, setQuery] = useState('')
  const projects = studio.projects.filter((project) => `${project.title} ${project.logline}`.toLowerCase().includes(query.toLowerCase()))
  return <main className="page page-enter">
    <PageHeader eyebrow="Project room" title="Every story, still alive." description="Ideas, episodes, and specials—each carrying its creative context from spark to screen." action={<Link className="button button--primary" to="/launchpad"><Plus size={16} /> New spark</Link>} />
    <label className="search-field"><Search /><span className="sr-only">Search projects</span><input aria-label="Search projects" value={query} onChange={(event) => setQuery(event.target.value)} placeholder="Search story threads…" /></label>
    {projects.length ? <div className="project-gallery">{projects.map((project) => <Link className="project-tile" to={`/projects/${project.id}`} style={{ '--project': project.accent } as React.CSSProperties} key={project.id}><div className="project-tile__art"><span>{project.title.slice(0, 1)}</span><i /><b /></div><div className="project-tile__body"><div><StagePill stage={project.stage} /><HealthDot health={project.health} /></div><h2>{project.title}</h2><p>{project.logline}</p><div className="aurora-thread"><span style={{ width: `${projectProgress(project)}%` }} /></div><footer><small>{project.owner} · due {new Date(project.dueDate).toLocaleDateString('en', { month: 'short', day: 'numeric' })}</small><ArrowRight /></footer></div></Link>)}</div> : <EmptyState title="No threads match" copy="Try another title or story phrase." />}
  </main>
}

function RunConsole({ run }: { run: CrewRun }) {
  const { studio, progressRun, approveRun, requestRevision, promoteRun } = useStudio()
  const [rationale, setRationale] = useState('')
  const project = selectProject(studio, run.projectId)!
  const decision = studio.decisions.find((item) => item.id === run.decisionId)
  const activeStep = run.steps[run.currentStep]

  return <section className="run-console workbench-panel workbench-panel--wide">
    <header><div><p className="eyebrow"><Sparkles /> Story Spark run</p><h2>{run.status === 'checkpoint' ? 'Your direction is ready for review.' : run.status === 'approved' ? 'Direction approved.' : run.status === 'complete' ? 'Approved concept promoted.' : `${studio.crew.find((member) => member.id === activeStep?.crewId)?.name ?? 'Crew'} is shaping the concept.`}</h2></div><span className={`run-status run-status--${run.status}`}>{run.status}</span></header>
    <div className="run-step-list">{run.steps.map((step, index) => { const member = studio.crew.find((item) => item.id === step.crewId)!; return <article className={`run-step run-step--${step.status}`} key={step.crewId}><div className="run-step__person" style={{ '--crew': member.color } as React.CSSProperties}><span>{step.status === 'complete' ? <CheckCircle2 /> : index + 1}</span><div><strong>{member.name}</strong><small>{member.role}</small></div></div><div><h3>{step.title}</h3>{step.outputPreview ? <p>{step.outputPreview}</p> : <p className="muted-copy">Waiting for the prior handoff.</p>}<span className="preview-label">{step.outputPreview ? 'Local preview · no model called' : step.status}</span></div></article> })}</div>

    {run.status === 'running' && <div className="run-action"><div><strong>Complete {studio.crew.find((member) => member.id === activeStep?.crewId)?.name}’s pass</strong><p>This creates a persisted local preview using the project brief, attached memory, and Studio DNA.</p></div><button className="button button--dark" onClick={() => progressRun(run.id)}>Generate local preview <ArrowRight /></button></div>}
    {run.status === 'checkpoint' && <div className="checkpoint-card"><div><p className="eyebrow">Mandatory human checkpoint</p><h3>Is this concept direction ready to become production context?</h3><p>Record why you are approving it or what the crew should revise. Aurora will preserve this decision with the run.</p></div><label>Decision rationale<textarea aria-label="Decision rationale" value={rationale} onChange={(event) => setRationale(event.target.value)} rows={3} placeholder="The emotional promise is clear because…" /></label><div className="checkpoint-actions"><button className="button button--ghost" disabled={!rationale.trim()} onClick={() => { requestRevision(run.id, rationale); setRationale('') }}><RotateCcw /> Request revision</button><button className="button button--primary" disabled={!rationale.trim()} onClick={() => approveRun(run.id, rationale)}><CheckCircle2 /> Approve direction</button></div></div>}
    {run.status === 'approved' && <div className="run-action run-action--approved"><div><strong>Approval recorded</strong><p>“{decision?.rationale}”</p></div><button className="button button--primary" onClick={() => promoteRun(run.id)}>Promote approved concept <ArrowRight /></button></div>}
    {run.status === 'complete' && <div className="run-action run-action--approved"><div><strong>{project.title} is now in Development</strong><p>The approved concept is attached as a provenance-linked asset. This run is complete and remains auditable.</p></div><Link className="button button--dark" to="/assets">Open concept asset <ArrowRight /></Link></div>}
  </section>
}

export function ProjectPage() {
  const { id } = useParams()
  const { studio, startRun, error } = useStudio()
  const project = selectProject(studio, id ?? '')
  if (!project) return <main className="page"><EmptyState title="This story thread isn’t here" copy="Return to Projects and choose another thread." /></main>
  const memories = studio.memory.filter((entry) => project.memoryIds.includes(entry.id))
  const assets = studio.assets.filter((asset) => project.assetIds.includes(asset.id))
  const run = project.crewRunIds.map((runId) => studio.crewRuns.find((item) => item.id === runId)).filter(Boolean).at(-1)
  const crewIds = run?.steps.map((step) => step.crewId) ?? project.plan?.crewIds ?? []
  const crew = crewIds.map((crewId) => studio.crew.find((member) => member.id === crewId)).filter(Boolean)
  return <main className="workbench page-enter" style={{ '--project': project.accent } as React.CSSProperties}>
    <Link to="/projects" className="back-link"><ArrowLeft /> Project room</Link>
    <header className="workbench__hero"><div><div className="workbench__meta"><StagePill stage={project.stage} /><HealthDot health={project.health} /><span>{project.format}</span></div><h1>{project.title}</h1><p>{project.logline}</p></div><div className="workbench__score"><span>{projectProgress(project)}%</span><small>story trail</small></div></header>
    <section className="thread-map"><div className="thread-line" />{(project.plan?.milestones ?? [{ stage: project.stage, title: 'Current production stage', status: 'active' }]).map((milestone, index) => <article className={milestone.stage === project.stage ? 'is-active' : milestone.status === 'complete' ? 'is-complete' : ''} key={`${milestone.stage}-${index}`}><span>{index + 1}</span><small>{milestone.stage}</small><strong>{milestone.title}</strong></article>)}</section>
    {error && <div className="form-errors" role="alert">{error}</div>}
    <div className="workbench-grid">
      {!run && project.stage === 'spark' && <section className="workbench-panel workbench-panel--wide start-run-card"><header><div><p className="eyebrow">Next move</p><h2>Start the Story Spark crew</h2></div><button className="button button--dark" onClick={() => startRun(project.id)}>Start Story Spark run <Sparkles /></button></header><p>Nia, Milo, and Safi will shape three local previews from this brief, attached Studio Memory, and Studio DNA. The run must stop for your approval before anything is promoted.</p><div className="preview-label">Simulated locally · no model called</div></section>}
      {run && <RunConsole run={run} />}
      {project.stage !== 'spark' && !run && <section className="workbench-panel workbench-panel--wide"><p className="eyebrow">Next move</p><h2>Shape the next production pass</h2><p>The Story Spark slice is complete for this project stage. Later production tools remain intentionally unavailable.</p></section>}
      <section className="workbench-panel"><p className="eyebrow"><Users /> Attached context</p><h2>{memories.length} pieces of studio memory</h2>{memories.map((entry) => <div className="context-line" key={entry.id}><span>{entry.category}</span><strong>{entry.title}</strong></div>)}{!memories.length && <small>No memory attached yet.</small>}</section>
      <section className="workbench-panel"><p className="eyebrow"><Calendar /> Plan</p><h2>{project.plan?.milestones.length ?? 0} milestones</h2><p>Owner: {project.owner}<br />Target: {new Date(project.dueDate).toLocaleDateString('en', { month: 'long', day: 'numeric' })}</p></section>
      <section className="workbench-panel workbench-panel--wide"><p className="eyebrow">Connected materials</p><div className="materials-row">{assets.map((asset) => <div key={asset.id}><span style={{ background: asset.accent }}>{asset.type.slice(0, 2).toUpperCase()}</span><strong>{asset.title}</strong><small>v{asset.version} · {asset.status}</small></div>)}{!assets.length && <p>Your first promoted crew output will appear here.</p>}</div><div className="crew-chips">{crew.map((member) => member && <span key={member.id} style={{ borderColor: member.color }}>{member.name} · {member.role}</span>)}</div></section>
    </div>
  </main>
}
