export const COHORT_DEADLINE = new Date('2027-01-15T23:59:00+01:00')

export const naira = (n) =>
  new Intl.NumberFormat('en-NG', {
    style: 'currency',
    currency: 'NGN',
    maximumFractionDigits: 0,
  }).format(n)

export const tracks = ['All', 'Business', 'Creative', 'Data', 'Technology']

export const programs = [
  {
    slug: 'growth-marketing',
    title: 'Growth Marketing',
    track: 'Business',
    format: 'Live cohort',
    weeks: 8,
    level: 'Starter friendly',
    hours: '8–10 hrs / week',
    price: 185000,
    seats: 22,
    next: 'Cohort 12 · 20 Jan 2027',
    blurb:
      'Build campaigns that can be measured. Search, paid media, lifecycle email, and an AI-assisted content system you can run for a real brief.',
    outcomes: [
      'A 90-day growth plan for a live or simulated brand',
      'Campaign dashboards a hiring manager can read in five minutes',
      'Portfolio: audit, channel test, and a written readout',
    ],
    tools: ['GA4', 'Meta Ads', 'Search Console', 'Notion', 'Looker Studio'],
    syllabus: [
      { phase: '01', title: 'Audience & offer', detail: 'Positioning, jobs-to-be-done, and a message that survives a skeptical buyer.' },
      { phase: '02', title: 'Acquisition', detail: 'Search intent, paid structure, creative testing, and budget without waste.' },
      { phase: '03', title: 'Retention', detail: 'Lifecycle email, onboarding, and the metrics that show a channel is actually working.' },
      { phase: '04', title: 'Capstone readout', detail: 'Ship a campaign, defend the numbers, and practice the interview story.' },
    ],
  },
  {
    slug: 'revenue-partnerships',
    title: 'Revenue & Partnerships',
    track: 'Business',
    format: 'Live cohort',
    weeks: 8,
    level: 'Some experience',
    hours: '8 hrs / week',
    price: 195000,
    seats: 16,
    next: 'Cohort 12 · 20 Jan 2027',
    blurb:
      'Learn how companies actually grow accounts: pipeline math, discovery calls, proposals, and partnerships that are more than a logo slide.',
    outcomes: [
      'A pipeline model and a discovery script you have pressure-tested',
      'One partnership memo with a clear give / get',
      'A mock quarter plan a sales lead would recognize',
    ],
    tools: ['HubSpot', 'LinkedIn', 'Sheets', 'Loom'],
    syllabus: [
      { phase: '01', title: 'The math', detail: 'Targets, conversion rates, and why activity without a model is just busyness.' },
      { phase: '02', title: 'Conversations', detail: 'Discovery, objection handling, and writing proposals people finish.' },
      { phase: '03', title: 'Partnerships', detail: 'Who to approach, how to structure a pilot, and how to keep it alive.' },
      { phase: '04', title: 'Quarter plan', detail: 'Present a 90-day revenue plan and take live feedback from a mentor.' },
    ],
  },
  {
    slug: 'social-systems',
    title: 'Social Systems',
    track: 'Creative',
    format: 'Live cohort',
    weeks: 6,
    level: 'Starter friendly',
    hours: '7 hrs / week',
    price: 145000,
    seats: 28,
    next: 'Cohort 12 · 27 Jan 2027',
    blurb:
      'Stop posting and start operating a channel. Voice, content systems, community replies, and a weekly scorecard that is not vanity.',
    outcomes: [
      'A 30-day content system with pillars, formats, and a cadence',
      'Community guidelines and a response playbook',
      'An analytics readout tied to a business goal',
    ],
    tools: ['Later', 'CapCut', 'Meta Business', 'Sheets'],
    syllabus: [
      { phase: '01', title: 'Voice', detail: 'Brand language, audience tension, and formats worth repeating.' },
      { phase: '02', title: 'System', detail: 'Batching, hooks, and a calendar you can run beside a full-time job.' },
      { phase: '03', title: 'Community', detail: 'Replies, moderation, and turning comments into product signal.' },
      { phase: '04', title: 'Scorecard', detail: 'Which numbers matter, and a critique session on your live or sample channel.' },
    ],
  },
  {
    slug: 'remote-operations',
    title: 'Remote Operations',
    track: 'Business',
    format: 'Live cohort',
    weeks: 6,
    level: 'Starter friendly',
    hours: '7 hrs / week',
    price: 135000,
    seats: 30,
    next: 'Cohort 12 · 27 Jan 2027',
    blurb:
      'The modern operator track: calendars, inboxes, SOPs, client communication, and the quiet systems that make a founder trust you.',
    outcomes: [
      'An operating stack you can demo on a screen share',
      'Three SOPs and a weekly executive brief',
      'A client simulation from brief to handoff',
    ],
    tools: ['Google Workspace', 'Notion', 'Slack', 'Calendly', 'Zapier'],
    syllabus: [
      { phase: '01', title: 'The desk', detail: 'Inbox zero that lasts, calendar design, and meeting notes people use.' },
      { phase: '02', title: 'Systems', detail: 'SOPs, checklists, and light automation that does not break.' },
      { phase: '03', title: 'Clients', detail: 'Tone, scope, and how to surface problems before they become fires.' },
      { phase: '04', title: 'Studio week', detail: 'Run a simulated founder week and present the operating brief.' },
    ],
  },
  {
    slug: 'cyber-defense',
    title: 'Cyber Defense',
    track: 'Technology',
    format: 'Live cohort',
    weeks: 10,
    level: 'Some technical comfort',
    hours: '10 hrs / week',
    price: 240000,
    seats: 18,
    next: 'Cohort 12 · 20 Jan 2027',
    blurb:
      'A practical defender path: networks, identity, common attacks, logging, and how to explain risk to someone who does not write code.',
    outcomes: [
      'A home-lab journal and a threat brief',
      'An incident timeline written the way a SOC expects',
      'A security improvement plan for a small company',
    ],
    tools: ['Wireshark', 'Linux', 'TryHackMe-style labs', 'SIEM basics'],
    syllabus: [
      { phase: '01', title: 'Foundations', detail: 'Networks, identity, and the assets that actually get attacked.' },
      { phase: '02', title: 'Offense literacy', detail: 'How common attacks work, so you can recognize them. Labs stay inside legal practice ranges.' },
      { phase: '03', title: 'Detection', detail: 'Logs, alerts, and telling a real incident from noise.' },
      { phase: '04', title: 'Brief the business', detail: 'Write risk in plain language and propose controls a small team can afford.' },
    ],
  },
  {
    slug: 'narrative-copy',
    title: 'Narrative & Copy',
    track: 'Creative',
    format: 'Live cohort',
    weeks: 6,
    level: 'Starter friendly',
    hours: '7 hrs / week',
    price: 140000,
    seats: 24,
    next: 'Cohort 12 · 3 Feb 2027',
    blurb:
      'Writing that moves a reader: landing pages, case studies, SEO pieces, and a voice that still sounds like a person.',
    outcomes: [
      'A portfolio of a landing page, a case study, and a long piece',
      'An editing checklist you can reuse with clients',
      'A critique habit from weekly live rooms',
    ],
    tools: ['Docs', 'Hemingway-style edits', 'Search intent', 'Figma comments'],
    syllabus: [
      { phase: '01', title: 'Attention', detail: 'Hooks, structure, and the job of the first hundred words.' },
      { phase: '02', title: 'Offers', detail: 'Landing pages, emails, and copy that respects the reader.' },
      { phase: '03', title: 'Proof', detail: 'Case studies and stories that use evidence, not adjectives.' },
      { phase: '04', title: 'Desk edit', detail: 'Line editing with mentors and a published portfolio set.' },
    ],
  },
  {
    slug: 'data-fluency',
    title: 'Data Fluency',
    track: 'Data',
    format: 'Live cohort',
    weeks: 8,
    level: 'Starter friendly',
    hours: '8 hrs / week',
    price: 175000,
    seats: 26,
    next: 'Cohort 12 · 20 Jan 2027',
    blurb:
      'Spreadsheets first, then the questions behind them. Cleaning, charts, and a business readout that leads with the decision.',
    outcomes: [
      'A cleaned dataset and a dashboard',
      'Three charts you can defend out loud',
      'A one-page decision memo',
    ],
    tools: ['Excel', 'Google Sheets', 'Power Query basics', 'Looker Studio'],
    syllabus: [
      { phase: '01', title: 'Clean', detail: 'Types, duplicates, lookups, and tables that do not collapse next month.' },
      { phase: '02', title: 'Ask', detail: 'Metrics versus vanity, cohorts, and the question a manager actually has.' },
      { phase: '03', title: 'Show', detail: 'Charts with a point of view, and dashboards that fit one screen.' },
      { phase: '04', title: 'Decide', detail: 'Present a recommendation, the risk, and what you would measure next.' },
    ],
  },
  {
    slug: 'delivery-leadership',
    title: 'Delivery Leadership',
    track: 'Business',
    format: 'Live cohort',
    weeks: 8,
    level: 'Some experience',
    hours: '8 hrs / week',
    price: 190000,
    seats: 20,
    next: 'Cohort 12 · 20 Jan 2027',
    blurb:
      'Run work that ships. Scoping, agile rituals that are not theater, risk, stakeholders, and a calm status that people believe.',
    outcomes: [
      'A project charter and a living plan',
      'A risk log you updated under changing scope',
      'A stakeholder readout and a retro',
    ],
    tools: ['Jira or Linear', 'Miro', 'Slack', 'Sheets'],
    syllabus: [
      { phase: '01', title: 'Scope', detail: 'Charters, outcomes, and the art of saying what is out.' },
      { phase: '02', title: 'Rhythm', detail: 'Planning, standups worth attending, and boards that match reality.' },
      { phase: '03', title: 'Risk & people', detail: 'Dependencies, conflict, and updates that do not hide bad news.' },
      { phase: '04', title: 'Close', detail: 'Ship a simulated launch, run the retro, and write the case.' },
    ],
  },
  {
    slug: 'product-craft',
    title: 'Product Craft',
    track: 'Technology',
    format: 'Live cohort',
    weeks: 10,
    level: 'Some experience',
    hours: '10 hrs / week',
    price: 250000,
    seats: 18,
    next: 'Cohort 12 · 20 Jan 2027',
    blurb:
      'From problem to shipped slice. Discovery, roadmaps, specs, and the politics of getting a team to build the right thing.',
    outcomes: [
      'A discovery dossier with interviews and a problem statement',
      'A roadmap and a spec a designer could start from',
      'Demo day: a product narrative and a tradeoff log',
    ],
    tools: ['FigJam', 'Notion', 'Amplitude concepts', 'Figma'],
    syllabus: [
      { phase: '01', title: 'Problem', detail: 'Interviews, opportunity sizing, and killing weak ideas early.' },
      { phase: '02', title: 'Bet', detail: 'Prioritization, roadmap narrative, and what you will not build.' },
      { phase: '03', title: 'Spec', detail: 'Stories, edge cases, and success metrics written before the build.' },
      { phase: '04', title: 'Demo day', detail: 'Present to mentors playing exec, design, and engineering.' },
    ],
  },
  {
    slug: 'ai-product-lab',
    title: 'AI Product Lab',
    track: 'Technology',
    format: 'Live cohort',
    weeks: 6,
    level: 'Comfortable with tools',
    hours: '8 hrs / week',
    price: 210000,
    seats: 20,
    next: 'Cohort 12 · 3 Feb 2027',
    blurb:
      'Use AI as a product material, not a party trick. Workflow design, evaluation, prompting that is testable, and a small tool you can show.',
    outcomes: [
      'An evaluated workflow with before / after time',
      'A tiny internal tool or assistant with guardrails',
      'A one-page note on risk, data, and what you would not automate',
    ],
    tools: ['Chat models', 'Sheets', 'Make or Zapier', 'a simple web UI'],
    syllabus: [
      { phase: '01', title: 'Jobs', detail: 'Where a model helps, where it invents, and how to write a task worth automating.' },
      { phase: '02', title: 'Eval', detail: 'Golden sets, failure modes, and prompts you can version.' },
      { phase: '03', title: 'Build', detail: 'Wire a narrow assistant into a real workflow with a human still in charge.' },
      { phase: '04', title: 'Show', detail: 'Demo the tool, the eval, and the risks you refused to ignore.' },
    ],
  },
]

export const studioCourses = [
  {
    slug: 'sheets-decisions',
    title: 'Sheets for Decisions',
    track: 'Data',
    hours: 14,
    price: 28000,
    level: 'Starter',
    blurb: 'Lookups, pivots, and a weekly business snapshot you can email on Monday.',
  },
  {
    slug: 'search-basics',
    title: 'Search that Compounds',
    track: 'Business',
    hours: 11,
    price: 24000,
    level: 'Starter',
    blurb: 'Intent, on-page structure, and a content brief process you can repeat.',
  },
  {
    slug: 'offer-writing',
    title: 'Offer Writing',
    track: 'Creative',
    hours: 9,
    price: 22000,
    level: 'Starter',
    blurb: 'Landing pages and emails with a point, an offer, and a next step.',
  },
  {
    slug: 'operator-stack',
    title: 'The Operator Stack',
    track: 'Business',
    hours: 10,
    price: 22000,
    level: 'Starter',
    blurb: 'Notion, calendar design, and SOPs for people supporting a busy team.',
  },
  {
    slug: 'security-literacy',
    title: 'Security Literacy',
    track: 'Technology',
    hours: 12,
    price: 32000,
    level: 'Starter',
    blurb: 'Passwords, phishing, identity, and how to brief a non-technical lead.',
  },
  {
    slug: 'product-notes',
    title: 'Product Notes',
    track: 'Technology',
    hours: 13,
    price: 35000,
    level: 'Intermediate',
    blurb: 'Problem statements, lightweight specs, and tradeoffs you can defend.',
  },
  {
    slug: 'story-dashboards',
    title: 'Story Dashboards',
    track: 'Data',
    hours: 8,
    price: 26000,
    level: 'Intermediate',
    blurb: 'One-screen dashboards that lead with the decision, not the chart count.',
  },
  {
    slug: 'prompt-systems',
    title: 'Prompt Systems',
    track: 'Technology',
    hours: 7,
    price: 30000,
    level: 'Intermediate',
    blurb: 'Reusable prompt patterns, checks, and a log of what the model got wrong.',
  },
]

export const paths = [
  {
    id: 'operator',
    name: 'The Operator',
    kicker: 'Support a team, then run one',
    summary: 'Remote operations, delivery leadership, and enough data to brief a founder without guessing.',
    months: 5,
    roles: ['Executive assistant', 'Operations associate', 'Project coordinator'],
    slugs: ['remote-operations', 'delivery-leadership', 'data-fluency'],
  },
  {
    id: 'growth',
    name: 'The Growth Desk',
    kicker: 'Make attention turn into pipeline',
    summary: 'Campaigns, social systems, and writing that can carry an offer without shouting.',
    months: 5,
    roles: ['Growth associate', 'Content lead', 'Performance marketer'],
    slugs: ['growth-marketing', 'social-systems', 'narrative-copy'],
  },
  {
    id: 'builder',
    name: 'The Builder',
    kicker: 'Ship product with evidence',
    summary: 'Product craft, a data habit, and an AI lab so you can prototype instead of only speculating.',
    months: 6,
    roles: ['Associate PM', 'Product ops', 'AI workflow designer'],
    slugs: ['product-craft', 'data-fluency', 'ai-product-lab'],
  },
  {
    id: 'defender',
    name: 'The Defender',
    kicker: 'Explain risk, then reduce it',
    summary: 'Security literacy into a full cyber cohort, with writing so your brief gets read.',
    months: 4,
    roles: ['SOC analyst (junior)', 'Security associate', 'GRC coordinator'],
    slugs: ['cyber-defense', 'narrative-copy'],
  },
]

export const stories = [
  {
    name: 'Ifeoma Adeyemi',
    role: 'Growth associate · Lagos',
    track: 'Growth Marketing',
    quote:
      'The readout mattered more than the slides. I had to defend a channel test with ugly numbers, and that is the meeting I now run at work.',
    result: 'Moved from freelance posts to an in-house growth seat in eleven weeks.',
  },
  {
    name: 'Kwesi Boateng',
    role: 'Operations · Accra',
    track: 'Remote Operations',
    quote:
      'I stopped being the person who “helps with admin.” I showed a weekly brief and three SOPs. The founder asked me to own onboarding.',
    result: 'First retainer client before demo week ended.',
  },
  {
    name: 'Amina Yusuf',
    role: 'Associate PM · Abuja',
    track: 'Product Craft',
    quote:
      'Demo day was uncomfortable in the useful way. Mentors played engineering and tore up my spec. The second version is the one I still use.',
    result: 'Used the dossier as the work sample in two interviews.',
  },
  {
    name: 'Thabo Ndlovu',
    role: 'Analyst · Johannesburg',
    track: 'Data Fluency',
    quote:
      'I already knew formulas. I did not know how to start with the decision. The memo format changed how my manager reads my work.',
    result: 'Promoted to own the Monday commercial snapshot.',
  },
  {
    name: 'Zainab Kamara',
    role: 'Security associate · Freetown',
    track: 'Cyber Defense',
    quote:
      'The lab was strict about scope, which I respected. What got me hired was the incident write-up a non-technical director could follow.',
    result: 'Junior security seat at a regional fintech.',
  },
  {
    name: 'Chinedu Okafor',
    role: 'Partnerships · Nairobi (remote)',
    track: 'Revenue & Partnerships',
    quote:
      'Pipeline math removed the fog. I could say what “a good month” required before I asked for a call.',
    result: 'Closed a pilot partnership as the capstone, then kept the account.',
  },
]

export const mentors = [
  { name: 'Adaeze Okonkwo', role: 'Growth director', focus: 'Lifecycle & paid', initials: 'AO' },
  { name: 'Malik Diallo', role: 'Product lead', focus: 'Discovery & specs', initials: 'MD' },
  { name: 'Lerato Mokoena', role: 'Data lead', focus: 'Decision memos', initials: 'LM' },
  { name: 'Emeka Nwosu', role: 'Security engineer', focus: 'Detection & briefs', initials: 'EN' },
  { name: 'Fatou Ndiaye', role: 'Revenue coach', focus: 'Pipeline & narrative', initials: 'FN' },
  { name: 'Jonah Mensah', role: 'Studio editor', focus: 'Copy & critique', initials: 'JM' },
]

export const employers = [
  'Harbor Health',
  'Kite Bank',
  'LumenPay',
  'Sable Logistics',
  'Northwind Media',
  'Cedar Retail',
  'Fieldnote',
  'Amber Grid',
]

export const roles = [
  { company: 'LumenPay', title: 'Growth associate', city: 'Lagos / remote', track: 'Growth Marketing' },
  { company: 'Harbor Health', title: 'Operations coordinator', city: 'Nairobi', track: 'Remote Operations' },
  { company: 'Amber Grid', title: 'Junior security analyst', city: 'Remote', track: 'Cyber Defense' },
]

export const values = [
  {
    title: 'Work you can show',
    body: 'Every track ends in an artifact: a memo, a dashboard, a spec, a campaign. Attendance is not the product.',
  },
  {
    title: 'Mentors still in the work',
    body: 'Critique comes from people who run the function this quarter, not from a slide deck frozen in 2019.',
  },
  {
    title: 'Rooms with a standard',
    body: 'Cohorts are capped. You get feedback with your name on it, and you owe the room the same care.',
  },
  {
    title: 'Access with a spine',
    body: 'Payment plans and a scholarship lane exist so money is not the only admissions test. The work standard does not drop.',
  },
]

export const faqs = [
  {
    q: 'How is a cohort different from the Studio?',
    a: 'A cohort is live, dated, and capped, with critique and a capstone. The Studio is self-paced: same craft, your calendar, no live room. Many people start in the Studio, then join a cohort when they want pressure.',
  },
  {
    q: 'What does the week actually look like?',
    a: 'One live class, one lab, and an async critique. Expect 7–10 hours. Recordings stay up for the cohort. Missing live is allowed; disappearing is not.',
  },
  {
    q: 'Can I pay in parts?',
    a: 'Yes. Two or three installments before week four. A scholarship lane covers up to 40% for career-switchers and applicants who write a clear case. Teams can book a private pod.',
  },
  {
    q: 'Do I get a certificate?',
    a: 'You get a completion record and, more useful, a portfolio piece we will help you narrate. We do not treat a PDF as the outcome.',
  },
  {
    q: 'What is the refund window?',
    a: 'Full refund if you withdraw within seven days of the first live session and before submitting the week-two lab. After that, you keep Studio access for the remaining term and the seat is committed.',
  },
  {
    q: 'What do I need to start?',
    a: 'A laptop, a stable connection, and English for live rooms. Cyber and product tracks assume you are comfortable installing tools. We publish a setup list the week you are admitted.',
  },
]

export const questions = [
  {
    id: 'aim',
    prompt: 'What do you want in the next six months?',
    options: [
      { id: 'job', label: 'A first role or a cleaner job story' },
      { id: 'switch', label: 'A switch into a new function' },
      { id: 'client', label: 'Freelance clients I can bill' },
      { id: 'promo', label: 'A promotion where I already work' },
    ],
  },
  {
    id: 'pull',
    prompt: 'Which kind of work pulls you?',
    options: [
      { id: 'words', label: 'Words, offers, and stories' },
      { id: 'numbers', label: 'Numbers and a clear decision' },
      { id: 'people', label: 'People, pipeline, and partnerships' },
      { id: 'systems', label: 'Systems, calendars, and calm ops' },
      { id: 'security', label: 'Risk, systems, and defense' },
      { id: 'product', label: 'Products, specs, and tradeoffs' },
    ],
  },
  {
    id: 'hours',
    prompt: 'How many hours can you protect each week?',
    options: [
      { id: 'light', label: 'About 4 — Studio pace' },
      { id: 'steady', label: '7 to 8 — a short cohort' },
      { id: 'deep', label: '10 or more — a full cohort' },
    ],
  },
  {
    id: 'base',
    prompt: 'Where are you starting?',
    options: [
      { id: 'new', label: 'New to this function' },
      { id: 'some', label: 'I have tried it beside another job' },
      { id: 'working', label: 'I already do this and want a higher standard' },
    ],
  },
  {
    id: 'room',
    prompt: 'What kind of room helps you finish?',
    options: [
      { id: 'live', label: 'Live critique and a date on the calendar' },
      { id: 'solo', label: 'Quiet, self-paced, I will self-manage' },
      { id: 'either', label: 'Either, if the work is real' },
    ],
  },
]

const scoreTable = {
  words: 'narrative-copy',
  numbers: 'data-fluency',
  people: 'revenue-partnerships',
  systems: 'remote-operations',
  security: 'cyber-defense',
  product: 'product-craft',
}

export function recommend(answers) {
  let slug = scoreTable[answers.pull] || 'growth-marketing'
  if (answers.pull === 'words' && answers.aim === 'client') slug = 'social-systems'
  if (answers.pull === 'people' && answers.aim === 'job') slug = 'growth-marketing'
  if (answers.pull === 'product' && answers.base === 'working') slug = 'ai-product-lab'
  if (answers.pull === 'numbers' && answers.base === 'working') slug = 'data-fluency'
  if (answers.hours === 'light' || answers.room === 'solo') {
    const studio = studioCourses.find((c) => c.track === programs.find((p) => p.slug === slug)?.track) || studioCourses[0]
    return { kind: 'studio', slug: studio.slug, programSlug: slug }
  }
  return { kind: 'cohort', slug, programSlug: slug }
}

export function findProgram(slug) {
  return programs.find((p) => p.slug === slug)
}

export function findStudio(slug) {
  return studioCourses.find((c) => c.slug === slug)
}
