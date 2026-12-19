import { useEffect, useRef, useState } from 'react'
import { Link } from 'react-router-dom'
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

function Avatar({ name, size = 36 }) {
  const colors = ['#1f8f68', '#e24b12', '#c6a15a', '#141a16', '#3c4338']
  const idx = name.charCodeAt(0) % colors.length
  return (
    <div style={{
      width: size, height: size, borderRadius: '50%', flexShrink: 0,
      background: colors[idx], color: '#fff',
      display: 'grid', placeItems: 'center',
      fontSize: size * 0.36, fontWeight: 700,
    }}>
      {initials(name)}
    </div>
  )
}

// ── Chat room ─────────────────────────────────────────────────────────────────
function ChatRoom({ circle, user, onLeave }) {
  const [messages, setMessages] = useState([])
  const [text, setText] = useState('')
  const [sending, setSending] = useState(false)
  const [error, setError] = useState('')
  const [onlineCount, setOnlineCount] = useState(1)
  const bottomRef = useRef(null)
  const inputRef = useRef(null)
  const esRef = useRef(null)

  // load history
  useEffect(() => {
    api.chatMessages(circle).then(setMessages).catch(() => {})
  }, [circle])

  // SSE live stream
  useEffect(() => {
    const es = api.chatStream(circle)
    esRef.current = es

    es.onmessage = (e) => {
      const data = JSON.parse(e.data)
      if (data.type === 'delete') {
        setMessages(prev => prev.filter(m => m.id !== data.id))
      } else {
        setMessages(prev => {
          // avoid duplicate if we already have it
          if (prev.some(m => m.id === data.id)) return prev
          return [...prev, data]
        })
      }
    }

    es.onerror = () => {
      // SSE will auto-reconnect; just ignore
    }

    return () => {
      es.close()
    }
  }, [circle])

  // scroll to bottom on new messages
  useEffect(() => {
    bottomRef.current?.scrollIntoView({ behavior: 'smooth' })
  }, [messages])

  async function send(e) {
    e.preventDefault()
    if (!text.trim()) return
    setSending(true); setError('')
    try {
      await api.chatSend(circle, { name: user.name, email: user.email, text })
      setText('')
      inputRef.current?.focus()
    } catch (err) {
      setError(err.message || 'Failed to send')
    } finally { setSending(false) }
  }

  async function deleteMsg(id) {
    try {
      await api.chatDelete(circle, id, user.email)
    } catch (err) {
      setError(err.message || 'Could not delete')
    }
  }

  function handleKey(e) {
    if (e.key === 'Enter' && !e.shiftKey) { e.preventDefault(); send(e) }
  }

  return (
    <div style={{ display: 'flex', flexDirection: 'column', height: '100%' }}>
      {/* Chat header */}
      <div style={{
        display: 'flex', alignItems: 'center', justifyContent: 'space-between',
        padding: '14px 18px', borderBottom: '1px solid var(--line)',
        background: 'var(--white)', borderRadius: '22px 22px 0 0',
      }}>
        <div>
          <strong style={{ fontSize: 16 }}>{circle}</strong>
          <div className="small muted" style={{ marginTop: 2 }}>
            <span style={{ display: 'inline-block', width: 7, height: 7, borderRadius: '50%', background: '#3ee0a2', marginRight: 5, verticalAlign: 'middle' }} />
            Live chat · {messages.length} message{messages.length !== 1 ? 's' : ''}
          </div>
        </div>
        <button className="btn ghost" style={{ padding: '8px 14px', fontSize: 13 }} onClick={onLeave}>
          ← Leave chat
        </button>
      </div>

      {/* Messages */}
      <div style={{
        flex: 1, overflowY: 'auto', padding: '16px 18px',
        display: 'flex', flexDirection: 'column', gap: 12,
        background: 'var(--paper)',
        minHeight: 340, maxHeight: 480,
      }}>
        {messages.length === 0 && (
          <div style={{ textAlign: 'center', padding: '40px 0', color: 'var(--ink-soft)' }}>
            <p style={{ fontSize: 28, marginBottom: 8 }}>💬</p>
            <p className="small muted">No messages yet. Say something.</p>
          </div>
        )}
        {messages.map(m => {
          const isOwn = m.name === user.name
          return (
            <div key={m.id} style={{
              display: 'flex', gap: 10, flexDirection: isOwn ? 'row-reverse' : 'row',
              alignItems: 'flex-end',
            }}>
              {!isOwn && <Avatar name={m.name} size={32} />}
              <div style={{ maxWidth: '70%' }}>
                {!isOwn && (
                  <p className="small muted" style={{ marginBottom: 3, textAlign: 'left' }}>{m.name}</p>
                )}
                <div style={{
                  background: isOwn ? 'var(--signal)' : 'var(--white)',
                  color: isOwn ? '#fff' : 'var(--ink)',
                  borderRadius: isOwn ? '18px 18px 4px 18px' : '18px 18px 18px 4px',
                  padding: '10px 14px',
                  border: isOwn ? 'none' : '1px solid var(--line)',
                  wordBreak: 'break-word',
                  lineHeight: 1.45,
                }}>
                  {m.text}
                </div>
                <div style={{ display: 'flex', alignItems: 'center', gap: 8, marginTop: 3, justifyContent: isOwn ? 'flex-end' : 'flex-start' }}>
                  <span className="small muted" style={{ fontSize: 11 }}>{timeAgo(m.createdAt)}</span>
                  {isOwn && (
                    <button
                      onClick={() => deleteMsg(m.id)}
                      style={{ background: 'none', border: 'none', cursor: 'pointer', fontSize: 11, color: 'var(--ink-soft)', padding: 0 }}
                      title="Delete message"
                    >
                      delete
                    </button>
                  )}
                </div>
              </div>
              {isOwn && <Avatar name={m.name} size={32} />}
            </div>
          )
        })}
        <div ref={bottomRef} />
      </div>

      {/* Input */}
      <form onSubmit={send} style={{
        display: 'flex', gap: 10, padding: '12px 14px',
        borderTop: '1px solid var(--line)', background: 'var(--white)',
        borderRadius: '0 0 22px 22px', alignItems: 'flex-end',
      }}>
        <textarea
          ref={inputRef}
          value={text}
          onChange={e => setText(e.target.value)}
          onKeyDown={handleKey}
          placeholder="Type a message… (Enter to send, Shift+Enter for new line)"
          rows={1}
          style={{
            flex: 1, resize: 'none', border: '1px solid var(--line-strong)',
            borderRadius: 14, padding: '10px 14px', fontSize: 15,
            background: 'var(--paper)', minHeight: 44, maxHeight: 120,
            fontFamily: 'inherit', lineHeight: 1.4,
          }}
        />
        <button
          type="submit"
          className="btn signal"
          disabled={sending || !text.trim()}
          style={{ padding: '10px 20px', flexShrink: 0 }}
        >
          {sending ? '…' : 'Send'}
        </button>
      </form>
      {error && <p className="err" style={{ padding: '6px 14px', fontSize: 13 }}>{error}</p>}
    </div>
  )
}

// ── Main page ─────────────────────────────────────────────────────────────────
export default function Community() {
  const [circles, setCircles] = useState([])
  const [counts, setCounts] = useState({})
  const [members, setMembers] = useState([])
  const [pageLoading, setPageLoading] = useState(true)

  // join form state
  const [form, setForm] = useState({ name: '', email: '', circle: '' })
  const [joining, setJoining] = useState(false)
  const [joinError, setJoinError] = useState('')

  // chat state — once user is in a circle they can open the chat
  const [user, setUser] = useState(null)       // { name, email, circle }
  const [chatCircle, setChatCircle] = useState(null) // which circle chat is open

  function loadAll() {
    return Promise.all([api.circles(), api.communityCounts(), api.communityMembers()])
      .then(([c, cnt, m]) => {
        setCircles(c)
        setCounts(cnt)
        setMembers(m)
        if (c.length && !form.circle) setForm(f => ({ ...f, circle: c[0].name }))
      })
  }

  useEffect(() => {
    loadAll().catch(() => {}).finally(() => setPageLoading(false))
  }, [])

  async function join(e) {
    e.preventDefault()
    setJoining(true); setJoinError('')
    try {
      await api.community(form)
      const u = { name: form.name, email: form.email, circle: form.circle }
      setUser(u)
      setChatCircle(form.circle)
      await loadAll()
    } catch (err) {
      if (err.message === 'Already joined this circle') {
        // let them in anyway — they already joined
        const u = { name: form.name, email: form.email, circle: form.circle }
        setUser(u)
        setChatCircle(form.circle)
      } else {
        setJoinError(err.message || 'Something went wrong.')
      }
    } finally { setJoining(false) }
  }

  const totalMembers = Object.values(counts).reduce((a, b) => a + b, 0)

  // ── Chat view ───────────────────────────────────────────────────────────────
  if (user && chatCircle) {
    return (
      <main className="wrap" style={{ paddingBottom: 80 }}>
        <header className="page-hero" style={{ paddingBottom: 20 }}>
          <p className="eyebrow">Community · {chatCircle}</p>
          <h1 style={{ fontSize: 'clamp(32px, 5vw, 56px)', margin: '8px 0 0' }}>
            Chat room
          </h1>
          <p className="small muted" style={{ marginTop: 6 }}>
            Chatting as <strong>{user.name}</strong> · {counts[chatCircle] || 0} member{(counts[chatCircle] || 0) !== 1 ? 's' : ''} in this circle
          </p>
        </header>

        {/* other circles you can switch to */}
        {circles.length > 1 && (
          <div style={{ display: 'flex', gap: 8, flexWrap: 'wrap', marginBottom: 16 }}>
            {circles.map(c => (
              <button
                key={c.name}
                className={`chip ${chatCircle === c.name ? 'on' : ''}`}
                onClick={() => setChatCircle(c.name)}
              >
                {c.name} <span style={{ opacity: 0.6, marginLeft: 4 }}>{counts[c.name] || 0}</span>
              </button>
            ))}
          </div>
        )}

        {/* chat window */}
        <div style={{
          border: '1px solid var(--line)',
          borderRadius: 'var(--radius)',
          overflow: 'hidden',
          boxShadow: 'var(--shadow)',
        }}>
          <ChatRoom
            key={chatCircle}
            circle={chatCircle}
            user={user}
            onLeave={() => { setUser(null); setChatCircle(null) }}
          />
        </div>

        {/* members in this circle */}
        <div style={{ marginTop: 24 }}>
          <h3 style={{ marginBottom: 12 }}>
            Members in {chatCircle} ({counts[chatCircle] || 0})
          </h3>
          <div style={{ display: 'flex', flexWrap: 'wrap', gap: 10 }}>
            {members.filter(m => m.circle === chatCircle).map((m, i) => (
              <div key={i} style={{
                display: 'flex', alignItems: 'center', gap: 8,
                background: 'var(--white)', border: '1px solid var(--line)',
                borderRadius: 999, padding: '6px 12px 6px 8px',
              }}>
                <Avatar name={m.name} size={26} />
                <span style={{ fontSize: 14, fontWeight: 500 }}>{m.name}</span>
              </div>
            ))}
          </div>
        </div>
      </main>
    )
  }

  // ── Default view ────────────────────────────────────────────────────────────
  return (
    <main className="wrap" style={{ paddingBottom: 80 }}>
      <header className="page-hero">
        <p className="eyebrow">Community</p>
        <h1 style={{ fontSize: 'clamp(42px, 6vw, 72px)', margin: '10px 0' }}>
          A room that stays open after the cohort.
        </h1>
        <p className="lede">
          Join a circle, then chat live with every member in it.
        </p>
        {!pageLoading && totalMembers > 0 && (
          <p className="small muted" style={{ marginTop: 10 }}>
            <strong>{totalMembers}</strong> {totalMembers === 1 ? 'member' : 'members'} across all circles
          </p>
        )}
      </header>

      {/* Circle cards */}
      {pageLoading
        ? <p className="muted">Loading circles…</p>
        : (
          <div className="grid-2">
            {circles.map(c => {
              const count = counts[c.name] || 0
              return (
                <article key={c.name} className="card">
                  <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', gap: 8 }}>
                    <p className="small muted">{c.when}</p>
                    <span style={{
                      background: 'var(--paper-2)', borderRadius: 999,
                      padding: '2px 10px', fontSize: 12, fontWeight: 700, whiteSpace: 'nowrap',
                    }}>
                      {count} {count === 1 ? 'member' : 'members'}
                    </span>
                  </div>
                  <h3 style={{ margin: '8px 0 4px' }}>{c.name}</h3>
                  <p>{c.detail}</p>
                  <button
                    className="btn"
                    style={{ marginTop: 14, width: '100%' }}
                    onClick={() => setForm(f => ({ ...f, circle: c.name }))}
                  >
                    Join &amp; chat →
                  </button>
                </article>
              )
            })}
          </div>
        )
      }

      {/* Join form */}
      <form className="card" style={{ marginTop: 28, maxWidth: 560 }} onSubmit={join}>
        <h3>Join a circle to chat</h3>
        <p className="small muted" style={{ marginBottom: 14 }}>
          Enter your details once. After joining you go straight into the live chat room.
        </p>
        <label className="field">
          <span>Your name</span>
          <input
            value={form.name}
            onChange={e => setForm(f => ({ ...f, name: e.target.value }))}
            required placeholder="Ada Obi"
          />
        </label>
        <label className="field">
          <span>Email</span>
          <input
            type="email"
            value={form.email}
            onChange={e => setForm(f => ({ ...f, email: e.target.value }))}
            required placeholder="you@domain.com"
          />
        </label>
        <label className="field">
          <span>Circle</span>
          <select value={form.circle} onChange={e => setForm(f => ({ ...f, circle: e.target.value }))}>
            {circles.map(c => <option key={c.name}>{c.name}</option>)}
          </select>
        </label>
        <button className="btn signal" type="submit" disabled={joining} style={{ width: '100%', marginTop: 4 }}>
          {joining ? 'Joining…' : 'Join circle & open chat'}
        </button>
        {joinError && <p className="err" style={{ marginTop: 10 }}>{joinError}</p>}
        <p className="small muted" style={{ marginTop: 12 }}>
          Already a member? Enter the same email you joined with and click Join — you will go straight to chat.
        </p>
        <p className="small muted">
          Already admitted to a cohort? <Link to="/apply">Your cohort channel opens after acceptance.</Link>
        </p>
      </form>

      {/* Recent members */}
      {members.length > 0 && (
        <section style={{ padding: '28px 0 0' }}>
          <h3 style={{ marginBottom: 14 }}>Recent members</h3>
          <div style={{ display: 'grid', gap: 8 }}>
            {members.slice().reverse().slice(0, 8).map((m, i) => (
              <div key={i} className="card" style={{
                padding: '10px 16px', display: 'flex',
                justifyContent: 'space-between', alignItems: 'center', gap: 12,
              }}>
                <div style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
                  <Avatar name={m.name} size={34} />
                  <div>
                    <strong style={{ fontSize: 14 }}>{m.name}</strong>
                    <div className="small muted">{m.circle}</div>
                  </div>
                </div>
                <span className="small muted">{timeAgo(m.joinedAt)}</span>
              </div>
            ))}
          </div>
        </section>
      )}
    </main>
  )
}
