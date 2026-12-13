import test from 'node:test'
import assert from 'node:assert/strict'
import {
  initialData,
  apply,
  decide,
  remaining,
  total,
  matches,
  blankFilters,
  errorsFor,
  emptyListing,
  sample,
} from '../src/model.js'

test('a team has one application per participant, including archived applications', () => {
  const data = apply(initialData(), 'qazaq', 'UI/UX designer', 'hello', 'test')
  const declined = decide(data, 'test', 'Declined')
  assert.equal(
    apply(declined, 'qazaq', 'Frontend developer', 'again', 'extra'),
    declined,
  )
  assert.equal(decide(declined, 'test', 'Accepted'), declined)
  const accepted = decide(
    decide(declined, 'test', 'Pending'),
    'test',
    'Accepted',
  )
  assert.equal(total(remaining(sample, accepted.applications)), 2)
  assert.equal(decide(accepted, 'demo1', 'Accepted'), accepted)
  assert.equal(
    matches(
      sample,
      { ...blankFilters, role: 'UI/UX designer' },
      accepted.applications,
    ),
    false,
  )
})
test('event, stack, role and text are combined', () => {
  const d = initialData()
  const find = (f) =>
    d.teams
      .filter((t) => matches(t, { ...blankFilters, ...f }, []))
      .map((t) => t.id)
  assert.deepEqual(find({ event: 'youth' }), ['qazaq', 'qadam'])
  assert.deepEqual(find({ event: 'pitch' }), ['orbit', 'green'])
  assert.deepEqual(find({ event: 'cad' }), [])
  assert.deepEqual(
    find({
      event: 'youth',
      query: 'ALMATY',
      role: 'Frontend developer',
      stack: 'React',
    }),
    ['qazaq'],
  )
  assert.deepEqual(
    find({ event: 'youth', role: 'Frontend developer', stack: 'Python' }),
    [],
  )
})
test('team, event, project description, roles and per-role skills are required', () => {
  assert.equal(Object.keys(errorsFor(emptyListing())).length, 3)
  assert.ok(errorsFor({ ...sample, event: 'cad' }).event)
  assert.ok(errorsFor({ ...sample, roles: [] }).roles)
  assert.ok(
    errorsFor({ ...sample, roles: [{ ...sample.roles[0], skills: [] }] })[
      'skill:Frontend developer'
    ],
  )
  assert.deepEqual(errorsFor(sample), {})
})
