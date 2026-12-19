import { useEffect, useMemo, useState } from 'react'
import { Link } from 'react-router-dom'
import { api, naira } from '../api.js'

function SeatBar({ slug }) {
  const [seats, setSeats] = useState(null)
  useEffect(() => {
    api.programSeats(slug).then(setSeats).catch(() => {})
  }, [slug])
  if (!seats) return null
  return (
    <div style={{ marginTop: 10 }}>
      <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: 12, marginBottom: 4, color: 'var(--ink-soft)' }}>
        <span>{seats.remaining} seats left</span>
        <span>{seats.pct}% full</span>
      </div>
      <div style={{ height: 4, background: 'var(--paper-2)', borderRadius: 99, overflow: 'hidden' }}>
        <div style={{ height: '100%', width: `${seats.pct}%`, background: seats.pct > 80 ? 'var(--signal)' : 'var(--mint)', borderRadius: 99 }} />
      </div>
    </div>
  )
}

export default function Programs() {
  const [programs, setPrograms] = useState([])
  const [tracks, setTracks] = useState(['All'])
  const [track, setTrack] = useState('All')
  const [q, setQ] = useState('')
  const [sort, setSort] = useState('default')
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    Promise.all([api.programs(), api.tracks()])
      .then(([p, t]) => { setPrograms(p); setTracks(t) })
      .catch(() => {})
      .finally(() => setLoading(false))
  }, [])

  const list = useMemo(() => {
    const query = q.trim().toLowerCase()
    let result = programs.filter(p => {
      const inTrack = track === 'All' || p.track === track
      const inQuery = !query || `${p.title} ${p.blurb} ${p.track} ${p.level}`.toLowerCase().includes(query)
      return inTrack && inQuery
    })
    if (sort === 'price-asc') result = [...result].sort((a, b) => a.price - b.price)
    if (sort === 'price-desc') result = [...result].sort((a, b) => b.price - a.price)
    if (sort === 'weeks-asc') result = [...result].sort((a, b) => a.weeks - b.weeks)
    return result
  }, [programs, track, q, sort])

  return (
    <main className="wrap" style={{ paddingBottom: 80 }}>
      <header className="page-hero">
        <p className="eyebrow">Live cohorts</p>
        <h1 style={{ fontSize: 'clamp(42px, 6vw, 72px)', margin: '10px 0' }}>Programs with a date on them.</h1>
        <p className="lede">Capped rooms, a weekly lab, and a capstone you present. Filter by craft or search the brief.</p>
        {!loading && <p className="small muted" style={{ marginTop: 8 }}>{programs.length} programs across {tracks.length - 1} tracks</p>}
      </header>

      <div className="section-head" style={{ alignItems: 'center', flexWrap: 'wrap', gap: 12 }}>
        <div className="filters" role="tablist" aria-label="Tracks">
          {tracks.map(t => (
            <button key={t} className={`chip ${track === t ? 'on' : ''}`} onClick={() => setTrack(t)}>{t}</button>
          ))}
        </div>
        <div style={{ display: 'flex', gap: 10, marginLeft: 'auto' }}>
          <input className="search" placeholder="Search programs…" value={q} onChange={e => setQ(e.target.value)} aria-label="Search programs" />
          <select
            value={sort}
            onChange={e => setSort(e.target.value)}
            style={{ border: '1px solid var(--line-strong)', background: 'var(--white)', borderRadius: 999, padding: '10px 16px', fontSize: 14 }}
          >
            <option value="default">Sort: default</option>
            <option value="price-asc">Price: low → high</option>
            <option value="price-desc">Price: high → low</option>
            <option value="weeks-asc">Duration: shortest</option>
          </select>
        </div>
      </div>

      {loading && <p className="muted">Loading programs…</p>}
      {!loading && list.length === 0 && (
        <div className="card" style={{ maxWidth: 480, padding: '32px 24px' }}>
          <p>Nothing matches that filter. <button className="btn ghost" style={{ marginLeft: 8, padding: '6px 14px', fontSize: 14 }} onClick={() => { setTrack('All'); setQ('') }}>Clear filters</button></p>
        </div>
      )}

      <div className="grid-3">
        {list.map(p => (
          <Link key={p.slug} to={`/programs/${p.slug}`} className="card program">
            <span className="tag">{p.track} · {p.level}</span>
            <h3>{p.title}</h3>
            <p>{p.blurb}</p>
            <div className="meta-row">
              <span>{naira(p.price)}</span>
              <span>{p.weeks} weeks</span>
            </div>
            <SeatBar slug={p.slug} />
          </Link>
        ))}
      </div>
    </main>
  )
}
