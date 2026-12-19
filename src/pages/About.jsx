import { useEffect, useState } from 'react'
import { api } from '../api.js'

export default function About() {
  const [mentors, setMentors] = useState([])
  const [values, setValues] = useState([])
  const [stats, setStats] = useState([])
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    Promise.all([api.mentors(), api.values(), api.stats()])
      .then(([m, v, s]) => { setMentors(m); setValues(v); setStats(s) })
      .catch(() => {})
      .finally(() => setLoading(false))
  }, [])

  return (
    <main className="wrap" style={{ paddingBottom: 80 }}>
      <header className="page-hero">
        <p className="eyebrow">The house</p>
        <h1 style={{ fontSize: 'clamp(42px, 6vw, 72px)', margin: '10px 0' }}>Built for the gap between a course and a job.</h1>
        <p className="lede">Nexora started because talented people were collecting certificates and still freezing in the first work meeting. The fix was smaller rooms, real briefs, and mentors who still ship.</p>
      </header>
      <div className="grid-2" style={{ marginTop: 12 }}>
        <article className="card dark">
          <h2 style={{ fontSize: 36 }}>Mission</h2>
          <p>Give people in-demand craft and a way to prove it: a memo, a dashboard, a spec, a campaign, a security brief.</p>
        </article>
        <article className="card">
          <h2 style={{ fontSize: 36 }}>Vision</h2>
          <p>A talent pipeline Africa's teams trust because the work samples are specific, not because the logo is loud.</p>
        </article>
      </div>
      {loading && <p className="muted" style={{ marginTop: 24 }}>Loading…</p>}
      {values.length > 0 && (
        <>
          <h2 style={{ fontSize: 40, margin: '36px 0 14px' }}>What we refuse to dilute</h2>
          <div className="grid-2">
            {values.map(v => (
              <article key={v.title} className="card">
                <h3>{v.title}</h3>
                <p className="muted">{v.body}</p>
              </article>
            ))}
          </div>
        </>
      )}
      {stats.length > 0 && (
        <div className="stats" style={{ marginTop: 18 }}>
          {stats.map(s => (
            <article key={s.label} className="card stat">
              <b>{s.value}</b>
              <p className="small muted">{s.label}</p>
            </article>
          ))}
        </div>
      )}
      {mentors.length > 0 && (
        <>
          <h2 style={{ fontSize: 40, margin: '36px 0 14px' }}>People in the critique</h2>
          <div className="grid-3">
            {mentors.map(m => (
              <article key={m.name} className="card mentor">
                <div className="avatar">{m.initials}</div>
                <div>
                  <strong>{m.name}</strong>
                  <div className="small muted">{m.role}</div>
                  <div className="small">{m.focus}</div>
                </div>
              </article>
            ))}
          </div>
        </>
      )}
    </main>
  )
}
