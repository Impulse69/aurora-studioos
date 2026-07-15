import { useMemo, useState } from 'react'
import { ArrowLeft, ArrowRight, Check, Sparkles } from 'lucide-react'
import { useNavigate } from 'react-router-dom'
import { useStudio } from '../../app/StudioProvider'
import { buildProductionPlan, validateSpark } from '../../domain/studio'
import type { SparkInput } from '../../domain/types'

const initialSpark: SparkInput = { idea: '', title: '', ageBand: '', format: '', tone: 'Wonder-filled comedy', creativeGoal: '', memoryIds: [] }

export function LaunchpadPage() {
  const { studio, createProject, error: saveError } = useStudio()
  const navigate = useNavigate()
  const [step, setStep] = useState(0)
  const [spark, setSpark] = useState(initialSpark)
  const [errors, setErrors] = useState<string[]>([])
  const plan = useMemo(() => buildProductionPlan(spark, studio.dna), [spark, studio.dna])
  const steps = ['Spark', 'Shape', 'Context', 'Plan']

  function update<K extends keyof SparkInput>(key: K, value: SparkInput[K]) {
    setSpark((current) => ({ ...current, [key]: value }))
  }

  function next() {
    if (step === 0) {
      const nextErrors = validateSpark({ ...spark, ageBand: spark.ageBand || 'pending', format: spark.format || 'pending' }).filter((message) => !message.includes('audience') && !message.includes('format'))
      if (nextErrors.length) return setErrors(nextErrors)
    }
    if (step === 1) {
      const nextErrors = validateSpark(spark).filter((message) => message.includes('audience') || message.includes('format'))
      if (nextErrors.length) return setErrors(nextErrors)
    }
    setErrors([])
    setStep((current) => Math.min(3, current + 1))
  }

  function toggleMemory(id: string) {
    update('memoryIds', spark.memoryIds.includes(id) ? spark.memoryIds.filter((item) => item !== id) : [...spark.memoryIds, id])
  }

  function launch() {
    const id = createProject(plan)
    if (id) navigate(`/projects/${id}`)
  }

  return (
    <main className="launchpad page-enter">
      <header className="launchpad__header">
        <div>
          <p className="eyebrow"><Sparkles size={14} /> Launchpad</p>
          <h1>Start with a spark.<br /><em>Leave with a plan.</em></h1>
          <p className="lede">Aurora gathers the right studio context, crew, and milestones around your idea—without interrupting the creative thought.</p>
        </div>
        <div className="idea-orbit" aria-hidden="true"><span>{step + 1}</span><small>of 4</small></div>
      </header>

      <nav className="stepper" aria-label="Launchpad progress">
        {steps.map((label, index) => <div className={index === step ? 'step is-active' : index < step ? 'step is-done' : 'step'} key={label}><span>{index < step ? <Check size={14} /> : index + 1}</span>{label}</div>)}
      </nav>

      <section className="launchpad__surface">
        {errors.length > 0 && <div className="form-errors" role="alert">{errors.map((message) => <p key={message}>{message}</p>)}</div>}
        {saveError && <div className="form-errors" role="alert">{saveError}</div>}

        {step === 0 && <div className="launch-step">
          <div className="section-number">01 · The raw thing</div>
          <h2>What’s tugging at you?</h2>
          <p>Messy is useful. A sentence is enough.</p>
          <label>Rough idea<textarea autoFocus value={spark.idea} onChange={(event) => update('idea', event.target.value)} placeholder="A shy cloud learns to paint the sunrise…" rows={5} /></label>
          <label>Working title<input value={spark.title} onChange={(event) => update('title', event.target.value)} placeholder="Cloud Painter" /></label>
        </div>}

        {step === 1 && <div className="launch-step">
          <div className="section-number">02 · Give it a silhouette</div>
          <h2>Shape the promise.</h2>
          <div className="field-grid">
            <label>Audience<select value={spark.ageBand} onChange={(event) => update('ageBand', event.target.value)}><option value="">Choose an age band</option><option>3–5</option><option>4–6</option><option>5–7</option><option>6–8</option><option>8–10</option></select></label>
            <label>Format<select value={spark.format} onChange={(event) => update('format', event.target.value)}><option value="">Choose a format</option><option>3 min micro-short</option><option>7 min short</option><option>11 min episode</option><option>22 min special</option></select></label>
            <label>Tone<select value={spark.tone} onChange={(event) => update('tone', event.target.value)}><option>Wonder-filled comedy</option><option>Tender wonder</option><option>Rhythmic adventure</option><option>Cozy mystery</option></select></label>
            <label>Creative goal<input value={spark.creativeGoal} onChange={(event) => update('creativeGoal', event.target.value)} placeholder="What should a child carry away?" /></label>
          </div>
        </div>}

        {step === 2 && <div className="launch-step context-step">
          <div className="section-number">03 · Add the studio’s wisdom</div>
          <h2>Choose what this story remembers.</h2>
          <div className="dna-ribbon"><span>Studio DNA applied</span>{studio.dna.storyPrinciples.slice(0, 2).map((principle) => <strong key={principle}>{principle}</strong>)}</div>
          <div className="memory-picker">{studio.memory.slice(0, 4).map((entry) => <label className={spark.memoryIds.includes(entry.id) ? 'memory-option is-selected' : 'memory-option'} key={entry.id}><input type="checkbox" checked={spark.memoryIds.includes(entry.id)} onChange={() => toggleMemory(entry.id)} aria-label={entry.title} /><span className="memory-category">{entry.category}</span><strong>{entry.title}</strong><small>{entry.content}</small></label>)}</div>
        </div>}

        {step === 3 && <div className="launch-step plan-step">
          <div className="section-number">04 · Your first clear path</div>
          <h2>Your production trail</h2>
          <div className="plan-layout">
            <div className="milestone-list">{plan.milestones.map((milestone, index) => <article key={milestone.id}><span>{index + 1}</span><div><small>{milestone.stage}</small><h3>{milestone.title}</h3><p>{milestone.description}</p></div></article>)}</div>
            <aside className="crew-card"><p className="eyebrow">Story Spark crew</p><h3>Three minds, one checkpoint</h3>{plan.crewIds.map((id) => { const member = studio.crew.find((item) => item.id === id)!; return <div className="crew-line" key={id}><span style={{ background: member.color }}>{member.name[0]}</span><div><strong>{member.name}</strong><small>{member.role}</small></div></div> })}<div className="preview-label">Preview · no model called</div></aside>
          </div>
        </div>}

        <footer className="launch-actions">
          <button className="button button--ghost" disabled={step === 0} onClick={() => setStep((current) => current - 1)}><ArrowLeft size={16} /> Back</button>
          {step === 0 && <button className="button button--primary" onClick={next}>Shape this spark <ArrowRight size={16} /></button>}
          {step === 1 && <button className="button button--primary" onClick={next}>Choose context <ArrowRight size={16} /></button>}
          {step === 2 && <button className="button button--primary" onClick={next}>Build my plan <ArrowRight size={16} /></button>}
          {step === 3 && <button className="button button--primary" onClick={launch}>Launch project <Sparkles size={16} /></button>}
        </footer>
      </section>
    </main>
  )
}
