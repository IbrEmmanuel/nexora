import { useEffect, useState } from 'react'
import { Link } from 'react-router-dom'
import { api } from '../api.js'

export default function Assess() {
  const [questions, setQuestions] = useState([])
  const [step, setStep] = useState(0)
  const [answers, setAnswers] = useState({})
  const [result, setResult] = useState(null) // { recommendation, program, studio }
  const [loading, setLoading] = useState(true)
  const [submitting, setSubmitting] = useState(false)

  useEffect(() => {
    api.questions().then(setQuestions).catch(() => {}).finally(() => setLoading(false))
  }, [])

  const current = questions[step]
  const progress = result ? 100 : questions.length ? Math.round((step / questions.length) * 100) : 0

  async function choose(optionId) {
    const next = { ...answers, [current.id]: optionId }
    setAnswers(next)
    if (step < questions.length - 1) { setStep(step + 1); return }
    setSubmitting(true)
    try {
      const res = await api.recommend(next)
      // persist silently
      api.assess({ answers: next, recommendation: res.recommendation }).catch(() => {})
      setResult(res)
    } catch { setResult(null) }
    finally { setSubmitting(false) }
  }

  return (
    <main className="wrap" style={{ paddingBottom: 80, maxWidth: 860 }}>
      <header className="page-hero">
        <p className="eyebrow">Nova assessment</p>
        <h1 style={{ fontSize: 'clamp(40px, 6vw, 68px)', margin: '10px 0' }}>Two minutes. One track.</h1>
        <p className="lede">Five questions. We recommend a cohort or a Studio course from how you want to work, not from a personality color.</p>
      </header>
      <div className="progress" aria-hidden="true"><span style={{ width: `${progress}%` }} /></div>

      {loading && <p className="muted">Loading assessment…</p>}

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

      {result && result.program && (
        <article className="card">
          <p className="eyebrow">{result.recommendation.kind === 'studio' ? 'Start in the Studio' : 'Join a cohort'}</p>
          <h2 style={{ fontSize: 42, margin: '10px 0' }}>
            {result.studio ? result.studio.title : result.program.title}
          </h2>
          <p>{result.studio ? result.studio.blurb : result.program.blurb}</p>
          {result.recommendation.kind === 'studio' && (
            <p className="notice">
              Your hours or preference point to self-paced first. The matching cohort is {result.program.title} when you want a live room.
            </p>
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
            <button className="btn ghost" onClick={() => { setResult(null); setStep(0); setAnswers({}) }}>Retake</button>
          </div>
        </article>
      )}
    </main>
  )
}
