import { useEffect, useState } from 'react'
import { NavLink, Outlet, Link, useLocation } from 'react-router-dom'
import { api } from '../api.js'

function useCountdown(isoTarget) {
  const [now, setNow] = useState(() => Date.now())
  useEffect(() => {
    const id = setInterval(() => setNow(Date.now()), 1000)
    return () => clearInterval(id)
  }, [])
  if (!isoTarget) return { days: 0, hours: 0 }
  const diff = Math.max(0, new Date(isoTarget).getTime() - now)
  return {
    days: Math.floor(diff / 86400000),
    hours: Math.floor((diff % 86400000) / 3600000),
  }
}

const links = [
  ['/programs', 'Programs'],
  ['/studio', 'Studio'],
  ['/paths', 'Paths'],
  ['/stories', 'Stories'],
  ['/about', 'About'],
  ['/assess', 'Assess'],
]

export default function Shell() {
  const [open, setOpen] = useState(false)
  const [cohort, setCohort] = useState(null)
  const { pathname } = useLocation()
  const { days, hours } = useCountdown(cohort?.deadline)

  useEffect(() => { api.cohortInfo().then(setCohort).catch(() => {}) }, [])
  useEffect(() => { setOpen(false) }, [pathname])

  return (
    <>
      <div className="topbar">
        <div className="wrap">
          <span>
            {cohort ? <>{cohort.name} closes in <strong>{days}d {hours}h</strong></> : 'Cohort 12 opening soon'}
          </span>
          <Link to="/apply">Reserve a seat</Link>
        </div>
      </div>
      <header className="nav">
        <div className="wrap nav-row">
          <Link to="/" className="brand" aria-label="Nexora home">
            <svg className="mark" viewBox="0 0 32 32" aria-hidden="true">
              <rect width="32" height="32" rx="8" fill="#10140f" />
              <path d="M8 23 L16 8 L24 23" fill="none" stroke="#e24b12" strokeWidth="2.4" strokeLinejoin="round" />
              <circle cx="16" cy="18" r="2.2" fill="#1f8f68" />
            </svg>
            Nexora
          </Link>
          <nav className="nav-links" aria-label="Primary">
            {links.map(([to, label]) => (
              <NavLink key={to} to={to} className={({ isActive }) => isActive ? 'active' : undefined}>
                {label}
              </NavLink>
            ))}
          </nav>
          <div className="nav-cta">
            <Link className="btn ghost" to="/community">Community</Link>
            <Link className="btn signal" to="/apply">Apply</Link>
            <button className="burger" aria-expanded={open} aria-label="Toggle menu" onClick={() => setOpen(v => !v)}>
              <span />
            </button>
          </div>
        </div>
        <div className={`mobile-panel wrap ${open ? 'open' : ''}`}>
          {links.map(([to, label]) => (
            <NavLink key={to} to={to} onClick={() => setOpen(false)}>{label}</NavLink>
          ))}
          <Link to="/community" onClick={() => setOpen(false)}>Community</Link>
          <Link className="btn signal" to="/apply" onClick={() => setOpen(false)}>Apply</Link>
        </div>
      </header>
      <Outlet />
      <footer className="footer">
        <div className="wrap footer-grid">
          <div>
            <div className="brand" style={{ marginBottom: 12 }}>
              <svg className="mark" viewBox="0 0 32 32" aria-hidden="true">
                <rect width="32" height="32" rx="8" fill="#fbf8f2" />
                <path d="M8 23 L16 8 L24 23" fill="none" stroke="#e24b12" strokeWidth="2.4" />
              </svg>
              Nexora
            </div>
            <p className="muted" style={{ color: 'rgba(251,248,242,.72)', maxWidth: '36ch' }}>
              A career academy for operators, builders, writers, and defenders across Africa. Live rooms, a self-paced studio, and work you can put in front of a hiring manager.
            </p>
          </div>
          <div>
            <h3>Academy</h3>
            <Link to="/programs">Cohorts</Link>
            <Link to="/studio">Studio</Link>
            <Link to="/paths">Career paths</Link>
            <Link to="/assess">Skill assessment</Link>
            <Link to="/stories">Scholar stories</Link>
          </div>
          <div>
            <h3>House</h3>
            <Link to="/about">About</Link>
            <Link to="/community">Community</Link>
            <Link to="/policy">Student policy</Link>
            <Link to="/contact">Contact</Link>
            <a href="mailto:hello@nexora.academy">hello@nexora.academy</a>
          </div>
          <Newsletter />
        </div>
        <div className="wrap legal">
          <span>© {new Date().getFullYear()} Nexora Academy.</span>
          <span>Lagos · Nairobi · Accra · remote</span>
        </div>
      </footer>
    </>
  )
}

function Newsletter() {
  const [email, setEmail] = useState('')
  const [msg, setMsg] = useState('')
  const [isOk, setIsOk] = useState(false)
  const [loading, setLoading] = useState(false)

  async function submit(e) {
    e.preventDefault()
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
      setMsg('Use a real email address.'); setIsOk(false); return
    }
    setLoading(true)
    try {
      await api.newsletter({ email })
      setMsg('You are on the list. Cohort dates, not noise.')
      setIsOk(true)
      setEmail('')
    } catch (err) {
      if (err.message === 'Already subscribed') { setMsg('You are already on the list.'); setIsOk(true) }
      else { setMsg(err.message || 'Something went wrong.'); setIsOk(false) }
    } finally { setLoading(false) }
  }

  return (
    <form onSubmit={submit}>
      <h3>Field notes</h3>
      <p className="small" style={{ opacity: 0.75 }}>New cohorts, studio drops, and one useful essay a month.</p>
      <div className="field">
        <label className="small" htmlFor="news">Email</label>
        <input id="news" type="email" required placeholder="you@domain.com" value={email} onChange={e => setEmail(e.target.value)} />
      </div>
      <button className="btn light" type="submit" disabled={loading}>{loading ? 'Subscribing…' : 'Subscribe'}</button>
      {msg && <p className={isOk ? 'ok' : 'err'}>{msg}</p>}
    </form>
  )
}
