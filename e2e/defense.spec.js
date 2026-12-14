import { test, expect } from '@playwright/test'
test.beforeEach(async ({ page }) => {
  page.on('pageerror', (e) => {
    throw e
  })
  await page.goto('/')
})
const button = (page, name) => page.getByRole('button', { name, exact: true })
const noScroll = async (page) =>
  expect(
    await page.evaluate(
      () => document.documentElement.scrollWidth <= innerWidth,
    ),
  ).toBe(true)
async function checkApplicantActions(page, labels) {
  const actions = page.getByRole('article').first().getByRole('button')
  await expect(actions).toHaveText(labels)
  await page.evaluate(() => document.fonts.ready)
  const sizes = await actions.evaluateAll((buttons) =>
    buttons.map((el) => ({
      width: el.offsetWidth,
      height: el.offsetHeight,
      overflow: el.scrollWidth > el.clientWidth,
    })),
  )
  for (const size of sizes) {
    expect(Math.abs(size.width - sizes[0].width)).toBeLessThanOrEqual(1)
    expect(size.height).toBe(44)
    expect(size.overflow).toBe(false)
  }
}
const capture = async (page, filename, testInfo) => {
  await page.evaluate(() => document.fonts.ready)
  await page.waitForFunction(() => document.getAnimations().length === 0)
  await page.screenshot({
    path: testInfo.outputPath(filename + '.png'),
    fullPage: true,
  })
  await noScroll(page)
}
test('event details stay in TeamUp and listing actions match', async ({
  page: p,
}, info) => {
  const dialog = p.getByRole('dialog')
  await expect(p.locator('main a[href^="http"]')).toHaveCount(0)
  await button(p, 'Event details').click()
  await expect(dialog).toContainText('CADATHON International 2026')
  await expect(dialog).toContainText('individual event')
  await expect(button(dialog, 'View teams')).toHaveCount(0)
  await button(dialog, 'Close').click()
  await p.locator('.poster').first().click()
  await expect(dialog).toContainText('Republican Startup Battle')
  await button(dialog, 'View teams').click()
  await expect(p.getByLabel('Hackathon')).toHaveValue('pitch')

  await button(p, 'My teams').click()
  await button(p, 'Sign in with demo account').click()
  const team = p.getByRole('article').filter({ hasText: 'Qazaq Coders' })
  await expect(button(team, 'View listing')).toBeVisible()
  await expect(button(team, 'Applicants')).toBeVisible()
  await p.mouse.move(0, 0)
  await capture(p, 'my-teams', info)
  const styles = await team.getByRole('button').evaluateAll((buttons) =>
    buttons.map((el) => {
      const { width, height, backgroundColor, color, fontSize, boxShadow } =
        getComputedStyle(el)
      return { width, height, backgroundColor, color, fontSize, boxShadow }
    }),
  )
  expect(styles[0]).toEqual(styles[1])
  await button(team, 'View listing').click()
  await expect(p.locator('h1')).toHaveText('Your team')
  await button(p, 'My teams').click()
  await button(team, 'Applicants').click()
  await expect(p.locator('h1')).toHaveText('Applicants')
  await checkApplicantActions(p, ['Accept', 'Decline', 'View profile'])
  await capture(p, 'applicants', info)
})
test('publish and manage an application across both roles', async ({
  page: p,
}, info) => {
  const click = async (name) => button(p, name).first().click({ timeout: 4000 })
  await p.locator('.poster img').last().waitFor()
  await capture(p, 'home', info)
  await click('Create team')
  await click('Sign in with demo account')
  await click('Continue')
  await expect(p.getByText('Enter a team name.')).toBeVisible()
  await click('Use example')
  await p.getByLabel('Team name *').fill('Steppe Lab')
  await click('Save draft')
  await p.reload()
  await click('Resume draft')
  await expect(p.getByLabel('Team name *')).toHaveValue('Steppe Lab')
  await capture(p, 'details', info)
  await click('Continue')
  await click('Remove React')
  await click('Remove TypeScript')
  await click('Continue')
  await expect(
    p.getByText('Add at least one skill for Frontend developer.'),
  ).toBeVisible()
  await click('+ Add skill')
  await p.getByLabel('New skill').fill('React')
  await p.getByLabel('New skill').press('Enter')
  await capture(p, 'skills', info)
  await click('Continue')
  await click('Publish')
  await click('View announcement')
  await expect(p.getByRole('heading', { name: 'Your team' })).toBeVisible()
  await click('Discover')
  await p.getByLabel('Team name').fill('Steppe Lab')
  await click('View team')
  await click('View profile')
  await click('Back to team')
  await click('Apply to join')
  await p.getByRole('radio', { name: /UI\/UX designer/ }).check()
  await click('Send application')
  await expect(
    p.getByRole('heading', { name: 'Application sent' }),
  ).toBeVisible()
  await p.reload()
  await click('View team')
  await expect(button(p, 'Apply to join')).toHaveCount(0)
  await click('My teams')
  await click('Applicants')
  await click('View profile')
  await click('Close')
  await click('Decline')
  await click('Confirm decline')
  await checkApplicantActions(p, ['Restore', 'View profile'])
  await click('Restore')
  await click('Confirm restore')
  await click('Accept')
  await click('Confirm accept')
  await checkApplicantActions(p, ['View profile'])
  await expect(button(p, 'Accepted · 1')).toHaveAttribute(
    'aria-pressed',
    'true',
  )
  await p.reload()
  await click('Discover')
  await p.locator('header').getByText('Applications').click()
  await expect(p.getByText('Accepted', { exact: true })).toBeVisible()
  await click('View application')
  await click('View team')
  await expect(p.getByText(/2 open spots/).first()).toBeVisible()
  await expect(p.getByText('UI/UX designer', { exact: true })).toHaveCount(0)
  await noScroll(p)
})
test('search, clear and edit the participant profile', async ({
  page: p,
}, info) => {
  await p.locator('.event').nth(1).getByText('View teams').click()
  await expect(p.locator('.cards article')).toHaveCount(2)
  await p
    .getByRole('combobox', { name: 'Role' })
    .selectOption('Frontend developer')
  await p.getByRole('combobox', { name: 'Tech stack' }).selectOption('Python')
  await expect(p.getByText('No teams match your filters')).toBeVisible()
  await button(p, 'Clear filters').first().click()
  await expect(p.locator('.cards article')).toHaveCount(4)
  await capture(p, 'discover', info)
  await button(p, 'View team').first().click()
  await capture(p, 'team', info)
  await button(p, 'My profile').click()
  await button(p, 'Edit profile').click()
  await p.getByLabel('Name', { exact: true }).fill('Dana A.')
  await p.getByLabel('Portfolio link').fill('https://example.org/')
  await button(p, 'Save changes').click()
  await p.reload()
  await expect(p.getByText('Dana A.')).toBeVisible()
  await noScroll(p)
})
