import { expect, test } from '@playwright/test'
import { initialData, storageKey } from '../src/model.js'

const button = (page, name) => page.getByRole('button', { name, exact: true })
const click = (page, name) => button(page, name).click()
const open = async (page) => {
  await click(page, 'My teams')
  await click(page, 'Sign in with demo account')
  await click(page, 'Settings')
  await expect(page.locator('h1')).toHaveText('Settings')
}
async function capture(page, info, name) {
  await page.evaluate(() => document.fonts.ready)
  expect(
    await page.evaluate(
      () => document.documentElement.scrollWidth <= innerWidth,
    ),
  ).toBe(true)
  await page.screenshot({
    path: info.outputPath(name + '.png'),
    fullPage: true,
  })
}

test.beforeEach(async ({ page }) => {
  page.on('pageerror', (error) => {
    throw error
  })
  await page.goto('/')
})

test('visibility in preview and published teams', async ({ page }, info) => {
  await open(page)
  await capture(page, info, 'settings')
  await click(page, 'Preview')
  await expect(page.getByText(/Astana, Kazakhstan/)).toBeVisible()
  await expect(page.getByText(/Product design/)).toBeVisible()
  await capture(page, info, 'preview')
  await click(page, 'Back to settings')
  for (const name of ['Show location', 'Show skills']) {
    const toggle = page.getByRole('switch', { name })
    await toggle.click()
    await expect(toggle).not.toBeChecked()
  }
  await expect(page.getByRole('status')).toHaveText('Changes saved')
  await page.reload()
  await click(page, 'Preview')
  await expect(page.getByText('Product builder', { exact: true })).toBeVisible()
  await expect(page.getByText('Skills', { exact: true })).toHaveCount(0)
  await click(page, 'Discover')
  await page.getByLabel('Team name').fill('Qazaq')
  await click(page, 'View team')
  await expect(page.locator('.person')).not.toContainText('Astana')
  await click(page, 'View profile')
  await expect(page.getByText('Product builder', { exact: true })).toBeVisible()
  await expect(page.getByText('Product design', { exact: true })).toHaveCount(0)
  await page.goto('/#captain/orbit')
  await expect(page.getByText(/Astana, Kazakhstan/)).toBeVisible()
  await expect(page.getByText('Research', { exact: true })).toBeVisible()
})

test('profile validation, cancellation and publication', async ({
  page,
}, info) => {
  await click(page, 'Open captain settings')
  await click(page, 'Sign in with demo account')
  await click(page, 'Edit profile')
  await capture(page, info, 'editor')
  await click(page, 'Clear')
  await click(page, 'Save changes')
  await expect(page.getByText('Enter a team captain name.')).toBeVisible()
  await click(page, 'Use example')
  await click(page, 'Cancel')
  await expect(page.getByText(/Product builder/)).toBeVisible()
  await click(page, 'Edit profile')
  await click(page, 'Use example')
  await page.getByLabel('Name *', { exact: true }).fill('  Dana K. ')
  await page.getByLabel('Portfolio link').fill('javascript:alert(1)')
  await click(page, 'Save changes')
  await expect(page.getByRole('alert')).toContainText('valid http')
  await page.getByLabel('Portfolio link').fill('https://example.org/')
  await click(page, 'Save changes')
  await expect(page.getByRole('status')).toHaveText('Changes saved')
  await page.reload()
  await expect(page.getByText('Dana K.')).toBeVisible()
  await page.goto('/#captain/qazaq')
  await expect(page.getByText('Dana K.')).toBeVisible()
  await expect(page.getByText(/Product designer · Almaty/)).toBeVisible()
  await expect(
    page.getByRole('link', { name: /View portfolio/ }),
  ).toHaveAttribute('href', 'https://example.org/')
})

test('default event respects saved drafts and published listings', async ({
  page,
}) => {
  await open(page)
  const event = page.getByLabel('Hackathon *')
  await page.getByText('PITCH UP', { exact: true }).click()
  await page.reload()
  await expect(page.getByRole('radio', { name: 'PITCH UP' })).toBeChecked()
  await click(page, 'Overview')
  await click(page, 'View listing')
  await click(page, 'Edit listing')
  await expect(event).toHaveValue('youth')
  await click(page, 'Create listing')
  await expect(event).toHaveValue('pitch')
  await click(page, 'Continue')
  await expect(page.getByText('Enter a team name.')).toBeVisible()
  await expect(page.getByText('Select a team event.')).toHaveCount(0)
  await event.selectOption('youth')
  await click(page, 'Use example')
  await expect(event).toHaveValue('youth')
  await event.selectOption('pitch')
  await click(page, 'Use example')
  await expect(event).toHaveValue('pitch')
  await click(page, 'Save draft')
  await click(page, 'Settings')
  await page.getByText('YouthEra Hackathon 2026', { exact: true }).click()
  await click(page, 'Overview')
  await click(page, 'Resume draft')
  await expect(event).toHaveValue('pitch')
})

test('old sessions, sign-out and confirmed reset', async ({ page }) => {
  const old = initialData()
  delete old.settings
  old.profiles.captain.name = 'Legacy captain'
  await page.evaluate(
    ([key, data]) => localStorage.setItem(key, JSON.stringify(data)),
    [storageKey, old],
  )
  await page.reload()
  await open(page)
  await expect(page.getByText('Legacy captain')).toBeVisible()
  const toggle = page.getByRole('switch', { name: 'Show location' })
  await expect(toggle).toBeChecked()
  await toggle.click()
  await click(page, 'Sign out')
  await page.keyboard.press('Escape')
  await expect(page.getByRole('dialog')).toHaveCount(0)
  await click(page, 'Sign out')
  await click(page.getByRole('dialog'), 'Sign out')
  await open(page)
  await expect(toggle).not.toBeChecked()
  await click(page, 'Reset demo data')
  await click(page, 'Cancel')
  await expect(toggle).not.toBeChecked()
  await click(page, 'Reset demo data')
  await click(page, 'Reset demo')
  await open(page)
  await expect(toggle).toBeChecked()
  await expect(page.getByText('Dimash K.')).toBeVisible()
})
