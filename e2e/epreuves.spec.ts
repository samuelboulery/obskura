import { expect, test } from '@playwright/test'

test('l’éventail, le livre et les requêtes suivent le même duo', async ({ page }) => {
  await page.goto('/epreuves')
  const first = page.getByLabel('Premier modèle')
  const second = page.getByLabel('Second modèle')
  await page.getByRole('button', { name: 'Tirage suivant' }).click()
  await expect(first).toHaveValue('nano-banana-3')
  await expect(second).toHaveValue('gpt-image-2.6-flare')
  await first.selectOption('gpt-image-2')
  await page.getByRole('button', { name: 'Garder ce duo' }).click()
  await page.getByRole('button', { name: 'Portrait' }).click()
  await expect(first).toHaveValue('gpt-image-2')
  await expect(second).toHaveValue('gpt-image-2.6-flare')
  await expect(page.getByRole('table')).toContainText('0,04')
  await page.getByText('Voir les deux requêtes').click()
  await expect(page.locator('pre').first()).toContainText('Une femme âgée')
  await expect(page.locator('pre').last()).toContainText('gpt-image-2.6-flare')
})

test('copier le prompt de la série active ou le sélectionner si le navigateur refuse', async ({ page }) => {
  await page.addInitScript(() => {
    Object.defineProperty(navigator, 'clipboard', {
      value: {
        async writeText(text: string) {
          if (text.startsWith('Une serre')) throw new Error('denied')
          sessionStorage.setItem('test-copy', text)
        },
      },
    })
  })
  await page.goto('/epreuves')
  const copy = page.getByRole('button', { name: 'Copier le prompt' })
  await copy.click()
  await expect(page.getByRole('button', { name: 'Prompt copié' })).toBeVisible()
  expect(await page.evaluate(() => sessionStorage.getItem('test-copy'))).toMatch(/^Une comète/)
  await page.getByRole('button', { name: 'Pastel' }).click()
  await copy.click()
  expect(await page.evaluate(() => window.getSelection()?.toString())).toMatch(/^Une serre/)
})

test('agrandir, basculer au clavier et revenir au tirage d’origine', async ({ page }) => {
  await page.goto('/epreuves')
  const trigger = page.getByRole('button', { name: 'Agrandir · GPT Image 2.6 Flare' })
  await expect(trigger).toHaveAccessibleDescription(/Comète d’or/)
  await trigger.press('Enter')
  const dialog = page.getByRole('dialog')
  await expect(dialog).toBeVisible()
  await page.keyboard.press('ArrowRight')
  await expect(dialog.getByRole('status')).toContainText('Nano Banana 3')
  await page.keyboard.press('Escape')
  await expect(trigger).toBeFocused()
  const preview = page.getByRole('button', { name: 'Voir l’atelier en grand' })
  await preview.click()
  await dialog.getByRole('button', { name: 'Fermer' }).click()
  await expect(preview).toBeFocused()
})

test('une image manquante permet de réessayer sans perdre le duo', async ({ page }) => {
  await page.route('**/landing/bougie-gpt-image-2.webp', route => route.abort(), { times: 1 })
  await page.goto('/epreuves')
  await page.getByRole('button', { name: 'Huile' }).click()
  await page.getByRole('button', { name: /Tirage indisponible/ }).click()
  await expect(page.locator('#page-0')).toHaveJSProperty('naturalWidth', 1536)
  await expect(page.getByLabel('Premier modèle')).toHaveValue('gpt-image-2')
})

test('reprendre un exemple n’envoie rien et préserve les réglages enregistrés', async ({ page }) => {
  const calls: string[] = []
  await page.route('**/api/**', route => {
    calls.push(route.request().url())
    return route.abort()
  })
  await page.goto('/epreuves')
  await page.evaluate(() => localStorage.setItem('imgc.params', '{"aspectRatio":"3:4"}'))
  await page.getByRole('button', { name: 'Huile' }).click()
  await page.getByLabel('Second modèle').selectOption('nano-banana-2.1')
  await page.locator('#livre').getByRole('link', { name: 'Essayer ce duo' }).click()
  await expect(page).toHaveURL(/\/app\?epreuve=bougie&a=gpt-image-2&b=nano-banana-2\.1$/)
  await expect(page.getByLabel('Prompt', { exact: true })).toHaveValue(/Une bougie veille une grenade/)
  await expect(page.getByText('GPT Image 2', { exact: true }).first()).toBeVisible()
  await expect(page.getByText('Nano Banana 2.1', { exact: true }).first()).toBeVisible()
  expect(await page.evaluate(() => localStorage.getItem('imgc.params'))).toBe('{"aspectRatio":"3:4"}')
  expect(calls).toEqual([])
})

test('sur mobile et sans animation, les deux pages restent lisibles', async ({ page }) => {
  await page.setViewportSize({ width: 320, height: 640 })
  await page.emulateMedia({ reducedMotion: 'reduce' })
  await page.goto('/epreuves')
  await page.getByRole('button', { name: 'Huile' }).click()
  const first = page.locator('#page-0')
  await expect(first).toHaveAttribute('alt', /Grenade militaire/)
  await expect(page.locator('#page-1')).toHaveAttribute('alt', /grains rubis/)
  await expect(page.locator('#livre [inert]')).toBeEmpty()
  expect(await page.evaluate(() => document.documentElement.scrollWidth)).toBe(320)
  expect(await page.locator('#livre').evaluate(el => el.getAnimations({ subtree: true }).length)).toBe(0)
})
