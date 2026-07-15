import { ArrowRight, CheckCircle2, Compass, Sparkles, WandSparkles } from 'lucide-react'
import { Link } from 'react-router-dom'
import { useStudio } from '../../app/StudioProvider'
import { HealthDot, StagePill } from '../../components/UI'
import { projectProgress } from '../../domain/studio'

export function HQPage() {
  const { studio } = useStudio()
  const active = studio.projects.filter((project) => project.stage !== 'delivered')
  const checkpoints = studio.crewRuns.filter((run) => run.status === 'checkpoint')
  const checkpoint = checkpoints[0]
  const checkpointProject = checkpoint && studio.projects.find((project) => project.id === checkpoint.projectId)
  const liveRuns = studio.crewRuns.filter((run) => ['running', 'checkpoint', 'approved'].includes(run.status))
  const crewState = studio.crew.slice(0, 4).map((member) => {
    const step = liveRuns.flatMap((run) => run.steps).find((item) => item.crewId === member.id && item.status === 'active')
    const completed = liveRuns.flatMap((run) => run.steps).some((item) => item.crewId === member.id && item.status === 'complete')
    return { member, label: step ? 'Working' : completed ? 'Handoff ready' : 'Ready' }
  })
  const workingCount = crewState.filter((item) => item.label !== 'Ready').length

  return <main className="hq page-enter">
    <section className="hq-hero"><div><p className="eyebrow"><span className="live-dot" /> Wednesday · Studio pulse</p><h1 aria-label="What will we make today?">What will we<br /><em>make today?</em></h1><p className="lede">{checkpoints.length ? `${checkpoints.length} creative decision${checkpoints.length > 1 ? 's' : ''} need your eye.` : 'No approvals are waiting. Start a spark or move an active story forward.'}</p><div className="hero-actions"><Link className="button button--primary" to="/launchpad"><Sparkles size={17} /> Start from a spark</Link><Link className="text-link" to="/projects">Open the project room <ArrowRight size={15} /></Link></div></div><div className="sun-disc" aria-hidden="true"><WandSparkles /><span>Make space<br />for wonder.</span></div></section>
    <section className="hq-grid">
      <article className="attention-card"><header><div><p className="eyebrow"><span className="pulse-dot" /> {checkpoint ? 'Needs your eye' : 'Approval queue'}</p><h2>{checkpoint ? 'One human decision unlocks the next scene.' : 'The crew is clear to keep creating.'}</h2></div><span className="count-badge">{String(checkpoints.length).padStart(2, '0')}</span></header>{checkpoint && checkpointProject ? <div className="approval-item"><div className="approval-icon"><CheckCircle2 /></div><div><small>{checkpointProject.title} · crew checkpoint</small><h3>Approve or revise the concept direction</h3><p>All three Story Spark previews are ready with project context attached.</p></div><Link to={`/projects/${checkpointProject.id}`}>Review <ArrowRight size={14} /></Link></div> : <div className="approval-item"><div className="approval-icon"><CheckCircle2 /></div><div><small>Nothing waiting</small><h3>Your approval queue is clear</h3><p>Start or continue a Story Spark run from any Spark-stage project.</p></div><Link to="/projects">Projects <ArrowRight size={14} /></Link></div>}</article>
      <aside className="crew-pulse-card"><header><p className="eyebrow">AI crew pulse</p><span>{workingCount} engaged</span></header><div className="crew-stack">{crewState.map(({ member, label }) => <div className="crew-mini" key={member.id} style={{ '--crew': member.color } as React.CSSProperties}><span>{member.name[0]}</span><div><strong>{member.name}</strong><small>{member.role}</small></div><i>{label}</i></div>)}</div><Link to="/crew" className="text-link">Open crew runs <ArrowRight size={14} /></Link></aside>
    </section>
    <section className="section-block"><div className="section-heading"><div><p className="eyebrow">In motion</p><h2>Active story threads</h2></div><Link to="/projects" className="text-link">View all projects <ArrowRight size={14} /></Link></div><div className="project-row">{active.map((project, i) => <Link to={`/projects/${project.id}`} className="project-card" style={{ '--project': project.accent, '--delay': `${i * 90}ms` } as React.CSSProperties} key={project.id}><div className="project-card__top"><StagePill stage={project.stage} /><HealthDot health={project.health} /></div><h3>{project.title}</h3><p>{project.logline}</p><div className="aurora-thread"><span style={{ width: `${projectProgress(project)}%` }} /></div><footer><small>{projectProgress(project)}% through the trail</small><ArrowRight size={16} /></footer></Link>)}</div></section>
    <section className="discovery-strip"><div><Compass /><p><span>Discovery from the studio</span><strong>Quiet courage stories land best when the brave action helps someone else.</strong></p></div><Link to="/memory">Open in Studio Memory <ArrowRight size={14} /></Link></section>
  </main>
}
