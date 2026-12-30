import { mkdir, readFile, writeFile } from 'node:fs/promises'
import { chromium, expect } from '@playwright/test'

// pnpm build && pnpm start, puis node scripts/screenshots.mjs dans un autre terminal.
// Les images des Épreuves remplacent les réponses de l’API dans un navigateur vierge.
const baseURL = process.env.BASE_URL ?? 'http://localhost:3000'
const out = new URL('../docs/screenshots/', import.meta.url)
const scenes = [
  ['cuisine', 'gpt-image-2.6-sunburst'],
  ['serre', 'gpt-image-2.6-flare'],
  ['bougie', 'gpt-image-2'],
  ['comete', 'gpt-image-2.6-flare'],
]

async function capture(page, name) {
  await page.mouse.move(0, 0)
  await page.evaluate(async () => {
    document.activeElement?.blur()
    await document.fonts.ready
    await Promise.all([...document.images].map(image => image.decode()))
  })
  const client = await page.context().newCDPSession(page)
  const { data } = await client.send('Page.captureScreenshot', {
    format: 'webp', quality: 90,
    clip: { x: 0, y: 0, ...page.viewportSize(), scale: 1.5 },
  })
  await client.detach()
  await writeFile(new URL(name + '.webp', out), data, 'base64')
  console.log(name)
}

async function captureBothLanguages(page, name) {
  await capture(page, name + '-fr')
  await page.getByRole('button', { name: 'English' }).click()
  await expect(page.locator('html')).toHaveAttribute('lang', 'en')
  await capture(page, name + '-en')
  await page.getByRole('button', { name: 'Français' }).click()
  await expect(page.locator('html')).toHaveAttribute('lang', 'fr')
}

async function workshop(browser) {
  const page = await browser.newPage({
    baseURL, viewport: { width: 1280, height: 800 }, deviceScaleFactor: 1,
    reducedMotion: 'reduce', timezoneId: 'Europe/Paris',
  })
  await page.addInitScript(() => {
    localStorage.setItem('gemini_api_key', 'demo')
    localStorage.setItem('openai_api_key', 'demo')
  })

  await page.route('**/*', async route => {
    const url = new URL(route.request().url())
    if (url.origin !== new URL(baseURL).origin) return route.abort()
    if (route.request().method() === 'GET') return route.continue()
    if (url.pathname !== '/api/generate') return route.abort()
    const { adapterId } = route.request().postDataJSON()
    const scene = new URL(page.url()).searchParams.get('epreuve')
    if (!scenes.some(([slug, id]) => scene === slug && (adapterId === id || adapterId === 'nano-banana-3'))) {
      return route.abort()
    }
    const file = new URL(`../public/landing/${scene}-${adapterId}.webp`, import.meta.url)
    const imageBase64 = await readFile(file, 'base64')
    await route.fulfill({ json: { success: true, data: [{ imageBase64, mimeType: 'image/webp' }] } })
  })

  for (const [index, [scene, model]] of scenes.entries()) {
    await page.clock.setFixedTime(new Date(Date.UTC(2026, 11, 1, 16, 20 + index)))
    await page.goto(`/app?epreuve=${scene}&a=${model}&b=nano-banana-3`)
    await page.getByRole('button', { name: /^Générer/ }).click()
    const thumbs = page.locator('[data-strip-item]')
    await expect(thumbs).toHaveCount(2 * (index + 1))
    await page.waitForFunction(count => {
      const items = JSON.parse(localStorage.getItem('imgc.session') || '[]')
      return items.length === count && items.every(item => item.thumb)
    }, 2 * (index + 1))

    if (scene === 'bougie') await captureBothLanguages(page, 'comparison')
    if (scene === 'comete') {
      await page.getByRole('button', { name: 'Passer au thème clair' }).click()
      const id = await page.evaluate(model => {
        const items = JSON.parse(localStorage.getItem('imgc.session'))
        return items.find(item => item.adapterId === model).id
      }, model)
      await page.locator(`[data-strip-item="${id}"]`).click()
      await expect(page.getByRole('button', { name: 'Reprendre les réglages' })).toBeVisible()
      await captureBothLanguages(page, 'detail')
    }
  }
  await page.close()
}

await mkdir(out, { recursive: true })
const browser = await chromium.launch()
try {
  await workshop(browser)
} finally {
  await browser.close()
}
