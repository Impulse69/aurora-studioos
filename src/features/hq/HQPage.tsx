import { ArrowRight, CheckCircle2, Clock3, Compass, Sparkles, WandSparkles } from 'lucide-react'
import { Link } from 'react-router-dom'
import { useStudio } from '../../app/StudioProvider'
import { HealthDot, StagePill } from '../../components/UI'
import { projectProgress } from '../../domain/studio'

export function HQPage() {
  const { studio } = useStudio(); const active = studio.projects.filter((project) => project.stage !== 'delivered')
  return <main className="hq page-enter">
    <section className="hq-hero"><div><p className="eyebrow"><span className="live-dot" /> Wednesday · Studio pulse</p><h1 aria-label="What will we make today?">What will we<br /><em>make today?</em></h1><p className="lede">Ideas are moving. One decision needs your eye, and three stories have momentum.</p><div className="hero-actions"><Link className="button button--primary" to="/launchpad"><Sparkles size={17} /> Start from a spark</Link><Link className="text-link" to="/projects">Open the project room <ArrowRight size={15} /></Link></div></div><div className="sun-disc" aria-hidden="true"><WandSparkles /><span>Make space<br />for wonder.</span></div></section>
    <section className="hq-grid">
      <article className="attention-card"><header><div><p className="eyebrow"><span className="pulse-dot" /> Needs your eye</p><h2>One human decision<br />unlocks the next scene.</h2></div><span className="count-badge">01</span></header><div className="approval-item"><div className="approval-icon"><CheckCircle2 /></div><div><small>The Moonseed Garden · crew checkpoint</small><h3>Approve the garden’s visual motif</h3><p>Safi has prepared a motif using the approved moonlight language.</p></div><Link to="/projects/project-moonseed">Review <ArrowRight size={14} /></Link></div></article>
      <aside className="crew-pulse-card"><header><p className="eyebrow">AI crew pulse</p><span>3 active</span></header><div className="crew-stack">{studio.crew.slice(0, 4).map((member, i) => <div className="crew-mini" key={member.id} style={{ '--crew': member.color, '--delay': `${i * 80}ms` } as React.CSSProperties}><span>{member.name[0]}</span><div><strong>{member.name}</strong><small>{member.role}</small></div><i>{i === 0 ? 'Thinking' : i === 1 ? 'Reviewing' : 'Ready'}</i></div>)}</div><Link to="/crew" className="text-link">Meet the whole crew <ArrowRight size={14} /></Link></aside>
    </section>
    <section className="section-block"><div className="section-heading"><div><p className="eyebrow">In motion</p><h2>Active story threads</h2></div><Link to="/projects" className="text-link">View all projects <ArrowRight size={14} /></Link></div><div className="project-row">{active.map((project, i) => <Link to={`/projects/${project.id}`} className="project-card" style={{ '--project': project.accent, '--delay': `${i * 90}ms` } as React.CSSProperties} key={project.id}><div className="project-card__top"><StagePill stage={project.stage} /><HealthDot health={project.health} /></div><h3>{project.title}</h3><p>{project.logline}</p><div className="aurora-thread"><span style={{ width: `${projectProgress(project)}%` }} /></div><footer><small>{projectProgress(project)}% through the trail</small><ArrowRight size={16} /></footer></Link>)}</div></section>
    <section className="discovery-strip"><div><Compass /><p><span>Discovery from the studio</span><strong>Quiet courage stories land best when the brave action helps someone else.</strong></p></div><Link to="/memory">Open in Studio Memory <ArrowRight size={14} /></Link></section>
  </main>
}
