import { expect, test } from '@playwright/test'

test.describe('accueil Les Épreuves', () => {
  test('le saut de ligne ajouté par Netlify dans head ne rompt pas l’hydratation', async ({ page }) => {
    const errors: string[] = []
    page.on('pageerror', error => errors.push(error.message))
    page.on('console', message => {
      if (message.type() === 'error' && /hydrat|#418/i.test(message.text())) errors.push(message.text())
    })
    // Insérer le même nœud texte pendant l’analyse du HTML, avant le démarrage de React.
    await page.addInitScript(() => {
      const observer = new MutationObserver(() => {
        const charset = document.querySelector('meta[charset]')
        if (!charset) return
        observer.disconnect()
        charset.after('\n', document.createComment(' Netlify '))
      })
      observer.observe(document, { childList: true, subtree: true })
    })
    await page.goto('/')
    await expect.poll(() => page.evaluate(() => document.head.innerHTML.includes('<!-- Netlify -->'))).toBe(true)
    await page.getByRole('button', { name: 'Tirage suivant' }).click()
    await expect(page.getByLabel('Premier modèle')).toHaveValue('nano-banana-3')
    expect(errors).toEqual([])
  })

  test('une seule page indexable, avec huit tirages et les données structurées rendues sur le serveur', async ({ browser }) => {
    const page = await browser.newPage({ javaScriptEnabled: false })
    await page.goto('/')
    await expect(page.locator('h1')).toHaveCount(1)
    await expect(page.locator('h1')).toHaveText(/Un prompt\.\s*Huit visions\./)
    await expect(page.locator('header img')).toHaveCount(8)
    await expect(page.locator('link[rel="canonical"]')).toHaveAttribute('href', 'https://obskura.netlify.app')
    await expect(page.locator('meta[name="robots"]')).toHaveAttribute('content', 'index, follow')
    const ld = JSON.parse((await page.locator('script[type="application/ld+json"]').textContent()) ?? '{}')
    expect(ld['@type']).toBe('SoftwareApplication')
    expect(ld.description).toBe(await page.locator('meta[name="description"]').getAttribute('content'))
    await page.close()
  })

  test('l’ancien lien de validation redirige définitivement vers la racine', async ({ request }) => {
    const response = await request.get('/epreuves', { maxRedirects: 0 })
    expect(response.status()).toBe(308)
    expect(response.headers().location).toBe('/')
  })

  test('choisir un modèle actualise la requête et omet les paramètres ignorés', async ({ page }) => {
    await page.goto('/')
    await page.getByLabel('Premier modèle').selectOption('gpt-image-2.6-sunburst')
    await page.getByText('Voir les deux requêtes').click()
    const body = page.locator('pre').first()
    await expect(body).toContainText('gpt-image-2.6-sunburst')
    await expect(body).toContainText('"size": "1536x864"')
    await expect(body).not.toContainText('"seed"')
  })

  test('les flèches du clavier changent le tirage actif et la série', async ({ page }) => {
    await page.goto('/')
    await page.getByRole('button', { name: /Agrandir le tirage/ }).press('ArrowRight')
    await expect(page.getByLabel('Premier modèle')).toHaveValue('nano-banana-3')
    await page.getByRole('button', { name: 'Estampe', exact: true }).press('ArrowRight')
    await expect(page.getByRole('button', { name: 'Huile' })).toBeFocused()
    await expect(page.locator('header img[src*="bougie"]')).toHaveCount(8)
  })

  test('ouvrir directement l’atelier ne préremplit pas le prompt', async ({ page }) => {
    await page.goto('/')
    await page.getByRole('banner').getByRole('link', { name: 'Ouvrir l’atelier' }).click()
    await expect(page).toHaveURL(/\/app$/)
    await expect(page.getByLabel('Prompt', { exact: true })).toHaveValue('')
  })

  test('robots et sitemap répondent', async ({ request }) => {
    expect(await (await request.get('/robots.txt')).text()).toContain('Sitemap: https://obskura.netlify.app/sitemap.xml')
    expect(await (await request.get('/sitemap.xml')).text()).toContain('<loc>https://obskura.netlify.app/</loc>')
  })
})
