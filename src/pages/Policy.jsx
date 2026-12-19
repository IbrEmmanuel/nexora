import { useEffect, useState } from 'react'
import { api } from '../api.js'

export default function Policy() {
  const [blocks, setBlocks] = useState([])
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    api.policy().then(setBlocks).catch(() => {}).finally(() => setLoading(false))
  }, [])

  return (
    <main className="wrap" style={{ paddingBottom: 80, maxWidth: 860 }}>
      <header className="page-hero">
        <p className="eyebrow">Student policy</p>
        <h1 style={{ fontSize: 'clamp(42px, 6vw, 68px)', margin: '10px 0' }}>The rules that keep the room fair.</h1>
      </header>
      {loading && <p className="muted">Loading…</p>}
      {blocks.map(({ title, body }) => (
        <article key={title} style={{ padding: '16px 0', borderTop: '1px solid var(--line)' }}>
          <h3>{title}</h3>
          <p className="muted">{body}</p>
        </article>
      ))}
    </main>
  )
}
