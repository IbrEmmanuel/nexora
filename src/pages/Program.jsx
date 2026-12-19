import { useEffect, useState } from 'react'
import { Link, useParams } from 'react-router-dom'
import { api, naira } from '../api.js'
import NotFound from './NotFound.jsx'

// ── Star rating display ───────────────────────────────────────────────────────
function Stars({ rating, size = 16 }) {
  return (
    <span style={{ display: 'inline-flex', gap: 2 }}>
      {[1, 2, 3, 4, 5].map(n => (
        <span key={n} style={{ fontSize: size, color: n <= rating ? '#c6a15a' : 'var(--line-strong)' }}>★</span>
      ))}
    </span>
  )
}

// ── Star picker ───────────────────────────────────────────────────────────────
function StarPicker({ value, onChange }) {
  const [hover, setHover] = useState(0)
  return (
    <span style={{ display: 'inline-flex', gap: 4 }}>
      {[1, 2, 3, 4, 5].map(n => (
        <span
          key={n}
          style={{ fontSize: 28, cursor: 'pointer', color: n <= (hover || value) ? '#c6a15a' : 'var(--line-strong)', transition: 'color 0.1s' }}
          onMouseEnter={() => setHover(n)}
          onMouseLeave={() => setHover(0)}
          onClick={() => onChange(n)}
        >★</span>
      ))}
    </span>
  )
}

// ── Seat bar ──────────────────────────────────────────────────────────────────
function SeatStatus({ slug }) {
  const [seats, setSeats] = useState(null)
  useEffect(() => { api.programSeats(slug).then(setSeats).catch(() => {}) }, [slug])
  if (!seats) return null
  const isFull = seats.remaining === 0
  return (
    <div style={{ marginBottom: 18 }}>
      <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: 13, marginBottom: 6 }}>
        <span style={{ fontWeight: 600, color: isFull ? 'var(--signal)' : 'var(--mint)' }}>
          {isFull ? 'Cohort full' : `${seats.remaining} of ${seats.total} seats remaining`}
        </span>
        <span className="small muted">{seats.pct}% enrolled</span>
      </div>
      <div style={{ height: 6, background: 'var(--paper-2)', borderRadius: 99, overflow: 'hidden' }}>
        <div style={{ height: '100%', width: `${seats.pct}%`, background: seats.pct > 80 ? 'var(--signal)' : 'var(--mint)', borderRadius: 99, transition: 'width 0.4s' }} />
      </div>
    </div>
  )
}

// ── Reviews section ───────────────────────────────────────────────────────────
function Reviews({ slug }) {
  const [data, setData] = useState({ reviews: [], avg: null, count: 0 })
  const [form, setForm] = useState({ name: '', email: '', rating: 0, body: '' })
  const [submitting, setSubmitting] = useState(false)
  const [error, setError] = useState('')
  const [success, setSuccess] = useState(false)
  const [showForm, setShowForm] = useState(false)

  function reload() { api.programReviews(slug).then(setData).catch(() => {}) }
  useEffect(() => { reload() }, [slug])

  async function submit(e) {
    e.preventDefault()
    if (!form.rating) { setError('Pick a star rating.'); return }
    setSubmitting(true); setError('')
    try {
      await api.programReview(slug, form)
      setSuccess(true)
      setShowForm(false)
      setForm({ name: '', email: '', rating: 0, body: '' })
      reload()
    } catch (err) {
      setError(err.message || 'Could not submit review.')
    } finally { setSubmitting(false) }
  }

  return (
    <section style={{ marginTop: 40 }}>
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 18, flexWrap: 'wrap', gap: 10 }}>
        <div>
          <h2 style={{ fontSize: 32, margin: 0 }}>Reviews</h2>
          {data.avg && (
            <div style={{ display: 'flex', alignItems: 'center', gap: 8, marginTop: 6 }}>
              <Stars rating={Math.round(data.avg)} size={18} />
              <span style={{ fontWeight: 700, fontSize: 18 }}>{data.avg}</span>
              <span className="small muted">({data.count} {data.count === 1 ? 'review' : 'reviews'})</span>
            </div>
          )}
          {!data.avg && <p className="small muted" style={{ marginTop: 4 }}>No reviews yet. Be first.</p>}
        </div>
        {!success && (
          <button className="btn ghost" onClick={() => setShowForm(v => !v)} style={{ fontSize: 14 }}>
            {showForm ? 'Cancel' : '+ Write a review'}
          </button>
        )}
      </div>

      {showForm && !success && (
        <form className="card" style={{ marginBottom: 24 }} onSubmit={submit}>
          <h3 style={{ marginBottom: 14 }}>Your review</h3>
          <div style={{ marginBottom: 14 }}>
            <p className="small" style={{ marginBottom: 6, fontWeight: 600 }}>Rating</p>
            <StarPicker value={form.rating} onChange={v => setForm(f => ({ ...f, rating: v }))} />
          </div>
          <label className="field"><span>Your name</span><input value={form.name} onChange={e => setForm(f => ({ ...f, name: e.target.value }))} required /></label>
          <label className="field"><span>Email</span><input type="email" value={form.email} onChange={e => setForm(f => ({ ...f, email: e.target.value }))} required /></label>
          <label className="field">
            <span>Review</span>
            <textarea value={form.body} onChange={e => setForm(f => ({ ...f, body: e.target.value }))} placeholder="What did you work on? What changed after?" required />
          </label>
          {error && <p className="err">{error}</p>}
          <button className="btn signal" type="submit" disabled={submitting}>{submitting ? 'Submitting…' : 'Submit review'}</button>
        </form>
      )}
      {success && <p className="ok" style={{ marginBottom: 16 }}>Review submitted. Thank you.</p>}

      <div style={{ display: 'grid', gap: 12 }}>
        {data.reviews.slice().reverse().map(r => (
          <article key={r.id} className="card" style={{ padding: '18px 20px' }}>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', gap: 8, flexWrap: 'wrap', marginBottom: 8 }}>
              <div>
                <Stars rating={r.rating} />
                <strong style={{ display: 'block', marginTop: 4 }}>{r.name}</strong>
              </div>
              <span className="small muted">{new Date(r.createdAt).toLocaleDateString('en-GB', { day: 'numeric', month: 'short', year: 'numeric' })}</span>
            </div>
            <p style={{ color: 'var(--ink-soft)' }}>{r.body}</p>
          </article>
        ))}
      </div>
    </section>
  )
}

// ── Q&A section ───────────────────────────────────────────────────────────────
function QA({ slug }) {
  const [questions, setQuestions] = useState([])
  const [form, setForm] = useState({ name: '', email: '', question: '' })
  const [submitting, setSubmitting] = useState(false)
  const [error, setError] = useState('')
  const [success, setSuccess] = useState(false)

  function reload() { api.programQA(slug).then(setQuestions).catch(() => {}) }
  useEffect(() => { reload() }, [slug])

  async function submit(e) {
    e.preventDefault()
    setSubmitting(true); setError('')
    try {
      await api.programAskQ(slug, form)
      setSuccess(true)
      setForm({ name: '', email: '', question: '' })
      reload()
    } catch (err) {
      setError(err.message || 'Could not submit question.')
    } finally { setSubmitting(false) }
  }

  return (
    <section style={{ marginTop: 40 }}>
      <h2 style={{ fontSize: 32, marginBottom: 18 }}>Questions &amp; answers</h2>
      {questions.length === 0 && <p className="small muted" style={{ marginBottom: 16 }}>No questions yet.</p>}
      <div style={{ display: 'grid', gap: 10, marginBottom: 24 }}>
        {questions.slice().reverse().map(q => (
          <article key={q.id} className="card" style={{ padding: '16px 20px' }}>
            <p style={{ fontWeight: 600, marginBottom: q.answer ? 8 : 0 }}>Q: {q.question}</p>
            <p className="small muted" style={{ marginBottom: q.answer ? 10 : 0 }}>{q.name} · {new Date(q.createdAt).toLocaleDateString('en-GB', { day: 'numeric', month: 'short' })}</p>
            {q.answer && (
              <div style={{ background: 'var(--mint-2)', borderRadius: 12, padding: '10px 14px', marginTop: 8 }}>
                <p className="small" style={{ fontWeight: 700, color: 'var(--mint)', marginBottom: 4 }}>Nexora team</p>
                <p>{q.answer}</p>
              </div>
            )}
            {!q.answer && <p className="small muted" style={{ marginTop: 6, fontStyle: 'italic' }}>Awaiting answer from the team.</p>}
          </article>
        ))}
      </div>
      {!success ? (
        <form className="card" onSubmit={submit}>
          <h3 style={{ marginBottom: 14 }}>Ask a question</h3>
          <label className="field"><span>Name</span><input value={form.name} onChange={e => setForm(f => ({ ...f, name: e.target.value }))} required /></label>
          <label className="field"><span>Email</span><input type="email" value={form.email} onChange={e => setForm(f => ({ ...f, email: e.target.value }))} required /></label>
          <label className="field">
            <span>Your question</span>
            <textarea value={form.question} onChange={e => setForm(f => ({ ...f, question: e.target.value }))} placeholder="Anything about format, pace, prerequisites…" required />
          </label>
          {error && <p className="err">{error}</p>}
          <button className="btn" type="submit" disabled={submitting}>{submitting ? 'Sending…' : 'Ask question'}</button>
        </form>
      ) : (
        <p className="ok">Question submitted. The team replies within two working days.</p>
      )}
    </section>
  )
}

// ── Waitlist section ──────────────────────────────────────────────────────────
function Waitlist({ slug }) {
  const [count, setCount] = useState(0)
  const [form, setForm] = useState({ name: '', email: '' })
  const [submitting, setSubmitting] = useState(false)
  const [error, setError] = useState('')
  const [done, setDone] = useState(false)

  useEffect(() => {
    api.programWaitlistCount(slug).then(d => setCount(d.count)).catch(() => {})
  }, [slug])

  async function submit(e) {
    e.preventDefault()
    setSubmitting(true); setError('')
    try {
      await api.programWaitlist(slug, form)
      setDone(true)
      setCount(c => c + 1)
    } catch (err) {
      if (err.message === 'Already on the waitlist') setDone(true)
      else setError(err.message || 'Could not join waitlist.')
    } finally { setSubmitting(false) }
  }

  return (
    <div className="card" style={{ background: 'var(--night)', color: 'var(--white)', marginTop: 12 }}>
      <p className="eyebrow" style={{ color: '#ffb089' }}>Cohort is full</p>
      <h3 style={{ margin: '8px 0 6px' }}>Join the waitlist</h3>
      <p className="small" style={{ opacity: 0.75, marginBottom: 14 }}>
        {count > 0 ? `${count} ${count === 1 ? 'person' : 'people'} waiting. ` : ''}We notify the list first when a seat opens.
      </p>
      {!done ? (
        <form onSubmit={submit}>
          <label className="field"><span style={{ fontSize: 12 }}>Name</span><input value={form.name} onChange={e => setForm(f => ({ ...f, name: e.target.value }))} required style={{ background: 'rgba(255,255,255,0.08)', borderColor: 'rgba(255,255,255,0.18)', color: 'white' }} /></label>
          <label className="field"><span style={{ fontSize: 12 }}>Email</span><input type="email" value={form.email} onChange={e => setForm(f => ({ ...f, email: e.target.value }))} required style={{ background: 'rgba(255,255,255,0.08)', borderColor: 'rgba(255,255,255,0.18)', color: 'white' }} /></label>
          {error && <p className="err">{error}</p>}
          <button className="btn light full" type="submit" disabled={submitting}>{submitting ? 'Joining…' : 'Join waitlist'}</button>
        </form>
      ) : (
        <p style={{ color: '#3ee0a2', fontWeight: 600 }}>✓ You are on the waitlist. We will reach out when a seat opens.</p>
      )}
    </div>
  )
}

// ── Related programs ──────────────────────────────────────────────────────────
function Related({ slug }) {
  const [related, setRelated] = useState([])
  useEffect(() => { api.programRelated(slug).then(setRelated).catch(() => {}) }, [slug])
  if (!related.length) return null
  return (
    <section style={{ marginTop: 48 }}>
      <h2 style={{ fontSize: 32, marginBottom: 18 }}>More in {related[0]?.track}</h2>
      <div className="grid-3">
        {related.map(p => (
          <Link key={p.slug} to={`/programs/${p.slug}`} className="card program">
            <span className="tag">{p.track}</span>
            <h3>{p.title}</h3>
            <p>{p.blurb}</p>
            <div className="meta-row">
              <span>{naira(p.price)}</span>
              <span>{p.weeks} weeks</span>
            </div>
          </Link>
        ))}
      </div>
    </section>
  )
}

// ── Main page ─────────────────────────────────────────────────────────────────
export default function Program() {
  const { slug } = useParams()
  const [program, setProgram] = useState(undefined)
  const [mentors, setMentors] = useState([])
  const [seats, setSeats] = useState(null)

  useEffect(() => {
    setProgram(undefined)
    api.program(slug).then(setProgram).catch(() => setProgram(null))
    api.mentors().then(m => setMentors(m.slice(0, 3))).catch(() => {})
    api.programSeats(slug).then(setSeats).catch(() => {})
  }, [slug])

  if (program === undefined) return <main className="wrap" style={{ padding: '80px 0' }}><p className="muted">Loading…</p></main>
  if (program === null) return <NotFound />

  const isFull = seats?.remaining === 0

  return (
    <main className="wrap" style={{ paddingBottom: 80 }}>
      <header className="page-hero">
        <p className="crumbs"><Link to="/programs">Programs</Link> / {program.track}</p>
        <p className="eyebrow">{program.next}</p>
        <h1 style={{ fontSize: 'clamp(42px, 6vw, 76px)', margin: '10px 0' }}>{program.title}</h1>
        <p className="lede">{program.blurb}</p>
      </header>

      <div className="path-layout" style={{ marginTop: 28 }}>
        {/* Left column */}
        <div>
          {/* Stats row */}
          <div className="grid-3" style={{ marginBottom: 18 }}>
            {[
              [program.weeks + ' wks', 'Length'],
              [program.hours, 'Pace'],
              [program.seats + ' seats', 'This cohort'],
            ].map(([a, b]) => (
              <article key={b} className="card stat">
                <b style={{ fontSize: 28 }}>{a}</b>
                <p className="small muted">{b}</p>
              </article>
            ))}
          </div>

          {/* Syllabus */}
          <h2 style={{ fontSize: 36, margin: '8px 0 14px' }}>Syllabus</h2>
          <div className="syllabus">
            {program.syllabus.map((item, i) => (
              <details key={item.phase} open={i === 0}>
                <summary>{item.phase} — {item.title}</summary>
                <p className="muted">{item.detail}</p>
              </details>
            ))}
          </div>

          {/* Outcomes */}
          <h2 style={{ fontSize: 36, margin: '22px 0 14px' }}>You leave with</h2>
          <ul>{program.outcomes.map(item => <li key={item}>{item}</li>)}</ul>
          <p className="small muted" style={{ marginTop: 10 }}>Tools in the room: {program.tools.join(' · ')}</p>

          {/* Mentors */}
          {mentors.length > 0 && (
            <>
              <h2 style={{ fontSize: 36, margin: '22px 0 14px' }}>Mentors in rotation</h2>
              <div className="stack">
                {mentors.map(m => (
                  <div key={m.name} className="card mentor">
                    <div className="avatar" aria-hidden="true">{m.initials}</div>
                    <div>
                      <strong>{m.name}</strong>
                      <div className="small muted">{m.role} · {m.focus}</div>
                    </div>
                  </div>
                ))}
              </div>
            </>
          )}

          {/* Reviews */}
          <Reviews slug={slug} />

          {/* Q&A */}
          <QA slug={slug} />
        </div>

        {/* Right column — price box */}
        <aside>
          <div className="card price-box">
            <p className="eyebrow">Cohort tuition</p>
            <h3 style={{ fontSize: 42, margin: '8px 0' }}>{naira(program.price)}</h3>
            <p className="muted">Or three installments. Scholarship lane up to 40% if your written case is specific.</p>

            <SeatStatus slug={slug} />

            <ul className="small" style={{ marginBottom: 16 }}>
              <li>Live class, lab, and async critique</li>
              <li>Recordings for the cohort term</li>
              <li>Capstone readout with mentors</li>
              <li>Career story session in the final week</li>
            </ul>

            {isFull ? (
              <p className="err" style={{ fontWeight: 600, marginBottom: 8 }}>This cohort is full</p>
            ) : (
              <Link className="btn signal full" to={`/apply?track=${program.slug}`}>Apply for this track</Link>
            )}
            <Link className="btn ghost full" to="/assess" style={{ marginTop: 8 }}>Not sure? Take the assessment</Link>
          </div>

          {/* Waitlist when full */}
          {isFull && <Waitlist slug={slug} />}
        </aside>
      </div>

      {/* Related */}
      <Related slug={slug} />
    </main>
  )
}
