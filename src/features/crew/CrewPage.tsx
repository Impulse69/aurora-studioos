import { ArrowRight, Bot, CirclePause, Sparkles } from 'lucide-react'
import { Link } from 'react-router-dom'
import { useStudio } from '../../app/StudioProvider'
import { PageHeader } from '../../components/UI'

export function CrewPage() {
  const { studio } = useStudio()
  return <main className="page page-enter">
    <PageHeader eyebrow="AI Crew" title="Specialists with boundaries." description="A visible crew of creative roles—each with a clear craft, context, and moment to hand control back to you." action={<Link to="/launchpad" className="button button--primary"><Sparkles /> Plan a crew run</Link>} />
    <section className="crew-feature"><div><p className="eyebrow"><CirclePause /> Human checkpoint waiting</p><h2>The Moonseed Garden</h2><p>Story and audience passes are complete. The art-direction motif is ready for your eye.</p><Link to="/projects/project-moonseed" className="button button--dark">Open checkpoint <ArrowRight /></Link></div><div className="run-steps">{studio.crewRuns[0].steps.map((step, index) => <div className={step.status === 'active' ? 'is-active' : ''} key={step.title}><span>{index + 1}</span><div><small>{studio.crew.find((member) => member.id === step.crewId)?.name}</small><strong>{step.title}</strong></div><i>{step.status}</i></div>)}</div></section>
    <div className="crew-roster">{studio.crew.map((member) => <article key={member.id} style={{ '--crew': member.color } as React.CSSProperties}><div className="crew-portrait"><span>{member.name[0]}</span><Bot /></div><p className="eyebrow">{member.discipline}</p><h2>{member.name}</h2><strong>{member.role}</strong><p>{member.note}</p><button className="text-link" disabled title="Editable role cards arrive in a later release">Role card preview <ArrowRight /></button></article>)}</div>
  </main>
}
