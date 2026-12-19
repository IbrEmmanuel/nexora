import { useEffect, useMemo, useState } from 'react'
import { Link, useSearchParams } from 'react-router-dom'
import { api, naira } from '../api.js'

const empty = { name: '', email: '', city: 'Lagos', hours: '8', note: '', plan: 'full' }

export default function Apply() {
  const [params] = useSearchParams()
  const preset = params.get('track') || 'growth-marketing'
  const mode = params.get('mode') === 'studio' ? 'studio' : 'cohort'

  const [programs, setPrograms] = useState([])
  const [studioCourses, setStudioCourses] = useState([])
  const [step, setStep] = useState(0)
  const [track, setTrack] = useState(preset)
  const [kind, setKind] = useState(mode)
  const [form, setForm] = useState(empty)
  const [error, setError] = useState('')
  const [loading, setLoading] = useState(false)
  const [done, setDone] = useState(null)

  useEffect(() => {
    Promise.all([api.programs(), api.studio()])
      .then(([p, s]) => { setPrograms(p); setStudioCourses(s) })
      .catch(() => {})
  }, [])

  const options = kind === 'studio' ? studioCourses : programs
  const chosen = useMemo(() => options.find(o => o.slug === track) || options[0], [options, track])

  function setField(key, value) { setForm(f => ({ ...f, [key]: value })) }

  function next() {
    if (step === 0) {
      if (form.name.trim().length < 2 || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email)) {
        setError('Add your name and a working email.'); return
      }
    }
    setError('')
    setStep(s => s + 1)
  }

  async function submit(e) {
    e.preventDefault()
    if (!chosen) return
    setLoading(true); setError('')
    try {
      await api.apply({ ...form, track: chosen.slug, title: chosen.title, kind })
      setDone({ ...form, title: chosen.title })
    } catch (err) {
      setError(err.message || 'Something went wrong. Please try again.')
    } finally { setLoading(false) }
  }

  if (done) {
    return (
      <main className="wrap" style={{ padding: '48px 0 80px', maxWidth: 760 }}>
        <p className="eyebrow">Application received</p>
        <h1 style={{ fontSize: 'clamp(40px, 6vw, 68px)', margin: '10px 0' }}>
          You are in the queue, {done.name.split(' ')[0]}.
        </h1>
        <p className="lede">Your application for {done.title} is confirmed. Admissions replies within three working days.</p>
        <div style={{ display: 'flex', gap: 10, flexWrap: 'wrap' }}>
          <Link className="btn signal" to="/community">Join the community while you wait</Link>
          <Link className="btn ghost" to="/programs">Keep browsing</Link>
        </div>
      </main>
    )
  }

  return (
    <main className="wrap" style={{ paddingBottom: 80, maxWidth: 820 }}>
      <header className="page-hero">
        <p className="eyebrow">Admissions</p>
        <h1 style={{ fontSize: 'clamp(40px, 6vw, 68px)', margin: '10px 0' }}>Apply in three short steps.</h1>
      </header>
      <div className="steps" aria-label="Progress">
        {['You', 'Track', 'Confirm'].map((label, i) => (
          <i key={label} className={i === step ? 'on' : ''}>{i + 1} {label}</i>
        ))}
      </div>
      <form className="card" onSubmit={submit}>
        {step === 0 && (
          <>
            <label className="field"><span>Full name</span><input value={form.name} onChange={e => setField('name', e.target.value)} required /></label>
            <label className="field"><span>Email</span><input type="email" value={form.email} onChange={e => setField('email', e.target.value)} required /></label>
            <label className="field">
              <span>City</span>
              <select value={form.city} onChange={e => setField('city', e.target.value)}>
                {['Lagos', 'Abuja', 'Nairobi', 'Accra', 'Johannesburg', 'Remote / other'].map(c => <option key={c}>{c}</option>)}
              </select>
            </label>
          </>
        )}
        {step === 1 && (
          <>
            <div className="filters">
              <button type="button" className={`chip ${kind === 'cohort' ? 'on' : ''}`} onClick={() => { setKind('cohort'); setTrack(programs[0]?.slug || '') }}>Live cohort</button>
              <button type="button" className={`chip ${kind === 'studio' ? 'on' : ''}`} onClick={() => { setKind('studio'); setTrack(studioCourses[0]?.slug || '') }}>Studio</button>
            </div>
            <label className="field">
              <span>Track</span>
              <select value={chosen?.slug || ''} onChange={e => setTrack(e.target.value)}>
                {options.map(o => <option key={o.slug} value={o.slug}>{o.title}</option>)}
              </select>
            </label>
            {chosen && kind === 'cohort' && (
              <p className="small muted" style={{ marginBottom: 8 }}>{naira(chosen.price)} · {chosen.weeks} weeks · {chosen.seats} seats</p>
            )}
            {chosen && kind === 'studio' && (
              <p className="small muted" style={{ marginBottom: 8 }}>{naira(chosen.price)} · {chosen.hours} hours · self-paced</p>
            )}
            <label className="field">
              <span>Hours you can protect</span>
              <select value={form.hours} onChange={e => setField('hours', e.target.value)}>
                <option value="4">About 4</option>
                <option value="8">7 to 8</option>
                <option value="12">10 or more</option>
              </select>
            </label>
            <label className="field">
              <span>Payment</span>
              <select value={form.plan} onChange={e => setField('plan', e.target.value)}>
                <option value="full">Pay in full</option>
                <option value="installments">Three installments</option>
                <option value="scholarship">Scholarship case</option>
              </select>
            </label>
            <label className="field">
              <span>Why this track, in a few lines</span>
              <textarea value={form.note} onChange={e => setField('note', e.target.value)} placeholder="The job you want, and what you have already tried." />
            </label>
          </>
        )}
        {step === 2 && chosen && (
          <div>
            <h3>Check this</h3>
            <p><strong>{form.name}</strong> · {form.email} · {form.city}</p>
            <p>{kind === 'studio' ? 'Studio' : 'Cohort'} · {chosen.title}</p>
            <p className="small muted">{form.hours} hours a week · {form.plan} · {form.note || 'No note added.'}</p>
          </div>
        )}
        {error && <p className="err">{error}</p>}
        <div style={{ display: 'flex', gap: 10, marginTop: 8 }}>
          {step > 0 && <button type="button" className="btn ghost" onClick={() => setStep(s => s - 1)}>Back</button>}
          {step < 2 && <button type="button" className="btn signal" onClick={next}>Continue</button>}
          {step === 2 && <button className="btn signal" type="submit" disabled={loading}>{loading ? 'Submitting…' : 'Submit application'}</button>}
        </div>
      </form>
    </main>
  )
}
