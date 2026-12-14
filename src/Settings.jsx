import React, { useState } from 'react'
import { eventFor, publicCaptain, tags } from './model'
import { Bio, Button, Dialog, Field, Heading, Person } from './ui'
import './settings.css'

const example = {
  name: 'Dimash K.',
  city: 'Almaty, Kazakhstan',
  headline: 'Product designer',
  skills: 'Figma, Prototyping, React',
  bio: 'I design tools for student teams. I like testing an idea with a small prototype before building it.',
  link: 'https://example.org/',
}
const defaults = [
  { id: '', name: 'Ask each time' },
  eventFor('youth'),
  eventFor('pitch'),
]

function ProfileEditor({ person, captain = false, save, cancel }) {
  const [draft, setDraft] = useState(() => ({
    ...person,
    skills: person.skills.join(', '),
  }))
  const [errors, setErrors] = useState({})
  function change(key, value) {
    setDraft({ ...draft, [key]: value })
    setErrors({ ...errors, [key]: '' })
  }
  function submit(event) {
    event.preventDefault()
    const values = Object.fromEntries(
      Object.entries(draft).map(([key, value]) => [key, value.trim()]),
    )
    const issues = {}
    if (!values.name)
      issues.name = captain ? 'Enter a team captain name.' : 'Enter your name.'
    if (
      values.link &&
      (!/^https?:\/\//i.test(values.link) || !URL.canParse(values.link))
    )
      issues.link = 'Enter a valid http or https portfolio link.'
    if (Object.keys(issues).length) {
      setErrors(issues)
      event.currentTarget.elements[Object.keys(issues)[0]].focus()
      return
    }
    save({ ...values, skills: tags(values.skills) })
  }
  function input(key, title) {
    return (
      <Field title={title} error={errors[key]}>
        <input
          name={key}
          type={key === 'link' ? 'url' : 'text'}
          aria-label={title}
          required={key === 'name'}
          maxLength={key === 'name' ? 50 : 240}
          placeholder={key === 'link' ? 'https://example.com' : ''}
          aria-invalid={!!errors[key]}
          value={draft[key]}
          onChange={(e) => change(key, e.target.value)}
        />
      </Field>
    )
  }
  return (
    <>
      <Heading
        title="Edit profile"
        sub={
          captain
            ? 'Update the details you share across your teams.'
            : 'Participant demo profile · stored in this browser'
        }
      />
      <form className="profile-editor" noValidate onSubmit={submit}>
        {captain && (
          <div className="between">
            <h3>Captain profile</h3>
            <button
              type="button"
              className="link"
              onClick={() => {
                setDraft(example)
                setErrors({})
              }}
            >
              Use example
            </button>
          </div>
        )}
        <div className="card stack">
          <div className="two">
            <div className="profile-name">
              {input('name', captain ? 'Name *' : 'Name')}
              {captain && draft.name && (
                <button
                  type="button"
                  className="link"
                  onClick={(e) => {
                    change('name', '')
                    setErrors({ ...errors, name: 'Enter a team captain name.' })
                    e.currentTarget.form.elements.name.focus()
                  }}
                >
                  Clear
                </button>
              )}
            </div>
            {input('city', 'Location')}
          </div>
          {input('headline', 'Headline')}
          <Field title="Bio">
            <textarea
              name="bio"
              value={draft.bio}
              maxLength={500}
              onChange={(e) => change('bio', e.target.value)}
            />
          </Field>
          {input('skills', 'Skills, separated by commas')}
          {input('link', 'Portfolio link')}
        </div>
        <div className="between">
          <Button kind="secondary" onClick={cancel}>
            Cancel
          </Button>
          <Button type="submit">Save changes</Button>
        </div>
      </form>
    </>
  )
}

function ConfirmAction({ reset, close, confirm }) {
  return (
    <Dialog
      title={reset ? 'Reset this demo?' : 'Sign out of TeamUp?'}
      close={close}
    >
      <p>
        {reset
          ? 'Your local edits, listings and decisions will be replaced by the original demo data.'
          : 'Your profile, preferences and listings will stay available when you sign in again.'}
      </p>
      <div className="actions">
        <Button kind="secondary" onClick={close}>
          Cancel
        </Button>
        <Button kind={reset ? 'danger' : ''} onClick={confirm}>
          {reset ? 'Reset demo' : 'Sign out'}
        </Button>
      </div>
    </Dialog>
  )
}

export function ParticipantProfile({ data, update, resetDemo }) {
  const [editing, edit] = useState(false)
  const [reset, confirm] = useState(false)
  const person = data.profiles.participant
  if (editing)
    return (
      <ProfileEditor
        person={person}
        cancel={() => edit(false)}
        save={(participant) => {
          update({ ...data, profiles: { ...data.profiles, participant } })
          edit(false)
        }}
      />
    )
  return (
    <>
      <Heading
        title="My profile"
        sub="Participant demo profile · stored in this browser"
      />
      <div className="panel stack">
        <Bio person={person} />
        <Button onClick={() => edit(true)}>Edit profile</Button>
      </div>
      <div className="bar">
        <button className="link" onClick={() => confirm(true)}>
          Reset demo data
        </button>
      </div>
      {reset && (
        <ConfirmAction reset close={() => confirm(false)} confirm={resetDemo} />
      )}
    </>
  )
}

function Visibility({ title, description, checked, change }) {
  return (
    <button
      className="between visibility-option"
      role="switch"
      aria-checked={checked}
      aria-label={title}
      onClick={() => change(!checked)}
    >
      <span>
        <strong>{title}</strong>
        <span>{description}</span>
      </span>
      <span className="toggle" aria-hidden="true" />
    </button>
  )
}

export function CaptainSettings({
  view,
  data,
  update,
  go,
  resetDemo,
  failure,
}) {
  const [dialog, setDialog] = useState('')
  const [saved, setSaved] = useState(false)
  const { profiles, settings } = data
  const back = () => go('settings')
  const edit = () => go('settings/edit')
  function preference(key, value) {
    update({ ...data, settings: { ...settings, [key]: value } })
    setSaved(true)
  }
  function save(captain) {
    update({
      ...data,
      profiles: { ...profiles, captain },
      teams: data.teams.map((team) =>
        team.managed ? { ...team, owner: captain } : team,
      ),
    })
    setSaved(true)
    back()
  }
  function signOut() {
    update({ ...data, signedIn: false })
    go('home')
  }

  if (view === 'edit')
    return (
      <div className="settings-screen">
        <ProfileEditor
          captain
          person={profiles.captain}
          cancel={back}
          save={save}
        />
      </div>
    )
  if (view === 'preview')
    return (
      <div className="settings-screen">
        <Heading
          title="Profile preview"
          sub="This is how participants see you on your team pages."
        />
        <div className="card stack public-preview">
          <Bio preview person={publicCaptain(data)} />
        </div>
        <div className="between">
          <Button kind="secondary" onClick={back}>
            Back to settings
          </Button>
          <Button onClick={edit}>Edit profile</Button>
        </div>
      </div>
    )

  return (
    <div className="settings-screen">
      <Heading
        title="Settings"
        sub="Manage your captain profile and defaults for new listings."
      />
      <div className="settings-sections">
        <section
          className="card between settings-profile"
          aria-label="Captain profile"
        >
          <Person person={profiles.captain} />
          <div className="actions">
            <button className="link" onClick={() => go('settings/preview')}>
              Preview
            </button>
            <Button onClick={edit}>Edit profile</Button>
          </div>
        </section>
        <section>
          <h2>Profile visibility</h2>
          <div className="card visibility">
            <Visibility
              title="Show location"
              description="Display your city on team pages and your public profile."
              checked={settings.showLocation}
              change={(value) => preference('showLocation', value)}
            />
            <Visibility
              title="Show skills"
              description="List your skills on your public profile."
              checked={settings.showSkills}
              change={(value) => preference('showSkills', value)}
            />
          </div>
        </section>
        <section>
          <h2>New listings</h2>
          <div className="card default-event">
            <strong>Default event</strong>
            <p>
              Preselect an event for new listings. Existing teams and drafts
              stay unchanged.
            </p>
            <div
              className="event-options"
              role="radiogroup"
              aria-label="Default event"
            >
              {defaults.map(({ id, name }) => (
                <label key={id}>
                  <input
                    type="radio"
                    className="sr"
                    name="defaultEvent"
                    value={id}
                    checked={settings.defaultEvent === id}
                    onChange={() => preference('defaultEvent', id)}
                  />
                  {name}
                </label>
              ))}
            </div>
          </div>
        </section>
        <section>
          <h2>Demo account</h2>
          <div className="card between account-actions">
            <Button kind="secondary" onClick={() => setDialog('signout')}>
              Sign out
            </Button>
            <Button kind="danger" onClick={() => setDialog('reset')}>
              Reset demo data
            </Button>
          </div>
        </section>
        <div className="between save-feedback">
          <p>
            {failure
              ? 'Preferences are temporary in this browser.'
              : 'Preferences save automatically.'}
          </p>
          <span role="status">{saved && !failure && 'Changes saved'}</span>
        </div>
      </div>
      {dialog && (
        <ConfirmAction
          reset={dialog === 'reset'}
          close={() => setDialog('')}
          confirm={dialog === 'reset' ? resetDemo : signOut}
        />
      )}
    </div>
  )
}
