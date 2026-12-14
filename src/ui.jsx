import React, { useEffect, useRef } from 'react'
import { initials, spotText, eventFor } from './model'
export function Trophy() {
  return (
    <span aria-hidden="true" className="trophy">
      <i>+</i>
      <i>+</i>
      <img alt="" src="./img10165.svg" />
    </span>
  )
}
export function Heading({ title, sub }) {
  return (
    <div className="heading between">
      <div>
        <h1>{title}</h1>
        <p>{sub}</p>
      </div>
      <Trophy />
    </div>
  )
}
export function Button({ children, kind = '', ...props }) {
  return (
    <button type="button" className={'btn ' + kind} {...props}>
      {children}
    </button>
  )
}
export function Tags({ items }) {
  return (
    <div className="tags">
      {items.map((i) => (
        <span key={i}>{i}</span>
      ))}
    </div>
  )
}
export function Person({ person, action }) {
  return (
    <div className="person">
      <b className="avatar">{initials(person.name)}</b>
      <div>
        <strong>{person.name}</strong>
        {(person.headline || person.city) && (
          <p>{[person.headline, person.city].filter(Boolean).join(' · ')}</p>
        )}
      </div>
      {action}
    </div>
  )
}
export function Bio({ person, preview = false }) {
  return (
    <>
      <Person person={person} />
      {person.bio && (
        <div>
          {preview && <h3>About me</h3>}
          <p className="prose">{person.bio}</p>
        </div>
      )}
      {person.skills.length > 0 &&
        (preview ? (
          <div>
            <h3>Skills</h3>
            <p>{person.skills.join(', ')}</p>
          </div>
        ) : (
          <Tags items={person.skills} />
        ))}
      {/^https?:\/\//i.test(person.link) && (
        <a className="link" href={person.link} target="_blank" rel="noreferrer">
          View portfolio ↗
        </a>
      )}
    </>
  )
}
export function RoleList({ roles, team }) {
  return (
    <>
      <h2>Open roles</h2>
      {!roles.length && <p>All spots are filled.</p>}
      {roles.map((r) => (
        <article className="role between" key={r.name}>
          <div>
            <h3>{r.name}</h3>
            <small>
              {spotText(r.spots)} · {r.level}
            </small>
            <p>{r.work}</p>
          </div>
          <Tags items={r.skills} />
        </article>
      ))}
      {team.stack.length > 0 && (
        <>
          <h2>Recommended tech stack</h2>
          <Tags items={team.stack} />
        </>
      )}
    </>
  )
}
export function Preview({ team, roles = team.roles }) {
  return (
    <section className="panel">
      <h3>{team.name}</h3>
      <small>{eventFor(team.event)?.name}</small>
      <p className="prose">{team.about}</p>
      <RoleList roles={roles} team={team} />
    </section>
  )
}
export function Dialog({ title, close, children }) {
  const ref = useRef(null)
  useEffect(() => {
    let node = ref.current
    node.showModal()
    return () => node.close()
  }, [])
  return (
    <dialog aria-label={title} ref={ref} onCancel={close}>
      <h1>{title}</h1>
      {children}
    </dialog>
  )
}
export function Empty({ title, body, children }) {
  return (
    <section className="panel empty">
      <h3>{title}</h3>
      <p>{body}</p>
      {children}
    </section>
  )
}
export function Status({ value }) {
  return <span className={'badge ' + value}>{value}</span>
}
export function Field({ title, error, children }) {
  return (
    <label>
      {title}
      {children}
      {error && (
        <span className="error" role="alert">
          {error}
        </span>
      )}
    </label>
  )
}
