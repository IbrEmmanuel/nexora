import { useEffect, useMemo, useState } from 'react'
import { Link } from 'react-router-dom'
import { api, naira } from '../api.js'

// ── Star display ──────────────────────────────────────────────────────────────
function Stars({ rating, size = 14 }) {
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
        <span key={n}
          style={{ fontSize: 28, cursor: 'pointer', color: n <= (hover || value) ? '#c6a15a' : 'var(--line-strong)', transition: 'color 0.1s' }}
          onMouseEnter={() => setHover(n)} onMouseLeave={() => setHover(0)} onClick={() => onChange(n)}>★</span>
      ))}
    </span>
  )
}

// ── Course detail modal / expanded view ──────────────────────────────────────
function CourseDetail({ course, onClose }) {
  const [reviews, setReviews] = useState({ reviews: [], avg: null, count: 0 })
  const [related, setRelated] = useState([])
  const [progress, setProgress] = useState([])
  const [enrollEmail, setEnrollEmail] = useState('')
  const [progressEmail, setProgressEmail] = useState('')
  const [progressLoaded, setProgressLoaded] = useState(false)
  const [reviewForm, setReviewForm] = useState({ name: '', email: '', rating: 0, body: '' })
  const [reviewError, setReviewError] = useState('')
  const [reviewSuccess, setReviewSuccess] = useState(false)
  const [submittingReview, setSubmittingReview] = useState(false)
  const [showReviewForm, setShowReviewForm] = useState(false)

  // mock modules derived from course
  const modules = [
    `Introduction to ${course.title}`,
    'Core concepts and framework',
    'Hands-on lab 1',
    'Hands-on lab 2',
    'Capstone brief',
  ]

  useEffect(() => {
    api.studioReviews(course.slug).then(setReviews).catch(() => {})
    api.studioRelated(course.slug).then(setRelated).catch(() => {})
  }, [course.slug])

  function reloadReviews() { api.studioReviews(course.slug).then(setReviews).catch(() => {}) }

  async function loadProgress(e) {
    e.preventDefault()
    if (!progressEmail) return
    try {
      const d = await api.studioProgress(course.slug, progressEmail)
      setProgress(d.completed || [])
      setProgressLoaded(true)
    } catch {
      setProgress([])
      setProgressLoaded(true)
    }
  }

  async function toggleModule(mod) {
    if (!progressEmail) return
    if (progress.includes(mod)) return // only allow marking done for now
    try {
      const d = await api.studioMarkDone(course.slug, { email: progressEmail, module: mod })
      setProgress(d.completed || [])
    } catch {}
  }

  async function submitReview(e) {
    e.preventDefault()
    if (!reviewForm.rating) { setReviewError('Pick a star rating.'); return }
    setSubmittingReview(true); setReviewError('')
    try {
      await api.studioReview(course.slug, reviewForm)
      setReviewSuccess(true)
      setShowReviewForm(false)
      setReviewForm({ name: '', email: '', rating: 0, body: '' })
      reloadReviews()
    } catch (err) {
      setReviewError(err.message || 'Could not submit review.')
    } finally { setSubmittingReview(false) }
  }

  const pct = modules.length ? Math.round((progress.length / modules.length) * 100) : 0

  return (
    <div style={{ position: 'fixed', inset: 0, zIndex: 100, display: 'flex', alignItems: 'flex-start', justifyContent: 'center', background: 'rgba(16,20,15,0.6)', overflowY: 'auto', padding: '40px 20px' }}>
      <div style={{ background: 'var(--paper)', borderRadius: 'var(--radius)', maxWidth: 820, width: '100%', boxShadow: 'var(--shadow)', position: 'relative' }}>
        {/* Header */}
        <div style={{ padding: '28px 32px 20px', borderBottom: '1px solid var(--line)' }}>
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', gap: 12 }}>
            <div>
              <span style={{ color: 'var(--signal)', fontSize: 12, fontWeight: 700, letterSpacing: '0.08em', textTransform: 'uppercase' }}>{course.track} · {course.level}</span>
              <h2 style={{ margin: '8px 0 6px' }}>{course.title}</h2>
              <p className="muted">{course.blurb}</p>
              <div style={{ display: 'flex', gap: 16, marginTop: 10, flexWrap: 'wrap' }}>
                <span className="small muted">⏱ {course.hours} hours</span>
                <span className="small muted">Self-paced</span>
                <span style={{ fontWeight: 700 }}>{naira(course.price)}</span>
                {reviews.avg && (
                  <span style={{ display: 'flex', alignItems: 'center', gap: 4 }}>
                    <Stars rating={Math.round(reviews.avg)} />
                    <span className="small muted">{reviews.avg} ({reviews.count})</span>
                  </span>
                )}
              </div>
            </div>
            <button onClick={onClose} style={{ background: 'none', border: 'none', fontSize: 24, cursor: 'pointer', padding: '4px 8px', color: 'var(--ink-soft)', flexShrink: 0 }}>✕</button>
          </div>
          <div style={{ display: 'flex', gap: 10, marginTop: 16, flexWrap: 'wrap' }}>
            <Link className="btn signal" to={`/apply?track=${course.slug}&mode=studio`}>Enroll now · {naira(course.price)}</Link>
            <button className="btn ghost" onClick={onClose}>Keep browsing</button>
          </div>
        </div>

        <div style={{ padding: '24px 32px', display: 'grid', gap: 32 }}>
          {/* Modules */}
          <div>
            <h3 style={{ marginBottom: 14 }}>Course modules</h3>
            <div style={{ display: 'grid', gap: 8 }}>
              {modules.map((mod, i) => (
                <div key={mod} style={{ display: 'flex', alignItems: 'center', gap: 12, padding: '12px 16px', background: 'var(--white)', border: '1px solid var(--line)', borderRadius: 14 }}>
                  <div style={{
                    width: 28, height: 28, borderRadius: '50%', flexShrink: 0,
                    background: progress.includes(mod) ? 'var(--mint)' : 'var(--paper-2)',
                    color: progress.includes(mod) ? '#fff' : 'var(--ink-soft)',
                    display: 'grid', placeItems: 'center', fontSize: 13, fontWeight: 700,
                  }}>
                    {progress.includes(mod) ? '✓' : i + 1}
                  </div>
                  <span style={{ flex: 1, fontSize: 15, textDecoration: progress.includes(mod) ? 'line-through' : 'none', opacity: progress.includes(mod) ? 0.6 : 1 }}>{mod}</span>
                  {progressLoaded && !progress.includes(mod) && (
                    <button className="btn ghost" style={{ padding: '4px 12px', fontSize: 12 }} onClick={() => toggleModule(mod)}>Mark done</button>
                  )}
                </div>
              ))}
            </div>
            {progressLoaded && (
              <div style={{ marginTop: 12 }}>
                <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: 13, marginBottom: 6 }}>
                  <span className="muted">Progress</span>
                  <span style={{ fontWeight: 600 }}>{pct}% complete</span>
                </div>
                <div style={{ height: 6, background: 'var(--paper-2)', borderRadius: 99, overflow: 'hidden' }}>
                  <div style={{ height: '100%', width: `${pct}%`, background: 'var(--mint)', borderRadius: 99, transition: 'width 0.4s' }} />
                </div>
              </div>
            )}
            {!progressLoaded && (
              <form onSubmit={loadProgress} style={{ marginTop: 14, display: 'flex', gap: 10, alignItems: 'center', flexWrap: 'wrap' }}>
                <input
                  type="email" required placeholder="Enter your enrollment email to track progress"
                  value={progressEmail} onChange={e => setProgressEmail(e.target.value)}
                  style={{ flex: 1, minWidth: 220 }}
                />
                <button className="btn" type="submit" style={{ flexShrink: 0 }}>Load progress</button>
              </form>
            )}
          </div>

          {/* Reviews */}
          <div>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 14, flexWrap: 'wrap', gap: 10 }}>
              <div>
                <h3 style={{ margin: 0 }}>Reviews</h3>
                {reviews.avg
                  ? <div style={{ display: 'flex', alignItems: 'center', gap: 8, marginTop: 4 }}><Stars rating={Math.round(reviews.avg)} size={16} /><span style={{ fontWeight: 700 }}>{reviews.avg}</span><span className="small muted">({reviews.count})</span></div>
                  : <p className="small muted" style={{ marginTop: 4 }}>No reviews yet.</p>
                }
              </div>
              {!reviewSuccess && <button className="btn ghost" style={{ fontSize: 13 }} onClick={() => setShowReviewForm(v => !v)}>{showReviewForm ? 'Cancel' : '+ Write review'}</button>}
            </div>

            {showReviewForm && !reviewSuccess && (
              <form className="card" style={{ marginBottom: 16 }} onSubmit={submitReview}>
                <div style={{ marginBottom: 12 }}>
                  <p className="small" style={{ marginBottom: 6, fontWeight: 600 }}>Rating</p>
                  <StarPicker value={reviewForm.rating} onChange={v => setReviewForm(f => ({ ...f, rating: v }))} />
                </div>
                <label className="field"><span>Name</span><input value={reviewForm.name} onChange={e => setReviewForm(f => ({ ...f, name: e.target.value }))} required /></label>
                <label className="field"><span>Email</span><input type="email" value={reviewForm.email} onChange={e => setReviewForm(f => ({ ...f, email: e.target.value }))} required /></label>
                <label className="field"><span>Review</span><textarea value={reviewForm.body} onChange={e => setReviewForm(f => ({ ...f, body: e.target.value }))} required /></label>
                {reviewError && <p className="err">{reviewError}</p>}
                <button className="btn signal" type="submit" disabled={submittingReview}>{submittingReview ? 'Submitting…' : 'Submit'}</button>
              </form>
            )}
            {reviewSuccess && <p className="ok" style={{ marginBottom: 12 }}>Review submitted.</p>}

            <div style={{ display: 'grid', gap: 10 }}>
              {reviews.reviews.slice().reverse().map(r => (
                <div key={r.id} className="card" style={{ padding: '14px 18px' }}>
                  <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: 6 }}>
                    <div><Stars rating={r.rating} /><strong style={{ display: 'block', marginTop: 2, fontSize: 14 }}>{r.name}</strong></div>
                    <span className="small muted">{new Date(r.createdAt).toLocaleDateString('en-GB', { day: 'numeric', month: 'short', year: 'numeric' })}</span>
                  </div>
                  <p style={{ color: 'var(--ink-soft)', fontSize: 14 }}>{r.body}</p>
                </div>
              ))}
            </div>
          </div>

          {/* Related */}
          {related.length > 0 && (
            <div>
              <h3 style={{ marginBottom: 14 }}>More in {course.track}</h3>
              <div style={{ display: 'grid', gap: 10 }}>
                {related.map(c => (
                  <div key={c.slug} className="card" style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', gap: 12, flexWrap: 'wrap' }}>
                    <div>
                      <strong>{c.title}</strong>
                      <p className="small muted" style={{ marginTop: 2 }}>{c.hours}h · {naira(c.price)}</p>
                    </div>
                    <Link className="btn" to={`/apply?track=${c.slug}&mode=studio`} style={{ fontSize: 13, padding: '8px 16px' }} onClick={onClose}>Enroll</Link>
                  </div>
                ))}
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  )
}

// ── Course card with rating ───────────────────────────────────────────────────
function CourseCard({ course, onOpen }) {
  const [avg, setAvg] = useState(null)
  const [count, setCount] = useState(0)
  useEffect(() => {
    api.studioReviews(course.slug).then(d => { setAvg(d.avg); setCount(d.count) }).catch(() => {})
  }, [course.slug])

  return (
    <article className="card" style={{ display: 'flex', flexDirection: 'column' }}>
      <span style={{ color: 'var(--signal)', letterSpacing: '0.08em', textTransform: 'uppercase', fontSize: 12, fontWeight: 700 }}>{course.track} · {course.level}</span>
      <h3 style={{ margin: '10px 0 6px' }}>{course.title}</h3>
      <p className="muted" style={{ flex: 1 }}>{course.blurb}</p>
      {avg && (
        <div style={{ display: 'flex', alignItems: 'center', gap: 6, marginTop: 8 }}>
          <Stars rating={Math.round(avg)} />
          <span className="small muted">{avg} ({count})</span>
        </div>
      )}
      <div className="meta-row" style={{ marginTop: 10 }}>
        <span className="small muted">{course.hours} hours</span>
        <strong>{naira(course.price)}</strong>
      </div>
      <div style={{ display: 'flex', gap: 8, marginTop: 14 }}>
        <button className="btn ghost" style={{ flex: 1, fontSize: 14 }} onClick={() => onOpen(course)}>Details</button>
        <Link className="btn signal" to={`/apply?track=${course.slug}&mode=studio`} style={{ flex: 1, fontSize: 14, textAlign: 'center' }}>Enroll</Link>
      </div>
    </article>
  )
}

// ── Main Studio page ──────────────────────────────────────────────────────────
export default function Learn() {
  const [courses, setCourses] = useState([])
  const [tracks, setTracks] = useState(['All'])
  const [track, setTrack] = useState('All')
  const [q, setQ] = useState('')
  const [sort, setSort] = useState('default')
  const [loading, setLoading] = useState(true)
  const [openCourse, setOpenCourse] = useState(null)

  useEffect(() => {
    Promise.all([api.studio(), api.tracks()])
      .then(([c, t]) => { setCourses(c); setTracks(t) })
      .catch(() => {})
      .finally(() => setLoading(false))
  }, [])

  const list = useMemo(() => {
    const query = q.trim().toLowerCase()
    let result = courses.filter(c =>
      (track === 'All' || c.track === track) &&
      (!query || `${c.title} ${c.blurb} ${c.track} ${c.level}`.toLowerCase().includes(query))
    )
    if (sort === 'price-asc') result = [...result].sort((a, b) => a.price - b.price)
    if (sort === 'price-desc') result = [...result].sort((a, b) => b.price - a.price)
    if (sort === 'hours-asc') result = [...result].sort((a, b) => a.hours - b.hours)
    return result
  }, [courses, track, q, sort])

  return (
    <>
      {openCourse && <CourseDetail course={openCourse} onClose={() => setOpenCourse(null)} />}
      <main className="wrap" style={{ paddingBottom: 80 }}>
        <header className="page-hero">
          <p className="eyebrow">Nexora Studio</p>
          <h1 style={{ fontSize: 'clamp(42px, 6vw, 72px)', margin: '10px 0' }}>Self-paced, still structured.</h1>
          <p className="lede">Short courses with a finish line. No live room, same intolerance for vague work.</p>
          {!loading && <p className="small muted" style={{ marginTop: 8 }}>{courses.length} courses across {tracks.length - 1} tracks</p>}
        </header>

        <div style={{ display: 'flex', gap: 10, flexWrap: 'wrap', alignItems: 'center', marginBottom: 24 }}>
          <div className="filters" role="tablist">
            {tracks.map(t => (
              <button key={t} className={`chip ${track === t ? 'on' : ''}`} onClick={() => setTrack(t)}>{t}</button>
            ))}
          </div>
          <div style={{ display: 'flex', gap: 10, marginLeft: 'auto', flexWrap: 'wrap' }}>
            <input className="search" placeholder="Search courses…" value={q} onChange={e => setQ(e.target.value)} />
            <select
              value={sort} onChange={e => setSort(e.target.value)}
              style={{ border: '1px solid var(--line-strong)', background: 'var(--white)', borderRadius: 999, padding: '10px 16px', fontSize: 14 }}
            >
              <option value="default">Sort: default</option>
              <option value="price-asc">Price: low → high</option>
              <option value="price-desc">Price: high → low</option>
              <option value="hours-asc">Shortest first</option>
            </select>
          </div>
        </div>

        {loading && <p className="muted">Loading courses…</p>}
        {!loading && list.length === 0 && (
          <div className="card" style={{ maxWidth: 400 }}>
            <p>Nothing matches. <button className="btn ghost" style={{ marginLeft: 8, fontSize: 13, padding: '6px 12px' }} onClick={() => { setTrack('All'); setQ('') }}>Clear</button></p>
          </div>
        )}

        <div className="grid-2">
          {list.map(c => <CourseCard key={c.slug} course={c} onOpen={setOpenCourse} />)}
        </div>
      </main>
    </>
  )
}
