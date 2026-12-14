import React, { useState, useId } from 'react'
import { Plus, Minus, X, ArrowRight, ArrowLeft, Check } from 'lucide-react'
import {
  events,
  eventFor,
  role,
  errorsFor,
  sample,
  emptyListing,
  filled,
  remaining,
  total,
  spotText,
  decide,
} from './model'
import {
  Button,
  Heading,
  Dialog,
  Field,
  Preview,
  Empty,
  Person,
  Bio,
  Tags,
  Status,
} from './ui'

function AddTags({ items, onChange, label, cf = [], locked = [] }) {
  const [input, setInput] = useState(null)
  const listId = useId()
  function add() {
    const v = input?.trim()
    if (!v) return
    if (!items.some((t) => t.toLowerCase() === v.toLowerCase()))
      onChange([...items, v])
    setInput(null)
  }
  return (
    <div className="tags removable">
      {items.map((t) => (
        <button
          key={t}
          type="button"
          disabled={locked.includes(t)}
          aria-label={'Remove ' + t}
          onClick={() => onChange(items.filter((i) => i !== t))}
        >
          {t}
          {!locked.includes(t) && <X size={13} />}
        </button>
      ))}
      {input === null ? (
        <Button kind="outline" onClick={() => setInput('')}>
          + Add {label}
        </Button>
      ) : (
        <div className="tagform">
          <input
            aria-label={'New ' + label}
            autoFocus
            value={input}
            maxLength={34}
            list={listId}
            onChange={(e) => setInput(e.target.value)}
            onKeyDown={(e) => {
              if (e.key === 'Enter' || e.key === ',') {
                e.preventDefault()
                add()
              } else if (e.key === 'Escape') setInput(null)
            }}
          />
          <datalist id={listId}>
            {cf.map((t) => (
              <option key={t}>{t}</option>
            ))}
          </datalist>
          <Button kind="flat" disabled={!input.trim()} onClick={add}>
            Add
          </Button>
          <button
            type="button"
            aria-label="Cancel adding"
            onClick={() => setInput(null)}
          >
            <X size={16} />
          </button>
        </div>
      )}
    </div>
  )
}
export function Editor({ data, update, go, team }) {
  const [draft, setDraft] = useState(() =>
    data.draft && data.draft.id === (team?.id || '')
      ? data.draft
      : team || emptyListing(data.settings.defaultEvent),
  )
  const [step, jump] = useState(0),
    [showErrors, show] = useState(false),
    [published, done] = useState('')
  const errors = errorsFor(draft, data.applications)
  if (
    data.teams.some(
      (t) =>
        t.id !== draft.id &&
        t.event === draft.event &&
        t.name.toLowerCase() === draft.name.trim().toLowerCase(),
    )
  )
    errors.name = 'Choose another team name for this event.'
  function patch(key, value) {
    setDraft((d) => ({ ...d, [key]: value }))
  }
  function roles(values) {
    patch(
      'roles',
      values.map(
        (name) => draft.roles.find((r) => r.name === name) || role(name),
      ),
    )
  }
  function setRole(name, change) {
    patch(
      'roles',
      draft.roles.map((r) => (r.name === name ? { ...r, ...change } : r)),
    )
  }
  const save = () => {
    update({ ...data, draft })
    go('workspace')
  }
  const next = () => {
    let invalid =
      step === 0
        ? ['name', 'event', 'about', 'roles'].some((k) => errors[k])
        : Object.keys(errors).length
    if (invalid) {
      show(true)
      requestAnimationFrame(() =>
        document.querySelector('.error')?.scrollIntoView({ block: 'center' }),
      )
      return
    }
    show(false)
    jump(step + 1)
    window.scrollTo(0, 0)
  }
  function publish() {
    const id = draft.id || crypto.randomUUID()
    const listing = {
      ...draft,
      id,
      name: draft.name.trim(),
      about: draft.about.trim(),
      owner: data.profiles.captain,
    }
    update({
      ...data,
      teams: [listing, ...data.teams.filter((t) => t.id !== id)],
      draft: data.draft?.id === draft.id ? null : data.draft,
    })
    done(id)
  }
  const taken = draft.roles
    .filter((r) =>
      data.applications.some((a) => a.team === draft.id && a.role === r.name),
    )
    .map((r) => r.name)
  const close = () => go('published/' + published)
  return (
    <>
      <Heading
        title="Build your team"
        sub={
          [
            'Create a clear opening and find the right people.',
            'Describe the skills each open role needs.',
            'Check how participants will see your listing.',
          ][step]
        }
      />
      <div className="between steps">
        <ol>
          {['Details', 'Skills', 'Review'].map((s, i) => (
            <li
              key={s}
              className={i <= step ? 'active' : ''}
              aria-current={i === step ? 'step' : undefined}
            >
              <b>{i < step ? <Check size={15} /> : i + 1}</b>
              {s}
            </li>
          ))}
        </ol>
        {step === 0 && !team && (
          <button
            className="link"
            onClick={() => {
              setDraft({
                ...sample,
                id: '',
                name: 'Steppe Lab',
                event: draft.event || sample.event,
              })
              show(false)
            }}
          >
            Use example
          </button>
        )}
      </div>
      {step === 0 && (
        <>
          <h2>Team details</h2>
          <div className="two">
            <Field title="Team name *" error={showErrors && errors.name}>
              <input
                maxLength={48}
                value={draft.name}
                placeholder="e.g. Qazaq Coders"
                onChange={(e) => patch('name', e.target.value)}
              />
            </Field>
            <Field title="Hackathon *" error={showErrors && errors.event}>
              <select
                value={draft.event}
                onChange={(e) => patch('event', e.target.value)}
              >
                <option value="">Select an event</option>
                {events.map((e) => (
                  <option key={e.id} disabled={e.solo} value={e.id}>
                    {e.name}
                    {e.solo ? ' (individual entry)' : ''}
                  </option>
                ))}
              </select>
            </Field>
          </div>
          <Field title="About your team *" error={showErrors && errors.about}>
            <textarea
              maxLength={550}
              placeholder="Tell participants about your idea, goals, and how your team works."
              value={draft.about}
              onChange={(e) => patch('about', e.target.value)}
            />
          </Field>
          <h2>Open roles</h2>
          <div className="label">Looking for *</div>
          <AddTags
            items={draft.roles.map((r) => r.name)}
            locked={taken}
            label="role"
            onChange={roles}
            cf={[
              'Frontend developer',
              'UI/UX designer',
              'Backend developer',
              'ML engineer',
              'Data analyst',
            ]}
          />
          {taken.length > 0 && (
            <small>
              Roles with applications stay attached to this listing.
            </small>
          )}
          {showErrors && errors.roles && (
            <div className="error" role="alert">
              {errors.roles}
            </div>
          )}
          <h2>Recommended tech stack</h2>
          <div className="label">Technologies</div>
          <AddTags
            items={draft.stack}
            onChange={(v) => patch('stack', v)}
            label="technology"
            cf={['React', 'Node.js', 'Python', 'FastAPI', 'Mapbox', 'D3.js']}
          />
        </>
      )}
      {step === 1 && (
        <>
          <h2>Role requirements</h2>
          <div className="stack">
            {draft.roles.map((r, i) => (
              <article className="card skill" key={r.name}>
                <div className="between">
                  <h3>{r.name}</h3>
                  <div className="counter">
                    <small>Open spots</small>
                    <button
                      aria-label={'Fewer ' + r.name + ' spots'}
                      disabled={
                        r.spots <=
                        Math.max(1, filled(data.applications, draft.id, r.name))
                      }
                      onClick={() => setRole(r.name, { spots: r.spots - 1 })}
                    >
                      <Minus size={14} />
                    </button>
                    {r.spots}
                    <button
                      aria-label={'More ' + r.name + ' spots'}
                      onClick={() => setRole(r.name, { spots: r.spots + 1 })}
                    >
                      <Plus size={14} />
                    </button>
                  </div>
                </div>
                <div className="two">
                  <div>
                    <div className="label">Experience level</div>
                    <div className="switch">
                      {['Any', 'Junior', 'Middle', 'Senior'].map((l) => (
                        <button
                          key={l}
                          aria-pressed={r.level === l}
                          onClick={() => setRole(r.name, { level: l })}
                        >
                          {l}
                        </button>
                      ))}
                    </div>
                  </div>
                  <div>
                    <div className="label">Required skills *</div>
                    <AddTags
                      items={r.skills}
                      onChange={(skills) => setRole(r.name, { skills })}
                      label={'skill'}
                    />
                    {showErrors && errors['skill:' + r.name] && (
                      <div className="error" role="alert">
                        {errors['skill:' + r.name]}
                      </div>
                    )}
                  </div>
                </div>
                <Field title="What will they do?">
                  <input
                    value={r.work}
                    maxLength={160}
                    onChange={(e) => setRole(r.name, { work: e.target.value })}
                    placeholder={
                      i === 0
                        ? 'e.g. Build the interface and connect it to the API'
                        : 'Describe responsibilities'
                    }
                  />
                </Field>
              </article>
            ))}
          </div>
        </>
      )}
      {step === 2 && <Preview team={draft} />}
      <div className="bar">
        <div className="actions">
          {step > 0 && (
            <Button
              kind="secondary"
              onClick={() => {
                show(false)
                jump(step - 1)
              }}
            >
              <ArrowLeft size={18} /> Back
            </Button>
          )}
          <Button kind={step === 0 ? 'secondary' : 'text'} onClick={save}>
            Save draft
          </Button>
        </div>
        {step < 2 ? (
          <Button onClick={next}>
            Continue <ArrowRight size={18} />
          </Button>
        ) : (
          <Button onClick={publish}>Publish</Button>
        )}
      </div>
      {published && (
        <Dialog title="Team published" close={close}>
          <p>{draft.name} is now visible to participants in this browser.</p>
          <Button onClick={close}>View announcement</Button>
        </Dialog>
      )}
    </>
  )
}
export function Workspace({ data, go, page, team }) {
  const teams = team ? [team] : data.teams.filter((t) => t.managed)
  const draft = data.draft
  return (
    <>
      <Heading
        title={team ? 'Your team' : 'My teams'}
        sub={
          team
            ? 'Published · visible to participants'
            : 'Manage your listings or create a new opening.'
        }
      />
      <div className="stack">
        {draft && !team && (
          <div className="card between">
            <div>
              <small>Draft</small>
              <h3>{draft.name || 'Untitled team'}</h3>
            </div>
            <Button onClick={() => go('create/' + draft.id)}>
              Resume draft
            </Button>
          </div>
        )}
        {teams.map((t) => (
          <div key={t.id}>
            {team ? (
              <Preview team={t} roles={remaining(t, data.applications)} />
            ) : (
              <article className="card stack">
                <h3>{t.name}</h3>
                <p>
                  {eventFor(t.event).name} ·{' '}
                  {spotText(total(remaining(t, data.applications)))}
                </p>
                <div className="actions">
                  <Button kind="flat" onClick={() => go('published/' + t.id)}>
                    View listing
                  </Button>
                  <Button
                    kind="secondary"
                    onClick={() => go('applicants/' + t.id)}
                  >
                    Applicants
                  </Button>
                </div>
              </article>
            )}
          </div>
        ))}
      </div>
      <div className="bar">
        {team ? (
          <>
            <Button kind="secondary" onClick={() => go('create/' + team.id)}>
              Edit listing
            </Button>
            <Button onClick={() => go('applicants/' + team.id)}>
              Applicants
            </Button>
          </>
        ) : (
          <Button onClick={() => go('create')}>Create team</Button>
        )}
      </div>
    </>
  )
}
export function Applicants({ data, update, go, team }) {
  const [current, select] = useState('Pending'),
    [person, view] = useState(null),
    [decision, confirm] = useState(null)
  const entries = data.applications.filter((a) => !team || a.team === team.id)
  const subset = entries.filter((a) => a.status === current)
  const labels = {
    Pending: 'Pending',
    Accepted: 'Accepted',
    Declined: 'Archive',
  }
  function resolve() {
    update((prev) => decide(prev, decision.id, decision.status))
    select(decision.status)
    confirm(null)
  }
  return (
    <>
      <Heading
        title="Applicants"
        sub={team ? team.name : 'Review applications across all demo teams.'}
      />
      {team && (
        <button className="link" onClick={() => go('applicants')}>
          All teams
        </button>
      )}
      <div className="switch tabs">
        {Object.keys(labels).map((k) => (
          <button
            aria-pressed={k === current}
            key={k}
            onClick={() => select(k)}
          >
            {labels[k]} · {entries.filter((a) => a.status === k).length}
          </button>
        ))}
      </div>
      <div className="stack">
        {subset.map((a) => {
          const t = data.teams.find((t) => t.id === a.team),
            open = remaining(t, data.applications).some(
              (r) => r.name === a.role,
            )
          return (
            <article className="card stack" key={a.id}>
              <Person person={a.profile} />
              <strong>
                {a.role} · {t.name}
              </strong>
              <Tags items={a.profile.skills} />
              <p>{a.message}</p>
              <div className="actions">
                {current === 'Pending' && (
                  <>
                    <Button
                      kind="flat"
                      disabled={!open}
                      onClick={() =>
                        confirm({
                          id: a.id,
                          status: 'Accepted',
                          title: 'Accept',
                          name: a.profile.name,
                        })
                      }
                    >
                      {open ? 'Accept' : 'Role filled'}
                    </Button>
                    <Button
                      kind="secondary"
                      onClick={() =>
                        confirm({
                          id: a.id,
                          status: 'Declined',
                          title: 'Decline',
                          name: a.profile.name,
                        })
                      }
                    >
                      Decline
                    </Button>
                  </>
                )}
                {current === 'Declined' && (
                  <Button
                    kind="flat"
                    onClick={() =>
                      confirm({
                        id: a.id,
                        status: 'Pending',
                        title: 'Restore',
                        name: a.profile.name,
                      })
                    }
                  >
                    Restore
                  </Button>
                )}
                <button className="link" onClick={() => view(a.profile)}>
                  View profile
                </button>
              </div>
            </article>
          )
        })}
        {!subset.length && (
          <Empty
            title="No applications here"
            body="Choose a different tab or check another team."
          />
        )}
      </div>
      {person && (
        <Dialog title="Applicant profile" close={() => view(null)}>
          <Bio person={person} />
          <Button onClick={() => view(null)}>Close</Button>
        </Dialog>
      )}
      {decision && (
        <Dialog
          title={decision.title + ' application?'}
          close={() => confirm(null)}
        >
          <p>
            {decision.name} will move to {labels[decision.status]}.
          </p>
          <div className="actions">
            <Button kind="secondary" onClick={() => confirm(null)}>
              Cancel
            </Button>
            <Button onClick={resolve}>
              Confirm {decision.title.toLowerCase()}
            </Button>
          </div>
        </Dialog>
      )}
    </>
  )
}
