import { useState } from 'react'
import { api } from '../api.js'

export default function Contact() {
  const [loading, setLoading] = useState(false)
  const [sent, setSent] = useState(false)
  const [error, setError] = useState('')

  async function submit(e) {
    e.preventDefault()
    setLoading(true)
    setError('')
    const data = Object.fromEntries(new FormData(e.currentTarget))
    try {
      await api.contact(data)
      setSent(true)
      e.currentTarget.reset()
    } catch (err) {
      setError(err.message || 'Something went wrong. Please try again.')
    } finally {
      setLoading(false)
    }
  }

  return (
    <main className="wrap" style={{ paddingBottom: 80 }}>
      <header className="page-hero">
        <p className="eyebrow">Talk to the house</p>
        <h1 style={{ fontSize: 'clamp(42px, 6vw, 72px)', margin: '10px 0' }}>Admissions, teams, and press.</h1>
      </header>
      <div className="grid-2">
        <form className="card" onSubmit={submit}>
          <label className="field"><span>Name</span><input name="name" required /></label>
          <label className="field"><span>Email</span><input name="email" type="email" required /></label>
          <label className="field">
            <span>About</span>
            <select name="topic" defaultValue="Admissions">
              <option>Admissions</option>
              <option>Team training</option>
              <option>Partnerships</option>
              <option>Press</option>
            </select>
          </label>
          <label className="field"><span>Message</span><textarea name="message" required /></label>
          <button className="btn signal" type="submit" disabled={loading}>
            {loading ? 'Sending…' : 'Send'}
          </button>
          {sent && <p className="ok">Received. We reply within three working days.</p>}
          {error && <p className="err">{error}</p>}
        </form>
        <div className="stack">
          <article className="card">
            <h3>Admissions</h3>
            <p><a href="mailto:hello@nexora.academy">hello@nexora.academy</a></p>
            <p><a href="tel:+2348104402211">+234 810 440 2211</a></p>
            <p className="small muted">Weekdays 9:00–17:00 WAT</p>
          </article>
          <article className="card">
            <h3>Studios</h3>
            <p>Lagos Island reading room on Thursdays. Nairobi critique circle on Saturdays. Everywhere else is live online.</p>
          </article>
          <article className="card dark">
            <h3>Teams</h3>
            <p>Private pods from eight people. Same capstone standard, your briefs.</p>
          </article>
        </div>
      </div>
    </main>
  )
}
