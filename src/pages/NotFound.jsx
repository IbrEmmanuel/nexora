import { useEffect, useState } from 'react'
import { Link, useLocation } from 'react-router-dom'
import { api } from '../api.js'

const suggestions = [
  { label: 'Browse all cohorts', to: '/programs' },
  { label: 'Open the Studio', to: '/studio' },
  { label: 'Career paths', to: '/paths' },
  { label: 'Take the 2-min assessment', to: '/assess' },
  { label: 'Scholar stories', to: '/stories' },
  { label: 'Apply now', to: '/apply' },
]

export default function NotFound() {
  const { pathname } = useLocation()
  const [match, setMatch] = useState(null)

  useEffect(() => {
    const slug = pathname.replace(/\//g, '').toLowerCase()
    if (!slug) return
    Promise.all([api.programs(), api.studio()]).then(([programs, studio]) => {
      const all = [
        ...programs.map(p => ({ label: p.title, to: `/programs/${p.slug}` })),
        ...studio.map(c => ({ label: c.title + ' (Studio)', to: `/apply?track=${c.slug}&mode=studio` })),
      ]
      const found = all.find(item =>
        item.label.toLowerCase().replace(/[^a-z]/g, '').includes(slug) ||
        slug.includes(item.to.replace(/\//g, '').toLowerCase())
      )
      setMatch(found || null)
    }).catch(() => {})
  }, [pathname])

  return (
    <main className="wrap" style={{ paddingBottom: 80 }}>
      <header className="page-hero" style={{ maxWidth: 640 }}>
        <p className="eyebrow">404 — page not found</p>
        <h1 style={{ margin: '14px 0 18px' }}>That page is not<br />in the house.</h1>
        <p className="lede" style={{ marginBottom: 32 }}>
          The URL <code style={{ background: 'var(--paper-2)', borderRadius: 8, padding: '3px 8px', fontSize: 15, fontFamily: 'monospace' }}>{pathname}</code> does not match any page.
        </p>
        <div style={{ display: 'flex', gap: 10, flexWrap: 'wrap' }}>
          <Link className="btn signal" to="/">Back home</Link>
          <Link className="btn ghost" to="/programs">Browse cohorts</Link>
        </div>
      </header>
      {match && (
        <section style={{ padding: '0 0 28px' }}>
          <div className="card" style={{ maxWidth: 480, display: 'inline-flex', alignItems: 'center', justifyContent: 'space-between', gap: 16, flexWrap: 'wrap' }}>
            <div>
              <p className="small muted" style={{ marginBottom: 4 }}>Did you mean?</p>
              <strong>{match.label}</strong>
            </div>
            <Link className="btn" to={match.to}>Go there</Link>
          </div>
        </section>
      )}
      <section style={{ padding: '0 0 60px' }}>
        <p className="kicker" style={{ marginBottom: 16 }}>Where would you like to go?</p>
        <div className="grid-3" style={{ maxWidth: 820 }}>
          {suggestions.map(s => (
            <Link key={s.to} to={s.to} className="card program" style={{ minHeight: 'auto', padding: '18px 20px' }}>
              <span>{s.label}</span>
              <span style={{ marginTop: 10, fontSize: 20, opacity: 0.4 }}>→</span>
            </Link>
          ))}
        </div>
      </section>
    </main>
  )
}
