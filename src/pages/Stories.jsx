import { useCallback, useEffect, useState } from 'react'
import { api } from '../api.js'

function timeAgo(iso) {
  const diff = Date.now() - new Date(iso).getTime()
  const mins = Math.floor(diff / 60000)
  const hours = Math.floor(diff / 3600000)
  const days = Math.floor(diff / 86400000)
  if (mins < 2) return 'just now'
  if (mins < 60) return `${mins}m ago`
  if (hours < 24) return `${hours}h ago`
  return `${days}d ago`
}

function initials(name) {
  return name.split(' ').map(w => w[0]).join('').slice(0, 2).toUpperCase()
}

function StoryCard({ s, live }) {
  return (
    <article className="card">
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', gap: 8 }}>
        <p className="small" style={{ color: 'var(--signal)', fontWeight: 700, letterSpacing: '0.08em', textTransform: 'uppercase' }}>{s.track}</p>
        {live && (
          <span style={{ background: 'var(--mint-2)', color: 'var(--mint)', borderRadius: 999, padding: '2px 10px', fontSize: 11, fontWeight: 700, whiteSpace: 'nowrap' }}>
            ● new · {timeAgo(s.createdAt)}
          </span>
        )}
      </div>
      <p className="quote" style={{ fontSize: live ? 22 : 28 }}>"{s.quote}"</p>
      <p><strong>{s.name}</strong>{s.role ? <> — <span className="small muted">{s.role}</span></> : null}</p>
      <p className="notice">{s.result}</p>
    </article>
  )
}

export default function Stories() {
  const [curated, setCurated] = useState([])
  const [wall, setWall] = useState([])
  const [stats, setStats] = useState({ total: 0, last24h: 0, byTrack: [], recentNames: [] })
  const [tracks, setTracks] = useState(['All'])
  const [loading, setLoading] = useState(true)

  const [form, setForm] = useState({ name: '', email: '', role: '', track: '', quote: '', result: '' })
  const [submitting, setSubmitting] = useState(false)
  const [error, setError] = useState('')
  const [done, setDone] = useState(false)

  const refreshLive = useCallback(() => {
    Promise.all([api.storiesWall(), api.storiesStats()])
      .then(([w, st]) => { setWall(w); setStats(st) })
      .catch(() => {})
  }, [])

  useEffect(() => {
    Promise.all([api.stories(), api.tracks()])
      .then(([s, t]) => { setCurated(s); setTracks(t) })
      .catch(() => {})
      .finally(() => setLoading(false))
    refreshLive()
    const id = setInterval(refreshLive, 5000)
    return () => clearInterval(id)
  }, [refreshLive])

  async function submit(e) {
    e.preventDefault()
    setSubmitting(true); setError('')
    try {
      await api.storySubmit(form)
      setDone(true)
      setForm({ name: '', email: '', role: '', track: '', quote: '', result: '' })
      refreshLive()
    } catch (err) {
      if (err.message === 'You already shared your story') setDone(true)
      else setError(err.message || 'Could not share your story.')
    } finally { setSubmitting(false) }
  }

  const latest = wall.slice().reverse().slice(0, 6)

  return (
    <main className="wrap" style={{ paddingBottom: 80 }}>
      <header className="page-hero">
        <p className="eyebrow">Scholars</p>
        <h1 style={{ fontSize: 'clamp(42px, 6vw, 72px)', margin: '10px 0' }}>Outcomes with a name on them.</h1>
        <p className="lede">Curated cohort readouts below — and a live wall where any learner can publish what changed after they shipped.</p>
      </header>

      {/* live stats */}
      <div className="grid-3" style={{ marginBottom: 24 }}>
        <article className="card stat" style={{ padding: '14px 18px' }}>
          <b style={{ fontSize: 26 }}>{stats.total}</b>
          <p className="small muted">learner stories shared</p>
        </article>
        <article className="card stat" style={{ padding: '14px 18px' }}>
          <b style={{ fontSize: 26 }}>{stats.last24h}</b>
          <p className="small muted">shared in the last 24h</p>
        </article>
        <article className="card stat" style={{ padding: '14px 18px' }}>
          <b style={{ fontSize: 26 }}>{stats.byTrack.length}</b>
          <p className="small muted">tracks represented</p>
        </article>
      </div>
      {stats.byTrack.length > 0 && (
        <div className="card" style={{ padding: '14px 18px', marginBottom: 24 }}>
          <p className="small muted" style={{ marginBottom: 8 }}>Live — outcomes by track</p>
          {stats.byTrack.slice(0, 3).map((t, i) => {
            const top = stats.byTrack[0].count || 1
            return (
              <div key={t.track} style={{ marginBottom: 8 }}>
                <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: 14, marginBottom: 4 }}>
                  <span>{i + 1}. {t.track}</span>
                  <span className="small muted">{t.count}</span>
                </div>
                <div style={{ height: 5, background: 'var(--paper-2)', borderRadius: 99, overflow: 'hidden' }}>
                  <div style={{ height: '100%', width: `${Math.round((t.count / top) * 100)}%`, background: i === 0 ? 'var(--signal)' : 'var(--mint)', borderRadius: 99 }} />
                </div>
              </div>
            )
          })}
          {stats.recentNames.length > 0 && (
            <p className="small muted" style={{ marginTop: 10 }}>Recently shared: {stats.recentNames.join(' · ')}</p>
          )}
        </div>
      )}

      {/* live learner wall */}
      {latest.length > 0 && (
        <section style={{ marginBottom: 36 }}>
          <h2 style={{ fontSize: 32, marginBottom: 14 }}>Live wall — just shared</h2>
          <div className="grid-2">
            {latest.map(s => <StoryCard key={s.id} s={s} live />)}
          </div>
        </section>
      )}

      {/* curated outcomes */}
      {loading && <p className="muted">Loading stories…</p>}
      {!loading && (
        <>
          <h2 style={{ fontSize: 32, marginBottom: 14 }}>Cohort readouts</h2>
          <div className="grid-2" style={{ marginTop: 10 }}>
            {curated.map(s => <StoryCard key={s.name} s={s} />)}
          </div>
        </>
      )}

      {/* share your outcome */}
      <section style={{ marginTop: 36 }}>
        {!done ? (
          <form className="card" style={{ maxWidth: 640 }} onSubmit={submit}>
            <h3>Share your outcome</h3>
            <p className="small muted" style={{ marginBottom: 14 }}>
              Finished a track and something changed? Publish it here — it appears on the live wall within seconds.
            </p>
            <div className="grid-2" style={{ gap: 10 }}>
              <label className="field"><span>Your name</span><input value={form.name} onChange={e => setForm(f => ({ ...f, name: e.target.value }))} required /></label>
              <label className="field"><span>Email (kept private)</span><input type="email" value={form.email} onChange={e => setForm(f => ({ ...f, email: e.target.value }))} required /></label>
            </div>
            <div className="grid-2" style={{ gap: 10 }}>
              <label className="field"><span>Role now (optional)</span><input value={form.role} onChange={e => setForm(f => ({ ...f, role: e.target.value }))} placeholder="Firmware Engineer · Accra" /></label>
              <label className="field">
                <span>Track</span>
                <select value={form.track} onChange={e => setForm(f => ({ ...f, track: e.target.value }))} required>
                  <option value="">Choose…</option>
                  {tracks.filter(t => t !== 'All').map(t => <option key={t}>{t}</option>)}
                </select>
              </label>
            </div>
            <label className="field">
              <span>What the work taught you</span>
              <textarea value={form.quote} onChange={e => setForm(f => ({ ...f, quote: e.target.value }))} placeholder="One or two sentences, in your own words." required />
            </label>
            <label className="field">
              <span>What changed after</span>
              <textarea value={form.result} onChange={e => setForm(f => ({ ...f, result: e.target.value }))} placeholder="The role, project, or client that followed." required />
            </label>
            {error && <p className="err">{error}</p>}
            <button className="btn signal" type="submit" disabled={submitting} style={{ width: '100%' }}>
              {submitting ? 'Publishing…' : 'Publish my story'}
            </button>
          </form>
        ) : (
          <div className="card" style={{ maxWidth: 640 }}>
            <h3>Your story is live</h3>
            <p className="small muted" style={{ marginTop: 6 }}>It now sits on the live wall above, visible to everyone viewing this page.</p>
          </div>
        )}
      </section>
    </main>
  )
}
