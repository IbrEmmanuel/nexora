const BASE = typeof window !== 'undefined' && window.location.hostname !== '127.0.0.1' && window.location.hostname !== 'localhost'
  ? '/api'
  : 'http://127.0.0.1:3001/api'

async function get(path) {
  const res = await fetch(`${BASE}${path}`)
  if (!res.ok) throw new Error(`${res.status} ${path}`)
  return res.json()
}

async function post(path, body) {
  const res = await fetch(`${BASE}${path}`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(body),
  })
  const data = await res.json()
  if (!res.ok) throw new Error(data.error || 'Request failed')
  return data
}

export const api = {
  // static data
  programs:    () => get('/programs'),
  program:     (slug) => get(`/programs/${slug}`),
  studio:      () => get('/studio'),
  studioItem:  (slug) => get(`/studio/${slug}`),
  paths:       () => get('/paths'),
  stories:     () => get('/stories'),
  storiesWall: () => get('/stories/community'),
  storiesStats: () => get('/stories/stats'),
  storySubmit:  (body) => post('/stories', body),
  mentors:     () => get('/mentors'),
  employers:   () => get('/employers'),
  roles:       () => get('/roles'),
  stats:       () => get('/stats'),
  homeStats:   () => get('/home-stats'),
  values:      () => get('/values'),
  faqs:        () => get('/faqs'),
  tracks:      () => get('/tracks'),
  circles:        () => get('/circles'),
  communityMembers: (circle) => get(`/community/members${circle ? `?circle=${encodeURIComponent(circle)}` : ''}`),
  communityCounts:  () => get('/community/counts'),
  presenceBeat:     (body) => post('/community/presence', body),
  presenceList:     (circle) => get(`/community/presence${circle ? `?circle=${encodeURIComponent(circle)}` : ''}`),
  policy:      () => get('/policy'),
  cohortInfo:  () => get('/cohort-info'),
  questions:   () => get('/questions'),
  recommend:   (answers) => post('/recommend', { answers }),
  // programs + courses extended
  programSeats:    (slug) => get(`/programs/${slug}/seats`),
  programReviews:  (slug) => get(`/reviews/${slug}`),
  programReview:   (slug, body) => post(`/reviews/${slug}`, body),
  programQA:       (slug) => get(`/programs/${slug}/questions`),
  programAskQ:     (slug, body) => post(`/programs/${slug}/questions`, body),
  programWaitlist: (slug, body) => post(`/programs/${slug}/waitlist`, body),
  programWaitlistCount: (slug) => get(`/programs/${slug}/waitlist/count`),
  programRelated:  (slug) => get(`/programs/${slug}/related`),
  studioRelated:   (slug) => get(`/studio/${slug}/related`),
  studioReviews:   (slug) => get(`/reviews/${slug}`),
  studioReview:    (slug, body) => post(`/reviews/${slug}`, body),
  studioProgress:  (slug, email) => get(`/studio/${slug}/progress?email=${encodeURIComponent(email)}`),
  studioMarkDone:  (slug, body) => post(`/studio/${slug}/progress`, body),
  chatMessages: (circle) => get(`/chat/${encodeURIComponent(circle)}/messages`),
  chatSend:     (circle, body) => post(`/chat/${encodeURIComponent(circle)}/messages`, body),
  chatDelete:   (circle, id, email) => {
    return fetch(`${BASE}/chat/${encodeURIComponent(circle)}/messages/${id}`, {
      method: 'DELETE',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ email }),
    }).then(r => r.json())
  },
  // forms
  apply:       (body) => post('/applications', body),
  contact:     (body) => post('/contact', body),
  newsletter:  (body) => post('/newsletter', body),
  community:   (body) => post('/community', body),
  assess:      (body) => post('/assessments', body),
  assessmentStats:  () => get('/assessments/stats'),
  assessmentResult: (email) => get(`/assessments/result?email=${encodeURIComponent(email)}`),
}

export const naira = (n) =>
  new Intl.NumberFormat('en-NG', { style: 'currency', currency: 'NGN', maximumFractionDigits: 0 }).format(n)
