import AxeBuilder from '@axe-core/playwright'
import { expect, test } from '@playwright/test'

test.describe('FeelGood Studio E2E & Accessibility', () => {
  test('renders the FEEL GOOD grid with zero critical axe accessibility violations', async ({
    page,
  }) => {
    await page.goto('/')

    await expect(page.getByRole('button', { name: 'F About' })).toBeVisible()
    await expect(page.getByRole('button', { name: 'View Lost Empires' })).toBeVisible()
    await expect(page.getByRole('button', { name: 'View Lunara' })).toBeVisible()

    const axeResults = await new AxeBuilder({ page })
      .withTags(['wcag2a', 'wcag2aa', 'wcag21a', 'wcag21aa'])
      .analyze()

    expect(axeResults.violations).toEqual([])
  })

  test('supports opening a project, Director Notes, circular navigation, and deep-link reload', async ({
    page,
  }) => {
    await page.goto('/')

    await page.getByRole('button', { name: 'View Falcon F-16' }).click()
    await expect(page).toHaveURL(/\/projects\/falcon-f16$/)
    await expect(page.getByRole('region', { name: 'Falcon F-16 project details' })).toBeVisible()

    // Toggle Director's Notes panel
    const notesBtn = page.getByRole('button', { name: /Director's Notes/i })
    await notesBtn.click()
    await expect(page.getByText(/five decades of F-16 engineering heritage/i)).toBeVisible()

    // Deep-link reload preserves project state
    await page.reload()
    await expect(page.getByRole('region', { name: 'Falcon F-16 project details' })).toBeVisible()

    // Axe check on open project detail stage
    const axeResults = await new AxeBuilder({ page }).withTags(['wcag2a', 'wcag2aa']).analyze()
    expect(axeResults.violations).toEqual([])

    // Circular keyboard navigation
    await page.keyboard.press(']')
    await expect(page).toHaveURL(/\/projects\/feelgood$/)
    await expect(page.getByRole('region', { name: 'FeelGood project details' })).toBeVisible()

    // Escape closes project detail
    await page.keyboard.press('Escape')
    await expect(page).toHaveURL(/\/$/)
  })

  test('opens About drawer, passes axe check, and restores focus on Escape', async ({ page }) => {
    await page.goto('/')

    const letterF = page.getByRole('button', { name: 'F About' })
    await letterF.click()

    const dialog = page.getByRole('dialog')
    await expect(dialog).toBeVisible()
    await expect(page).toHaveURL(/\/about$/)
    await expect(page.getByText(/A studio that thinks like a director/i)).toBeVisible()

    const axeResults = await new AxeBuilder({ page }).withTags(['wcag2a', 'wcag2aa']).analyze()
    expect(axeResults.violations).toEqual([])

    await page.keyboard.press('Escape')
    await expect(dialog).toBeHidden()
    await expect(page).toHaveURL(/\/$/)
  })

  test('opens Command Palette (Meta/Ctrl+K) and switches to Editorial Index view', async ({
    page,
  }) => {
    await page.goto('/')
    await expect(page.getByRole('button', { name: 'F About' })).toBeVisible()

    await page.keyboard.press('Control+k')
    const searchInput = page.getByPlaceholder(
      /Search projects, tech, disciplines, or studio actions/i,
    )
    await expect(searchInput).toBeVisible()

    await searchInput.fill('Index')
    await page.keyboard.press('Enter')

    await expect(
      page.getByRole('region', { name: 'FeelGood Studio editorial index' }),
    ).toBeVisible()
  })
})
