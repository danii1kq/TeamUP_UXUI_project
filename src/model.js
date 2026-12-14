export const events = [
  {
    id: 'pitch',
    name: 'PITCH UP',
    title: 'Republican Startup Battle',
    date: '11-18 DEC 2026',
    type: 'Pitch Up',
    city: 'Online',
    org: 'Pitch Up',
    description: 'Pitch your startup idea on your own or with a team.',
  },
  {
    id: 'youth',
    name: 'YouthEra Hackathon 2026',
    title: 'YouthEra Hackathon 2026',
    date: '12-19 DEC 2026',
    type: 'Hackathon',
    city: 'Karaganda',
    org: 'Youth Pitch Hub',
    description:
      'Join a team in Karaganda and build a hackathon project together.',
  },
  {
    id: 'cad',
    name: 'CADATHON 2026',
    title: 'CADATHON International 2026',
    date: '19-20 DEC 2026',
    type: 'Solo CAD',
    city: 'Online',
    org: 'Delta.ftc',
    description:
      'Design a CAD model online. This is an individual event, so you don’t need a team.',
    solo: true,
  },
]
export const eventFor = (id) => events.find((e) => e.id === id)
export const tags = (text) => [
  ...new Set(
    text
      .split(',')
      .map((v) => v.trim())
      .filter(Boolean),
  ),
]
export const initials = (name) =>
  name
    .trim()
    .split(/\s+/)
    .slice(0, 2)
    .map((word) => word[0])
    .join('')
    .toUpperCase()
export const blankFilters = { query: '', event: '', role: '', stack: '' }
const person = (name, city, headline, skills, bio, link = '') => ({
  name,
  city: city + ', Kazakhstan',
  headline,
  skills: tags(skills),
  bio,
  link,
})
export const captain = person(
  'Dimash K.',
  'Astana',
  'Product builder',
  'React,Node.js,Product design',
  'I build small tools for student communities. Our team starts with a working demo and tests it with classmates.',
)
export const participant = person(
  'Aigerim S.',
  'Almaty',
  'Frontend developer',
  'React,TypeScript,Tailwind',
  'I built a campus app at a previous hackathon. I like working with designers to turn prototypes into accessible interfaces.',
)
export const role = (
  name,
  skills = '',
  work = '',
  level = 'Any',
  spots = 1,
) => ({ name, skills: tags(skills), work, level, spots })
const frontend = 'Frontend developer',
  design = 'UI/UX designer'
export const sample = {
  managed: true,
  id: 'qazaq',
  name: 'Qazaq Coders',
  event: 'youth',
  about:
    'A campus calendar for students to find lectures, club meetups and events across Almaty.',
  roles: [
    role(
      frontend,
      'React,TypeScript',
      'Build the event feed and connect it to the calendar.',
      'Middle',
      2,
    ),
    role(
      design,
      'Figma,Prototyping',
      'Design the event cards and test the sign-up flow.',
      'Junior',
    ),
  ],
  stack: ['React', 'Node.js'],
  owner: captain,
}
export const emptyListing = (defaultEvent = '') => ({
  ...sample,
  id: '',
  name: '',
  event: defaultEvent,
  about: '',
})
const seedTeams = [
  sample,
  {
    id: 'orbit',
    name: 'Orbit Labs',
    event: 'pitch',
    about:
      'A map of accessible places in Astana, with step-free routes and entrance details.',
    roles: [
      role(
        design,
        'Figma,User research',
        'Test the route planner with wheelchair users.',
        'Junior',
      ),
      role(
        frontend,
        'React,Mapbox',
        'Display accessible routes on a map.',
        'Middle',
      ),
    ],
    stack: ['React', 'Mapbox', 'Node.js'],
    owner: person(
      'Aruzhan M.',
      'Astana',
      'Product designer',
      'Figma,Research',
      'I work with local communities on inclusive city experiences.',
    ),
  },
  {
    id: 'qadam',
    name: 'Qadam AI',
    event: 'youth',
    about:
      'A multilingual assistant that explains public services in clear, everyday language.',
    roles: [
      role(
        'ML engineer',
        'Python,NLP',
        'Evaluate answers against bilingual examples.',
        'Middle',
      ),
      role(
        'Backend developer',
        'FastAPI,PostgreSQL',
        'Connect the assistant to the API.',
        'Junior',
      ),
    ],
    stack: ['Python', 'FastAPI', 'PostgreSQL'],
    owner: person(
      'Nursultan A.',
      'Almaty',
      'ML engineer',
      'Python,NLP,FastAPI',
      'I build language tools for everyday problems. We test ideas with real questions.',
    ),
  },
  {
    id: 'green',
    name: 'GreenByte',
    event: 'pitch',
    about:
      'An interactive dashboard that makes air quality trends easy to explore by district.',
    roles: [
      role(
        'Data analyst',
        'Python,Data visualization',
        'Clean air quality readings and compare districts.',
        'Junior',
        2,
      ),
      role(frontend, 'React,D3.js', 'Plot changes in air quality over time.'),
    ],
    stack: ['Python', 'React', 'D3.js'],
    owner: person(
      'Mira K.',
      'Shymkent',
      'Data analyst',
      'Python,D3.js,Data analysis',
      'I turn open climate data into stories people can use.',
    ),
  },
]
export const storageKey = 'teamup.demo.v1'
export const defaultSettings = {
  showLocation: true,
  showSkills: true,
  defaultEvent: '',
}
export function publicCaptain(data, team) {
  if (team && !team.managed) return team.owner
  const { captain } = data.profiles
  return {
    ...captain,
    city: data.settings.showLocation ? captain.city : '',
    skills: data.settings.showSkills ? captain.skills : [],
  }
}
export function initialData() {
  return {
    teams: seedTeams,
    settings: { ...defaultSettings },
    profiles: { captain, participant },
    signedIn: false,
    draft: null,
    applications: [
      {
        id: 'demo1',
        team: 'qazaq',
        role: design,
        status: 'Pending',
        profile: person(
          'Daniyar K.',
          'Astana',
          design,
          'Figma,Prototyping,User research',
          'I like designing mobile onboarding flows.',
        ),
        message:
          'I can design the key screens and run the first usability test.',
      },
      {
        id: 'demo2',
        team: 'qazaq',
        role: frontend,
        status: 'Pending',
        profile: person(
          'Timur B.',
          'Almaty',
          frontend,
          'Vue,Node.js,React',
          'I mentor junior developers and build accessible web apps.',
        ),
        message: 'Happy to help with the architecture and review code.',
      },
    ],
  }
}
export const filled = (apps, id, name) =>
  apps.filter(
    (a) => a.team === id && a.role === name && a.status === 'Accepted',
  ).length
export const remaining = (team, apps) =>
  team.roles
    .map((r) => ({ ...r, spots: r.spots - filled(apps, team.id, r.name) }))
    .filter((r) => r.spots > 0)
export const total = (roles) => roles.reduce((sum, r) => sum + r.spots, 0)
export const spotText = (n) => n + ' open spot' + (n === 1 ? '' : 's')
export function matches(t, f, apps) {
  const roles = remaining(t, apps),
    event = eventFor(t.event)
  const haystack = [
    t.name,
    t.about,
    event.name,
    event.title,
    ...t.stack,
    ...roles.flatMap((r) => [r.name, ...r.skills]),
  ]
    .join(' ')
    .toLowerCase()
  return (
    roles.length > 0 &&
    haystack.includes(f.query.trim().toLowerCase()) &&
    (!f.event || t.event === f.event) &&
    (!f.role || roles.some((r) => r.name === f.role)) &&
    (!f.stack || t.stack.includes(f.stack))
  )
}
export function errorsFor(t, apps = []) {
  const errors = {}
  if (!t.name.trim()) errors.name = 'Enter a team name.'
  if (!events.some((e) => e.id === t.event && !e.solo))
    errors.event = 'Select a team event.'
  if (!t.about.trim()) errors.about = 'Describe what your team is building.'
  if (!t.roles.length) errors.roles = 'Add at least one open role.'
  for (const r of t.roles) {
    if (!r.skills.length)
      errors['skill:' + r.name] = 'Add at least one skill for ' + r.name + '.'
    if (
      !Number.isInteger(r.spots) ||
      r.spots < 1 ||
      r.spots < filled(apps, t.id, r.name)
    )
      errors['skill:' + r.name] =
        'Keep at least one spot and enough places for accepted applicants.'
  }
  return errors
}
export function apply(data, teamId, roleName, message, id) {
  const team = data.teams.find((t) => t.id === teamId)
  if (
    !team ||
    data.applications.some((a) => a.team === teamId && a.mine) ||
    !remaining(team, data.applications).some((r) => r.name === roleName)
  )
    return data
  const entry = {
    id,
    team: teamId,
    role: roleName,
    message: message.trim(),
    profile: data.profiles.participant,
    mine: true,
    status: 'Pending',
  }
  return { ...data, applications: [entry, ...data.applications] }
}
export function decide(data, id, status) {
  const a = data.applications.find((a) => a.id === id)
  if (
    !a ||
    !(
      a.status === 'Pending'
        ? ['Accepted', 'Declined']
        : a.status === 'Declined'
          ? ['Pending']
          : []
    ).includes(status)
  )
    return data
  const team = data.teams.find((t) => t.id === a.team)
  if (
    status === 'Accepted' &&
    (!team ||
      !remaining(team, data.applications).some((r) => r.name === a.role))
  )
    return data
  return {
    ...data,
    applications: data.applications.map((item) =>
      item === a ? { ...item, status } : item,
    ),
  }
}
