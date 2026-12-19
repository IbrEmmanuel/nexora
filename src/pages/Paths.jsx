import { useEffect, useState } from 'react'
import { Link } from 'react-router-dom'
import { api } from '../api.js'

export default function Paths() {
  const [paths, setPaths] = useState([])
  const [programs, setPrograms] = useState([])
  const [roles, setRoles] = useState([])
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    Promise.all([api.paths(), api.programs(), api.roles()])
      .then(([p, progs, r]) => { setPaths(p); setPrograms(progs); setRoles(r) })
      .catch(() => {})
      .finally(() => setLoading(false))
  }, [])

  return (
    <main className="wrap" style={{ paddingBottom: 80 }}>
      <header className="page-hero">
        <p className="eyebrow">Career paths</p>
        <h1 style={{ fontSize: 'clamp(42px, 6vw, 72px)', margin: '10px 0' }}>Four ways through the house.</h1>
        <p className="lede">A path is a sequence. You can enter at the course that matches your level. The point is a role you can name out loud.</p>
      </header>
      {loading && <p className="muted">Loading paths…</p>}
      <div className="stack" style={{ marginTop: 20 }}>
        {paths.map(path => (
          <article key={path.id} className="card">
            <div className="path-layout">
              <div>
                <p className="eyebrow">{path.kicker}</p>
                <h2 style={{ fontSize: 40, margin: '8px 0' }}>{path.name}</h2>
                <p>{path.summary}</p>
                <p className="small muted">Target seats: {path.roles.join(' · ')}</p>
              </div>
              <div>
                {path.slugs.map((slug, i) => {
                  const prog = programs.find(p => p.slug === slug)
                  if (!prog) return null
                  return (
                    <Link key={slug} to={`/programs/${slug}`} className="step">
                      <b>0{i + 1}</b>
                      <span>{prog.title}<br /><span className="small muted">{prog.blurb}</span></span>
                      <span className="small">{prog.weeks}w</span>
                    </Link>
                  )
                })}
              </div>
            </div>
          </article>
        ))}
      </div>
      {roles.length > 0 && (
        <>
          <h2 style={{ fontSize: 40, margin: '36px 0 14px' }}>Roles teams ask us about</h2>
          <div className="grid-3">
            {roles.map(r => (
              <article key={r.title} className="card">
                <p className="small muted">{r.company}</p>
                <h3>{r.title}</h3>
                <p className="small">{r.city}</p>
                <p className="small muted">Closest track: {r.track}</p>
              </article>
            ))}
          </div>
        </>
      )}
    </main>
  )
}
