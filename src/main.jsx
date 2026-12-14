import React, { useEffect, useState } from 'react'
import { createRoot } from 'react-dom/client'
import '@fontsource-variable/inter'
import '@fontsource-variable/pixelify-sans'
import './style.css'
import { storageKey, initialData, blankFilters, defaultSettings } from './model'
import { Button } from './ui'
import { CaptainSettings, ParticipantProfile } from './Settings'
import {
  Home,
  Discover,
  Team,
  CaptainProfile,
  Apply,
  Application,
} from './Participant'
import { Editor, Workspace, Applicants } from './Captain'

const screens = {
  home: Home,
  discover: Discover,
  team: Team,
  captain: CaptainProfile,
  apply: Apply,
  sent: Application,
  status: Application,
  applications: Application,
  profile: ParticipantProfile,
  workspace: Workspace,
  create: Editor,
  published: Workspace,
  applicants: Applicants,
  settings: CaptainSettings,
}
const menus = {
  participant: [
    ['home', 'Overview', 'Ov1'],
    ['discover', 'Discover teams', 'Ov'],
    ['applications', 'Applications', 'Mon'],
    ['profile', 'My profile', 'Ap'],
  ],
  captain: [
    ['workspace', 'Overview', 'IconOverview'],
    ['create', 'Create listing', 'IconCreate'],
    ['applicants', 'Applicants', 'IconApplicants'],
    ['settings', 'Settings', 'IconSettings'],
  ],
}
function read() {
  try {
    const data = JSON.parse(localStorage.getItem(storageKey))
    if (
      data?.profiles &&
      Array.isArray(data.teams) &&
      Array.isArray(data.applications)
    )
      return { ...data, settings: { ...defaultSettings, ...data.settings } }
  } catch {}
  return initialData()
}
function SignIn({ data, update, go }) {
  return (
    <div className="login panel stack">
      <h1>Sign in as captain</h1>
      <p>
        Use the demo account to publish a team and review applications. No
        password is needed.
      </p>
      <strong>{data.profiles.captain.name}</strong>
      <Button onClick={() => update({ ...data, signedIn: true })}>
        Sign in with demo account
      </Button>
      <button className="link" onClick={() => go('home')}>
        Back to home
      </button>
    </div>
  )
}
function App() {
  const [data, update] = useState(read),
    [failure, setFailure] = useState(false),
    [route, navigate] = useState(location.hash.slice(1)),
    [filter, filters] = useState(blankFilters)
  useEffect(() => {
    function onRoute() {
      navigate(location.hash.slice(1))
      window.scrollTo(0, 0)
    }
    window.addEventListener('hashchange', onRoute)
    return () => window.removeEventListener('hashchange', onRoute)
  }, [])
  useEffect(() => {
    try {
      localStorage.setItem(storageKey, JSON.stringify(data))
      setFailure(false)
    } catch {
      setFailure(true)
    }
  }, [data])
  const go = (target) => {
    location.hash = target
  }
  function resetDemo() {
    update(initialData())
    filters(blankFilters)
    go('home')
  }
  const [key, id] = route.split('/')
  const team = data.teams.find((t) => t.id === id)
  let page = Object.hasOwn(screens, key) ? key : 'home'
  if (
    !team &&
    ['team', 'apply', 'captain', 'sent', 'status', 'published'].includes(page)
  )
    page = 'discover'
  if (team && !team.managed && page === 'create') page = 'workspace'
  const mode = [
    'workspace',
    'applicants',
    'create',
    'published',
    'settings',
  ].includes(page)
    ? 'captain'
    : 'participant'
  const selected =
    {
      team: 'discover',
      apply: 'discover',
      captain: 'discover',
      sent: 'applications',
      status: 'applications',
      published: 'workspace',
    }[page] || page
  const lock = mode === 'captain' && !data.signedIn
  const avatarRole = page === 'home' ? 'captain' : mode
  const Screen = screens[page]
  useEffect(() => {
    document.title =
      'TeamUp | ' +
      (document.querySelector('h1')?.textContent || 'Find your team')
    document.querySelector('main')?.focus({ preventScroll: true })
  }, [route, lock])
  return (
    <>
      <header>
        <button
          className="logo"
          onClick={() => go('home')}
          aria-label="TeamUp home"
        >
          team<b>up</b>
          <i />
        </button>
        <nav aria-label="Main navigation">
          <button
            onClick={() => {
              filters(blankFilters)
              go('discover')
            }}
          >
            Discover
          </button>
          <button onClick={() => go('workspace')}>My teams</button>
          <button
            onClick={() =>
              go(mode === 'captain' ? 'applicants' : 'applications')
            }
          >
            Applications
          </button>
          <button
            className="user"
            aria-label={
              avatarRole === 'captain'
                ? 'Open captain settings'
                : 'Open my profile'
            }
            onClick={() =>
              go(avatarRole === 'captain' ? 'settings' : 'profile')
            }
          >
            {data.profiles[avatarRole].name[0]}
          </button>
        </nav>
      </header>
      {failure && (
        <p className="error" role="alert">
          Storage unavailable. Changes will only last until you reload.
        </p>
      )}
      {page === 'home' ? (
        <Home {...{ go, filters }} />
      ) : lock ? (
        <main>
          <SignIn {...{ data, update, go }} />
        </main>
      ) : (
        <div className="layout">
          <aside>
            <p>WORKSPACE</p>
            <nav aria-label="Workspace">
              {menus[mode].map(([dest, name, icon]) => (
                <button
                  key={dest}
                  aria-label={name}
                  aria-current={selected === dest ? 'page' : undefined}
                  onClick={() => go(dest)}
                >
                  <span
                    aria-hidden="true"
                    style={{ maskImage: 'url(./img' + icon + '.svg)' }}
                  />
                  {name}
                </button>
              ))}
            </nav>
          </aside>
          <main className="work" tabIndex="-1">
            <Screen
              key={page === 'settings' ? page : route}
              view={id}
              {...{
                page,
                mode,
                team,
                data,
                go,
                update,
                filter,
                filters,
                failure,
                resetDemo,
              }}
            />
          </main>
        </div>
      )}
    </>
  )
}
createRoot(document.getElementById('root')).render(<App />)
