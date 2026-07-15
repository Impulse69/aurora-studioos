import { ArrowUpRight, Beaker, Star } from 'lucide-react'
import { Link } from 'react-router-dom'
import { useStudio } from '../../app/StudioProvider'
import { PageHeader, StatusPill } from '../../components/UI'

export function ExperimentsPage() {
  const { studio } = useStudio()
  return <main className="page page-enter"><PageHeader eyebrow="Experiment Bench" title="Try boldly. Remember why." description="Compare creative runs, record what changed, and promote the discoveries worth carrying forward." action={<Link to="/prompts" className="button button--primary"><Beaker /> Choose a prompt</Link>} /><div className="experiment-grid">{studio.experiments.map((experiment, index) => { const project = studio.projects.find((item) => item.id === experiment.projectId); return <article className="experiment-card" key={experiment.id}><header><div><small>EX–{18 + index * 3}</small><StatusPill tone={experiment.status === 'promoted' ? 'green' : experiment.status === 'promising' ? 'coral' : 'gold'}>{experiment.status}</StatusPill></div><ArrowUpRight /></header><p className="eyebrow">{project?.title}</p><h2>{experiment.title}</h2><blockquote>“{experiment.output}”</blockquote><div className="rating">{Array.from({ length: 5 }).map((_, star) => <Star key={star} fill={star < experiment.rating ? 'currentColor' : 'none'} />)}</div><footer><div><strong>{experiment.modelLabel}</strong><span className="preview-label">Preview · no model called</span></div><small>{studio.prompts.find((prompt) => prompt.id === experiment.promptTemplateId)?.name}</small></footer></article> })}</div></main>
}
