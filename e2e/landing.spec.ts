import { expect, test } from '@playwright/test'

test.describe('landing', () => {
  test('un seul titre, huit images, données structurées', async ({ page }) => {
    await page.goto('/')
    await expect(page.locator('h1')).toHaveCount(1)
    await expect(page.locator('h1')).toHaveText('Un prompt. Huit regards.')
    await expect(page.locator('.wall .frame')).toHaveCount(8)
    const ld = JSON.parse((await page.locator('script[type="application/ld+json"]').textContent()) ?? '{}')
    expect(ld['@type']).toBe('SoftwareApplication')
  })

  test('cocher deux images remplit la comparaison', async ({ page }) => {
    await page.goto('/')
    await page.locator('.wall .frame').nth(3).click()
    await page.locator('.wall .frame').nth(1).click()
    await expect(page.locator('.wall .frame[aria-pressed="true"]')).toHaveCount(2)
    await expect(page.locator('#comparer select').first()).toHaveValue('gpt-image-2')
    await expect(page.locator('#comparer select').last()).toHaveValue('nano-banana-2.1')
  })

  test('changer de prompt change les huit images', async ({ page }) => {
    await page.goto('/')
    await page.locator('.pick').nth(2).click()
    await expect(page.locator('.wall img').first()).toHaveAttribute('src', /bougie-nano-banana-3/)
  })

  test('changer de modèle retire les réglages ignorés', async ({ page }) => {
    await page.goto('/')
    const section = page.locator('#requete')
    await section.locator('label.model', { hasText: 'gpt-image-2.6-sunburst' }).click()
    await expect(section.locator('pre.json')).toContainText('"size": "1536x864"')
    await expect(section.locator('pre.json')).not.toContainText('"seed"')
    await expect(section.locator('.ignored-list')).toContainText('seed')
  })

  test('le curseur de comparaison répond au clavier', async ({ page }) => {
    await page.goto('/')
    await page.locator('#comparer .seg label').nth(1).click()
    const slider = page.locator('#comparer input[type=range]')
    await slider.focus()
    await page.keyboard.press('ArrowRight')
    await expect(slider).toHaveValue('51')
  })

  test("« Ouvrir l'app » mène à l'app", async ({ page }) => {
    await page.goto('/')
    await page.getByRole('banner').getByRole('link', { name: "Ouvrir l'app" }).click()
    await expect(page).toHaveURL(/\/app$/)
    await expect(page.locator('textarea')).toBeVisible()
  })

  test('robots et sitemap répondent', async ({ request }) => {
    expect(await (await request.get('/robots.txt')).text()).toContain('Sitemap: https://obskura.netlify.app/sitemap.xml')
    expect(await (await request.get('/sitemap.xml')).text()).toContain('<loc>https://obskura.netlify.app/</loc>')
  })
})

test.describe('mouvement réduit', () => {
  test.use({ contextOptions: { reducedMotion: 'reduce' } })

  test('pas de WebGL : les huit images sont visibles telles quelles', async ({ page }) => {
    await page.goto('/')
    await expect(page.locator('.wall-wrap')).toHaveAttribute('data-gl', 'false')
    await expect(page.locator('.shot[data-ready="true"]')).toHaveCount(8)
    await expect(page.locator('.wall img').first()).toBeVisible()
  })
})
