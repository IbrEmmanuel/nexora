import { useCallback, useEffect, useState } from 'react'
import { Link } from 'react-router-dom'
import { api } from '../api.js'

export default function Assess() {
  const [questions, setQuestions] = useState([])
  const [programs, setPrograms] = useState([])
  const [studio, setStudio] = useState([])
  const [stats, setStats] = useState({ total: 0, uniqueLearners: 0, last24h: 0, byTrack: [], recentPeople: [] })
  const [loading, setLoading] = useState(true)

  const [step, setStep] = useState(0)
  const [answers, setAnswers] = useState({})
  const [submitting, setSubmitting] = useState(false)
  const [result, setResult] = useState(null)        // { recommendation, program, studio }
  const [resumedAt, setResumedAt] = useState(null)

  // save-result / resume form state
  const [identity, setIdentity] = useState({ name: '', email: '' })
  const [saveState, setSaveState] = useState('idle') // idle | saving | saved | error
  const [saveError, setSaveError] = useState('')
  const [resumeMsg, setResumeMsg] = useState('')

  const refreshStats = useCallback(() => {
    api.assessmentStats().then(setStats).catch(() => {})
  }, [])

  useEffect(() => {
    Promise.all([api.questions(), api.programs(), api.studio()])
      .then(([q, p, s]) => { setQuestions(q); setPrograms(p); setStudio(s) })
      .catch(() => {})
      .finally(() => setLoading(false))
    refreshStats()
    const id = setInterval(refreshStats, 5000)
    return () => clearInterval(id)
  }, [refreshStats])

  const current = questions[step]
  const progress = result ? 100 : questions.length ? Math.round((step / questions.length) * 100) : 0

  function resolveResult(rec) {
    const program = programs.find(p => p.slug === rec.programSlug) || null
    const course = rec.kind === 'studio' ? studio.find(c => c.slug === rec.slug) : null
    return { recommendation: rec, program, studio: course }
  }

  async function choose(optionId) {
    const next = { ...answers, [current.id]: optionId }
    setAnswers(next)
    if (step < questions.length - 1) { setStep(step + 1); return }
    setSubmitting(true)
    try {
      const res = await api.recommend(next)
      setResult(resolveResult(res.recommendation))
      api.assess({ answers: next, recommendation: res.recommendation }).catch(() => {})
      refreshStats()
    } catch { setResult(null) }
    finally { setSubmitting(false) }
  }

  async function saveResult(e) {
    e.preventDefault()
    setSaveState('saving'); setSaveError('')
    try {
      await api.assess({
        answers,
        recommendation: result.recommendation,
        name: identity.name,
        email: identity.email,
      })
      setSaveState('saved')
      refreshStats()
    } catch (err) {
      setSaveState('error'); setSaveError(err.message || 'Could not save.')
    }
  }

  async function resume(e) {
    e.preventDefault()
    setResumeMsg('')
    try {
      const found = await api.assessmentResult(identity.email)
      if (!found.found) { setResumeMsg('No saved result for that email yet.'); return }
      const resolved = resolveResult(found.recommendation)
      if (!resolved.program && !resolved.studio) { setResumeMsg('Saved result references a track that is no longer offered.'); return }
      setResult(resolved)
      setResumedAt(found.createdAt)
      setAnswers(found.answers || {})
      refreshStats()
    } catch (err) {
      setResumeMsg(err.message || 'Could not load your result.')
    }
  }

  function retake() {
    setResult(null); setResumedAt(null); setAnswers({}); setStep(0)
    setSaveState('idle'); setIdentity({ name: '', email: '' })
  }

  return (
    <main className="wrap" style={{ paddingBottom: 80, maxWidth: 860 }}>
      <header className="page-hero">
        <p className="eyebrow">Nova assessment</p>
        <h1 style={{ fontSize: 'clamp(40px, 6vw, 68px)', margin: '10px 0' }}>Two minutes. One track.</h1>
        <p className="lede">Five questions. We recommend a cohort or a Studio course from how you want to work, not from a personality color.</p>
      </header>

      {/* live platform stats */}
      <div className="grid-3" style={{ marginBottom: 24 }}>
        <article className="card stat" style={{ padding: '14px 18px' }}>
          <b style={{ fontSize: 26 }}>{stats.total}</b>
          <p className="small muted">assessments taken</p>
        </article>
        <article className="card stat" style={{ padding: '14px 18px' }}>
          <b style={{ fontSize: 26 }}>{stats.uniqueLearners}</b>
          <p className="small muted">learners with saved results</p>
        </article>
        <article className="card stat" style={{ padding: '14px 18px' }}>
          <b style={{ fontSize: 26 }}>{stats.last24h}</b>
          <p className="small muted">taken in the last 24h</p>
        </article>
      </div>
      {stats.byTrack.length > 0 && (
        <div className="card" style={{ padding: '14px 18px', marginBottom: 24 }}>
          <p className="small muted" style={{ marginBottom: 8 }}>Live — most recommended tracks</p>
          {stats.byTrack.slice(0, 3).map((t, i) => {
            const top = stats.byTrack[0].count || 1
            return (
              <div key={t.slug} style={{ marginBottom: 8 }}>
                <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: 14, marginBottom: 4 }}>
                  <span>{i + 1}. {t.title} <span className="small muted">({t.kind})</span></span>
                  <span className="small muted">{t.count}</span>
                </div>
                <div style={{ height: 5, background: 'var(--paper-2)', borderRadius: 99, overflow: 'hidden' }}>
                  <div style={{ height: '100%', width: `${Math.round((t.count / top) * 100)}%`, background: i === 0 ? 'var(--signal)' : 'var(--mint)', borderRadius: 99 }} />
                </div>
              </div>
            )
          })}
          {stats.recentPeople.length > 0 && (
            <p className="small muted" style={{ marginTop: 10 }}>
              Recently: {stats.recentPeople.map(r => r.name).join(' · ')}
            </p>
          )}
        </div>
      )}

      <div className="progress" aria-hidden="true"><span style={{ width: `${progress}%` }} /></div>

      {loading && <p className="muted">Loading assessment…</p>}

      {/* resume previous saved result */}
      {!loading && !result && (
        <form className="card" style={{ marginBottom: 22, padding: '16px 20px' }} onSubmit={resume}>
          <p className="small" style={{ fontWeight: 600, marginBottom: 8 }}>Returning? Load your last result</p>
          <div style={{ display: 'flex', gap: 10, flexWrap: 'wrap' }}>
            <input
              type="email" required placeholder="email you saved a result with"
              value={identity.email}
              onChange={e => setIdentity(f => ({ ...f, email: e.target.value }))}
              style={{ flex: 1, minWidth: 220 }}
            />
            <button className="btn ghost" type="submit" style={{ flexShrink: 0 }}>Load result</button>
          </div>
          {resumeMsg && <p className="small muted" style={{ marginTop: 8 }}>{resumeMsg}</p>}
        </form>
      )}

      {!loading && !result && current && (
        <section style={{ padding: 0 }}>
          <p className="small muted">Question {step + 1} of {questions.length}</p>
          <h2 style={{ fontSize: 36, margin: '8px 0 16px' }}>{current.prompt}</h2>
          {submitting
            ? <p className="muted">Finding your track…</p>
            : current.options.map(opt => (
                <button key={opt.id} className="option" onClick={() => choose(opt.id)}>{opt.label}</button>
              ))
          }
          {step > 0 && !submitting && (
            <button className="btn ghost" style={{ marginTop: 8 }} onClick={() => setStep(step - 1)}>Back</button>
          )}
        </section>
      )}

      {result && (result.program || result.studio) && (
        <>
          <article className="card">
            <p className="eyebrow">{resumedAt ? 'Your saved result' : (result.recommendation.kind === 'studio' ? 'Start in the Studio' : 'Join a cohort')}</p>
            <h2 style={{ fontSize: 42, margin: '10px 0' }}>
              {result.studio ? result.studio.title : result.program.title}
            </h2>
            <p>{result.studio ? result.studio.blurb : result.program.blurb}</p>
            {result.recommendation.kind === 'studio' && result.program && (
              <p className="notice">Your hours or preference point to self-paced first. The matching cohort is {result.program.title} when you want a live room.</p>
            )}
            {resumedAt && (
              <p className="small muted" style={{ marginTop: 6 }}>Saved {new Date(resumedAt).toLocaleString()}</p>
            )}
            <div style={{ display: 'flex', gap: 10, flexWrap: 'wrap', marginTop: 16 }}>
              <Link
                className="btn signal"
                to={result.recommendation.kind === 'studio'
                  ? `/apply?track=${result.studio.slug}&mode=studio`
                  : `/apply?track=${result.program.slug}`}
              >
                Apply to this
              </Link>
              <Link
                className="btn ghost"
                to={result.recommendation.kind === 'studio' ? '/studio' : `/programs/${result.program.slug}`}
              >
                Read the brief
              </Link>
              <button className="btn ghost" onClick={retake}>Retake</button>
            </div>
          </article>

          {/* save result to your email */}
          {saveState !== 'saved' ? (
            <form className="card" style={{ marginTop: 14 }} onSubmit={saveResult}>
              <p className="small" style={{ fontWeight: 600, marginBottom: 8 }}>Save this result to your email — resume it anytime</p>
              <div style={{ display: 'flex', gap: 10, flexWrap: 'wrap' }}>
                <input
                  placeholder="your name"
                  value={identity.name}
                  onChange={e => setIdentity(f => ({ ...f, name: e.target.value }))}
                  style={{ flex: 1, minWidth: 160 }}
                />
                <input
                  type="email" required placeholder="you@domain.com"
                  value={identity.email}
                  onChange={e => setIdentity(f => ({ ...f, email: e.target.value }))}
                  style={{ flex: 1, minWidth: 200 }}
                />
                <button className="btn" type="submit" disabled={saveState === 'saving'} style={{ flexShrink: 0 }}>
                  {saveState === 'saving' ? 'Saving…' : 'Save result'}
                </button>
              </div>
              {saveState === 'error' && <p className="err" style={{ marginTop: 8 }}>{saveError}</p>}
            </form>
          ) : (
            <p className="ok" style={{ marginTop: 12 }}>Result saved. Come back anytime and load it with the same email.</p>
          )}
        </>
      )}
    </main>
  )
}
