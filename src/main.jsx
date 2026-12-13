import React, { useEffect, useState } from 'react'
import { createRoot } from 'react-dom/client'
import '@fontsource-variable/inter'
import '@fontsource-variable/pixelify-sans'
import './style.css'
import { storageKey, initialData, blankFilters, tags } from './model'
import { Button, Heading, Bio, Field, Dialog } from './ui'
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
  profile: Profile,
  workspace: Workspace,
  create: Editor,
  published: Workspace,
  applicants: Applicants,
  settings: Profile,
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
      return data
  } catch {}
  return initialData()
}
function Profile({ data, update, mode }) {
  const person = data.profiles[mode]
  const [editing, edit] = useState(false),
    [reset, confirm] = useState(false)
  function save(e) {
    e.preventDefault()
    const changes = Object.fromEntries(new FormData(e.target))
    Object.keys(changes).forEach((k) => (changes[k] = changes[k].trim()))
    if (!changes.name) return
    changes.skills = tags(changes.skills)
    update({
      ...data,
      profiles: { ...data.profiles, [mode]: changes },
      teams: data.teams.map((t) =>
        mode === 'captain' && t.managed ? { ...t, owner: changes } : t,
      ),
    })
    edit(false)
  }
  return (
    <>
      <Heading
        title={editing ? 'Edit profile' : 'My profile'}
        sub={
          (mode === 'captain' ? 'Captain' : 'Participant') +
          ' demo profile · stored in this browser'
        }
      />
      {editing ? (
        <form className="panel stack" onSubmit={save}>
          {[
            ['name', 'Name'],
            ['city', 'Location'],
            ['headline', 'Headline'],
            ['bio', 'Bio'],
            ['skills', 'Skills, separated by commas'],
            ['link', 'Portfolio link'],
          ].map(([key, label]) => (
            <Field key={key} title={label}>
              {key === 'bio' ? (
                <textarea
                  name="bio"
                  maxLength={500}
                  defaultValue={person.bio}
                />
              ) : (
                <input
                  name={key}
                  maxLength={key === 'name' ? 50 : 240}
                  type={key === 'link' ? 'url' : 'text'}
                  placeholder={key === 'link' ? 'https://example.com' : ''}
                  pattern={
                    key === 'link'
                      ? 'https?://.+'
                      : key === 'name'
                        ? '.*\\S.*'
                        : undefined
                  }
                  required={key === 'name'}
                  defaultValue={
                    key === 'skills' ? person.skills.join(', ') : person[key]
                  }
                />
              )}
            </Field>
          ))}
          <div className="between">
            <Button kind="secondary" onClick={() => edit(false)}>
              Cancel
            </Button>
            <Button type="submit">Save changes</Button>
          </div>
        </form>
      ) : (
        <>
          <div className="panel stack">
            <Bio person={person} />
            <Button onClick={() => edit(true)}>Edit profile</Button>
          </div>
          <div className="bar">
            <button className="link" onClick={() => confirm(true)}>
              Reset demo data
            </button>
          </div>
        </>
      )}
      {reset && (
        <Dialog title="Reset this demo?" close={() => confirm(false)}>
          <p>
            This removes your local edits, listings and decisions and restores
            the example data.
          </p>
          <div className="actions">
            <Button kind="secondary" onClick={() => confirm(false)}>
              Cancel
            </Button>
            <Button
              onClick={() => {
                localStorage.removeItem(storageKey)
                location.hash = ''
                location.reload()
              }}
            >
              Reset demo
            </Button>
          </div>
        </Dialog>
      )}
    </>
  )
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
            aria-label="Open my profile"
            onClick={() => go(mode === 'captain' ? 'settings' : 'profile')}
          >
            {data.profiles[mode].name[0]}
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
                  aria-current={selected === dest ? 'page' : undefined}
                  onClick={() => go(dest)}
                >
                  <img alt="" src={'./img' + icon + '.svg'} />
                  {name}
                </button>
              ))}
            </nav>
          </aside>
          <main className="work" tabIndex="-1">
            <Screen
              key={route}
              {...{ page, mode, team, data, go, update, filter, filters }}
            />
          </main>
        </div>
      )}
    </>
  )
}
createRoot(document.getElementById('root')).render(<App />)
