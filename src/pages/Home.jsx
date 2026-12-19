import { useEffect, useState } from 'react'
import { Link } from 'react-router-dom'
import { api, naira } from '../api.js'

export default function Home() {
  const [programs, setPrograms] = useState([])
  const [paths, setPaths] = useState([])
  const [stories, setStories] = useState([])
  const [employers, setEmployers] = useState([])
  const [faqs, setFaqs] = useState([])
  const [homeStats, setHomeStats] = useState([])
  const [cohort, setCohort] = useState(null)
  const [pathId, setPathId] = useState(null)
  const [story, setStory] = useState(0)

  useEffect(() => {
    api.programs().then(d => setPrograms(d)).catch(() => {})
    api.paths().then(d => { setPaths(d); setPathId(d[0]?.id) }).catch(() => {})
    api.stories().then(setStories).catch(() => {})
    api.employers().then(setEmployers).catch(() => {})
    api.faqs().then(setFaqs).catch(() => {})
    api.homeStats().then(setHomeStats).catch(() => {})
    api.cohortInfo().then(setCohort).catch(() => {})
  }, [])

  const path = paths.find(p => p.id === pathId)
  const active = stories[story]
  const featured = programs.slice(0, 6)

  return (
    <main>
      {/* Hero */}
      <div className="wrap hero">
        <div>
          <p className="eyebrow">Future-ready skills · African operators</p>
          <h1 style={{ margin: '14px 0 16px' }}>Skills that <span>hire you</span> back.</h1>
          <p className="lede">Nexora trains people for work that is already hiring: growth, product, data, operations, writing, and defense. Live cohorts when you want a room. A studio when you want the craft on your own clock.</p>
          <div className="hero-actions">
            <Link className="btn signal" to="/assess">Take the 2-minute assessment</Link>
            <Link className="btn ghost" to="/programs">Browse cohorts</Link>
          </div>
          <div className="hero-meta">
            <div><b>12.4k</b> learners through the rooms</div>
            <div><b>11</b> countries on the roster</div>
            <div><b>4.8</b> mentor critique score</div>
          </div>
        </div>
        {cohort && (
          <aside className="panel" aria-label="Cohort snapshot">
            <div className="panel-top">
              <span className="pill"><span className="live-dot" /> {cohort.name}</span>
              <span className="small">Seats moving</span>
            </div>
            <h3>{cohort.featured.title} is 68% full.</h3>
            <p className="small" style={{ opacity: 0.75, position: 'relative', zIndex: 1 }}>
              Next live room opens 20 January. Lab on Wednesday. Critique before the weekend.
            </p>
            <div className="bar" aria-hidden="true"><span /></div>
            <div className="panel-grid">
              <div className="mini"><b>{cohort.featured.weeks} wks</b><span>Live + capstone</span></div>
              <div className="mini"><b>{naira(cohort.featured.price)}</b><span>or 3 installments</span></div>
              <div className="mini"><b>{cohort.featured.seats}</b><span>seats in this track</span></div>
              <div className="mini"><b>40%</b><span>scholarship lane</span></div>
            </div>
            <Link className="btn light full" to={`/programs/${cohort.featured.slug}`} style={{ marginTop: 16, position: 'relative', zIndex: 1 }}>
              View this cohort
            </Link>
          </aside>
        )}
      </div>

      {/* Marquee */}
      {employers.length > 0 && (
        <div className="marquee" aria-hidden="true">
          <div className="marquee-track">
            {[...employers, ...employers].map((name, i) => <span key={name + i}>{name}</span>)}
          </div>
        </div>
      )}

      {/* Method */}
      <section>
        <div className="wrap">
          <div className="section-head">
            <div>
              <p className="kicker">01 — The room</p>
              <h2>Education with a finish line.</h2>
            </div>
            <p className="lede">Most course sites sell hours. Nexora sells an artifact a stranger can judge, plus the critique that makes it honest.</p>
          </div>
          <div className="bento">
            <article className="card dark">
              <p className="eyebrow">Method</p>
              <h3 style={{ fontSize: 40, margin: '12px 0' }}>Learn it. Ship it. Defend it.</h3>
              <div className="method-list">
                <div><strong>01</strong><div><strong>Practical brief</strong><span className="small">Every week starts from a job someone is paid to do.</span></div></div>
                <div><strong>02</strong><div><strong>Live critique</strong><span className="small">Mentors still in the work mark your name, not a quiz score.</span></div></div>
                <div><strong>03</strong><div><strong>Portfolio readout</strong><span className="small">You leave with a piece and the sentence that explains it.</span></div></div>
              </div>
            </article>
            <div className="stack">
              <article className="card mint">
                <h3>Two speeds</h3>
                <p>Cohorts if you finish under a date. Studio if you need nights and weekends without a live room.</p>
                <Link to="/studio">Open the Studio →</Link>
              </article>
              <article className="card signal">
                <h3>A map, not a menu</h3>
                <p>The assessment takes two minutes and points at one track. You can ignore it. Most people do not.</p>
                <Link to="/assess">Start the assessment →</Link>
              </article>
            </div>
          </div>
        </div>
      </section>

      {/* Programs */}
      {featured.length > 0 && (
        <section style={{ paddingTop: 0 }}>
          <div className="wrap">
            <div className="section-head">
              <div>
                <p className="kicker">02 — Cohorts</p>
                <h2>Ten tracks. One standard.</h2>
              </div>
              <Link className="btn ghost" to="/programs">All programs</Link>
            </div>
            <div className="grid-3">
              {featured.map(p => (
                <Link key={p.slug} to={`/programs/${p.slug}`} className="card program">
                  <span className="tag">{p.track} · {p.weeks} weeks</span>
                  <h3>{p.title}</h3>
                  <p>{p.blurb}</p>
                  <div className="meta-row">
                    <span>{naira(p.price)}</span>
                    <span>{p.seats} seats</span>
                  </div>
                </Link>
              ))}
            </div>
          </div>
        </section>
      )}

      {/* Paths */}
      {paths.length > 0 && path && (
        <section style={{ paddingTop: 10 }}>
          <div className="wrap">
            <div className="section-head">
              <div>
                <p className="kicker">03 — Paths</p>
                <h2>Stack a career, not a random course.</h2>
              </div>
            </div>
            <div className="path-switch" role="tablist" aria-label="Career paths">
              {paths.map(p => (
                <button key={p.id} className={`chip ${path.id === p.id ? 'on' : ''}`} onClick={() => setPathId(p.id)} role="tab" aria-selected={path.id === p.id}>
                  {p.name}
                </button>
              ))}
            </div>
            <div className="path-layout">
              <article className="card">
                <p className="eyebrow">{path.kicker}</p>
                <h3 style={{ fontSize: 36, margin: '10px 0' }}>{path.name}</h3>
                <p>{path.summary}</p>
                <p className="small muted">About {path.months} months · roles such as {path.roles.join(', ')}</p>
                <Link className="btn" to="/paths">See how paths work</Link>
              </article>
              <article className="card">
                <div className="step-line">
                  {path.slugs.map((slug, i) => {
                    const prog = programs.find(x => x.slug === slug)
                    return prog ? (
                      <Link key={slug} to={`/programs/${slug}`} className="step">
                        <b>0{i + 1}</b>
                        <span>{prog.title}</span>
                        <span className="small muted">{prog.weeks} wks</span>
                      </Link>
                    ) : null
                  })}
                </div>
              </article>
            </div>
          </div>
        </section>
      )}

      {/* Stats */}
      {homeStats.length > 0 && (
        <section>
          <div className="wrap">
            <div className="stats">
              {homeStats.map(s => (
                <article key={s.value} className="card stat">
                  <b>{s.value}</b>
                  <p className="small muted">{s.label}</p>
                </article>
              ))}
            </div>
          </div>
        </section>
      )}

      {/* Stories */}
      {stories.length > 0 && active && (
        <section style={{ paddingTop: 10 }}>
          <div className="wrap stories">
            <article className="card">
              <p className="kicker">{active.track}</p>
              <p className="quote">"{active.quote}"</p>
              <p><strong>{active.name}</strong> · {active.role}</p>
              <p className="notice">{active.result}</p>
            </article>
            <div className="story-list card" role="tablist" aria-label="Scholar stories">
              {stories.map((s, i) => (
                <button key={s.name} className={i === story ? 'on' : ''} onClick={() => setStory(i)} role="tab" aria-selected={i === story}>
                  <strong>{s.name}</strong>
                  <div className="small muted">{s.track}</div>
                </button>
              ))}
            </div>
          </div>
        </section>
      )}

      {/* FAQs */}
      {faqs.length > 0 && (
        <section style={{ paddingTop: 0 }}>
          <div className="wrap">
            <div className="grid-2">
              <div>
                <p className="kicker">04 — Questions</p>
                <h2>Before you pay.</h2>
              </div>
              <div className="faq">
                {faqs.map(item => (
                  <details key={item.q}>
                    <summary>{item.q}</summary>
                    <p>{item.a}</p>
                  </details>
                ))}
              </div>
            </div>
          </div>
        </section>
      )}

      {/* CTA band */}
      <section style={{ paddingTop: 10 }}>
        <div className="wrap">
          <div className="band">
            <div>
              <h2>Bring a Tuesday you can defend.</h2>
              <p>Cohort 12 is open. If you are unsure which room, the assessment is shorter than a commute.</p>
            </div>
            <div style={{ display: 'flex', gap: 10, flexWrap: 'wrap' }}>
              <Link className="btn signal" to="/apply">Apply for Cohort 12</Link>
              <Link className="btn light" to="/assess">Find my track</Link>
            </div>
          </div>
        </div>
      </section>
    </main>
  )
}
