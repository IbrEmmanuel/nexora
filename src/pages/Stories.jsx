import { useEffect, useState } from 'react'
import { api } from '../api.js'

export default function Stories() {
  const [stories, setStories] = useState([])
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    api.stories().then(setStories).catch(() => {}).finally(() => setLoading(false))
  }, [])

  return (
    <main className="wrap" style={{ paddingBottom: 80 }}>
      <header className="page-hero">
        <p className="eyebrow">Scholars</p>
        <h1 style={{ fontSize: 'clamp(42px, 6vw, 72px)', margin: '10px 0' }}>Outcomes with a name on them.</h1>
        <p className="lede">Scholar stories from the kind of readouts we run — here to show the standard of work, not to borrow someone else's biography.</p>
      </header>
      {loading && <p className="muted">Loading stories…</p>}
      <div className="grid-2" style={{ marginTop: 10 }}>
        {stories.map(s => (
          <article key={s.name} className="card">
            <p className="small" style={{ color: 'var(--signal)', fontWeight: 700, letterSpacing: '0.08em', textTransform: 'uppercase' }}>{s.track}</p>
            <p className="quote" style={{ fontSize: 28 }}>"{s.quote}"</p>
            <p><strong>{s.name}</strong><br /><span className="small muted">{s.role}</span></p>
            <p className="notice">{s.result}</p>
          </article>
        ))}
      </div>
    </main>
  )
}
