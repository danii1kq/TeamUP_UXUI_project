import React, { useState } from 'react'
import {
  events,
  eventFor,
  blankFilters,
  matches,
  remaining,
  total,
  spotText,
  initials,
  publicCaptain,
  apply,
} from './model'
import {
  Button,
  Dialog,
  Heading,
  Trophy,
  Tags,
  RoleList,
  Person,
  Bio,
  Empty,
  Field,
  Status,
} from './ui'

export function Home({ go, filters }) {
  const [details, setDetails] = useState(null)
  const discover = (event = '') => {
    filters({ ...blankFilters, event })
    go('discover')
  }
  return (
    <main className="home">
      <div className="hero">
        <Trophy />
        <div>
          <h1>Find your hackathon team</h1>
          <p>
            Explore events in Kazakhstan, find an open role or start your own
            team.
          </p>
        </div>
        <div className="actions">
          <Button onClick={() => discover()}>Discover teams</Button>
          <Button kind="secondary" onClick={() => go('create')}>
            Create team
          </Button>
        </div>
      </div>
      <div className="between feature">
        <h2>Featured events</h2>
        <small>DECEMBER 2026　 /　 KAZAKHSTAN</small>
      </div>
      <div className="events">
        {events.map((e) => (
          <article className="event" key={e.id}>
            <button
              className="poster"
              onClick={() => setDetails(e)}
              aria-haspopup="dialog"
              aria-label={'Event details for ' + e.title}
            >
              <img
                src={'./events/' + e.id + '.jpg'}
                alt={e.title + ' poster'}
              />
            </button>
            <div className="info">
              <div className="between">
                <b>{e.date}</b>
                <b>{e.type}</b>
              </div>
              <h3>{e.title}</h3>
              <p>
                {e.city}　/　{e.org}
              </p>
            </div>
            {e.solo ? (
              <Button
                kind="flat"
                aria-haspopup="dialog"
                onClick={() => setDetails(e)}
              >
                Event details
              </Button>
            ) : (
              <Button kind="flat" onClick={() => discover(e.id)}>
                View teams
              </Button>
            )}
          </article>
        ))}
      </div>
      <footer className="between">
        <span>TeamUp demo</span>
        <span>Applications stay on this device</span>
      </footer>
      {details && (
        <Dialog title={details.title} close={() => setDetails(null)}>
          <p>
            {details.date} · {details.city} · {details.org}
          </p>
          <p>{details.description}</p>
          <div className="actions">
            <Button kind="flat" onClick={() => setDetails(null)}>
              Close
            </Button>
            {!details.solo && (
              <Button kind="flat" onClick={() => discover(details.id)}>
                View teams
              </Button>
            )}
          </div>
        </Dialog>
      )}
    </main>
  )
}
export function Discover({ data, go, filter, filters }) {
  const { teams, applications } = data
  const choices = (key) => [
    ...new Set(
      teams.flatMap((t) =>
        key === 'stack' ? t.stack : t.roles.map((r) => r.name),
      ),
    ),
  ]
  const list = teams.filter((t) => matches(t, filter, applications))
  const update = (k) => (e) => filters({ ...filter, [k]: e.target.value })
  const clear = () => filters(blankFilters)
  return (
    <>
      <Heading
        title="Find your team"
        sub="Explore hackathons in Kazakhstan and find an open role that fits your skills."
      />
      <div className="filters">
        <Field title="Team name">
          <input
            type="search"
            placeholder="Search teams"
            value={filter.query}
            onChange={update('query')}
          />
        </Field>
        <Field title="Hackathon">
          <select value={filter.event} onChange={update('event')}>
            <option value="">All events</option>
            {events.map((e) => (
              <option value={e.id} key={e.id}>
                {e.name}
              </option>
            ))}
          </select>
        </Field>
        {['role', 'stack'].map((k) => (
          <Field key={k} title={k === 'role' ? 'Role' : 'Tech stack'}>
            <select value={filter[k]} onChange={update(k)}>
              <option value="">All {k}s</option>
              {choices(k).map((v) => (
                <option key={v}>{v}</option>
              ))}
            </select>
          </Field>
        ))}
        <Button kind="outline" onClick={clear}>
          Clear filters
        </Button>
      </div>
      <h2>Open teams</h2>
      <div aria-live="polite" className="sr">
        {list.length} matching teams
      </div>
      {list.length === 0 ? (
        <Empty
          title="No teams match your filters"
          body={
            filter.event === 'cad'
              ? 'CADATHON is an individual competition. Choose a team event.'
              : 'Try another role or tech stack, or clear the filters.'
          }
        >
          <Button onClick={clear}>Clear filters</Button>
        </Empty>
      ) : (
        <div className="cards">
          {list.map((t) => {
            const roles = remaining(t, applications)
            return (
              <article key={t.id} className="card">
                <div className="person">
                  <b className="avatar">{initials(t.name)}</b>
                  <div>
                    <h3>{t.name}</h3>
                    <small>{eventFor(t.event).name}</small>
                  </div>
                  <span className="spots">{spotText(total(roles))}</span>
                </div>
                <p>{t.about}</p>
                <div className="roles">
                  {roles.map((r) => (
                    <span key={r.name}>{r.name}</span>
                  ))}
                </div>
                <div className="between">
                  <Tags items={t.stack} />
                  <Button kind="flat" onClick={() => go('team/' + t.id)}>
                    View team
                  </Button>
                </div>
              </article>
            )
          })}
        </div>
      )}
    </>
  )
}
export function Team({ data, go, team }) {
  const roles = remaining(team, data.applications),
    application = data.applications.find((a) => a.team === team.id && a.mine)
  return (
    <>
      <Heading
        title={team.name}
        sub={eventFor(team.event).name + '　·　' + spotText(total(roles))}
      />
      <section className="panel">
        <h2>About the project</h2>
        <p className="prose">{team.about}</p>
        <RoleList roles={roles} team={team} />
        <h2>Team captain</h2>
        <Person
          person={publicCaptain(data, team)}
          action={
            <button className="link" onClick={() => go('captain/' + team.id)}>
              View profile
            </button>
          }
        />
      </section>
      <div className="bar">
        <Button kind="secondary" onClick={() => go('discover')}>
          Back to teams
        </Button>
        {application ? (
          <Button onClick={() => go('status/' + team.id)}>
            View application
          </Button>
        ) : (
          <Button
            disabled={!roles.length}
            onClick={() => go('apply/' + team.id)}
          >
            Apply to join
          </Button>
        )}
      </div>
    </>
  )
}
export function CaptainProfile({ team, go, data }) {
  return (
    <>
      <Heading
        title="Captain profile"
        sub={team.name + '　·　' + eventFor(team.event).name}
      />
      <div className="panel stack">
        <Bio person={publicCaptain(data, team)} />
      </div>
      <div className="bar">
        <Button kind="secondary" onClick={() => go('team/' + team.id)}>
          Back to team
        </Button>
      </div>
    </>
  )
}
export function Apply({ team, go, data, update }) {
  const roles = remaining(team, data.applications)
  const [choice, choose] = useState(roles[0]?.name)
  const [message, setMessage] = useState(
    team.id === 'qazaq'
      ? 'I built a campus app at a previous hackathon. I can start this week and help test the first version with students.'
      : 'I can join this week. I would like to help build and test the first working prototype.',
  )
  const existing = data.applications.some((a) => a.team === team.id && a.mine)
  if (existing) return <Application {...{ team, data, go }} />
  const send = (e) => {
    e.preventDefault()
    const id = crypto.randomUUID()
    update((prev) => apply(prev, team.id, choice, message, id))
    go('sent/' + team.id)
  }
  return (
    <form onSubmit={send}>
      <Heading
        title="Apply to join"
        sub={team.name + '　·　' + eventFor(team.event).name}
      />
      <section className="panel">
        <h2>Your profile</h2>
        <Person person={data.profiles.participant} />
        <Tags items={data.profiles.participant.skills} />
        <h2>Choose a role</h2>
        <div className="two">
          {roles.map((r) => (
            <label className="choice" key={r.name}>
              <input
                type="radio"
                name="role"
                checked={choice === r.name}
                onChange={() => choose(r.name)}
              />
              <span>
                {r.name}
                <small>
                  {r.level} · {spotText(r.spots)}
                </small>
              </span>
            </label>
          ))}
        </div>
        <h2>Message to captain</h2>
        <textarea
          aria-label="Message to captain"
          maxLength={500}
          value={message}
          onChange={(e) => setMessage(e.target.value)}
        />
        <small>
          Your profile and message will be shared with the captain in this local
          demo.
        </small>
      </section>
      <div className="bar">
        <Button kind="secondary" onClick={() => go('team/' + team.id)}>
          Cancel
        </Button>
        <Button disabled={!choice} type="submit">
          Send application
        </Button>
      </div>
    </form>
  )
}
export function Application({ team, data, go, page }) {
  let entries = data.applications.filter(
    (a) => a.mine && (!team || team.id === a.team),
  )
  return (
    <>
      <Heading
        title={
          team
            ? page === 'sent'
              ? 'Application sent'
              : 'Application status'
            : 'My applications'
        }
        sub={
          team
            ? 'One application per team. You can check your decision here.'
            : 'Track your applications and decisions.'
        }
      />
      <div className="stack">
        {entries.map((a) => {
          const t = data.teams.find((t) => t.id === a.team)
          return (
            <article className="panel stack" key={a.id}>
              <div className="between">
                <h3>{t.name}</h3>
                <Status value={a.status} />
              </div>
              <p>
                {eventFor(t.event).name} · {a.role}
              </p>
              {team && a.message && <p>{a.message}</p>}
              <button
                className="link"
                onClick={() => go((team ? 'team/' : 'status/') + t.id)}
              >
                {team ? 'View team' : 'View application'}
              </button>
            </article>
          )
        })}
        {!entries.length && (
          <Empty
            title="No applications yet"
            body="Select an open role to send your first application."
          />
        )}
      </div>
      <div className="bar">
        <Button kind="secondary" onClick={() => go('discover')}>
          Discover teams
        </Button>
        {team && (
          <Button onClick={() => go('applications')}>My applications</Button>
        )}
      </div>
    </>
  )
}
