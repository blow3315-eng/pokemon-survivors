// Evidence for WAV-5: run toasts on phones (portrait, landscape) and desktop.
// usage: node shots.mjs <label> <outDir>
import { chromium } from '/home/pedro/.t3/worktrees/pokemon-survivors/pedro-wav-5-notificacoe-8a7a5f67b9148ea6/node_modules/playwright/index.mjs'
import { mkdirSync } from 'node:fs'

const [label = 'before', out = '.evidence'] = process.argv.slice(2)
const dir = `${out}/${label}`
mkdirSync(dir, { recursive: true })
const URL = 'http://localhost:5175/'

const setups = [
  { name: 'portrait', viewport: { width: 390, height: 844 }, mobile: true, video: true },
  { name: 'portrait-se', viewport: { width: 375, height: 667 }, mobile: true },
  { name: 'landscape', viewport: { width: 844, height: 390 }, mobile: true, video: true },
  { name: 'desktop', viewport: { width: 1280, height: 800 }, mobile: false },
]

const fire = async (page) =>
  page.evaluate(async () => {
    const { runToast } = await import('/src/ui/toasts.ts')
    const root = document.querySelector('#ui')
    const item = (img, html) => {
      const s = document.createElement('span')
      s.className = 'item-toast'
      s.innerHTML = `<img src="${img}" alt="" class="shop-icon"><span>${html}</span>`
      return s
    }
    const plain = (html) => {
      const s = document.createElement('span')
      s.innerHTML = html
      return s
    }
    const list = [
      ['minor', item('/assets/items/charcoal.png', 'Você pegou <b>Charcoal</b>!'), 3200],
      ['minor', plain('Charmander aprendeu <b>Ember</b>!'), 3200],
      ['important', plain('Um <b>Snorlax</b> selvagem apareceu!'), 3600],
      ['minor', item('/assets/pokemon/4/portrait.png', 'Conquista: <b>Primeiro passo</b>'), 3200],
      ['minor', item('/assets/items/leftovers.png', 'Você pegou <b>Leftovers</b>!'), 3200],
      ['minor', item('/assets/items/rareCandy.png', '<b>Rare Candy</b>: sobe um nível na hora.'), 3200],
    ]
    for (const [imp, el, ms] of list) runToast(root, imp, el, ms)
  })

const browser = await chromium.launch()
for (const s of setups) {
  const context = await browser.newContext({
    viewport: s.viewport,
    deviceScaleFactor: 2,
    isMobile: s.mobile,
    hasTouch: s.mobile,
    locale: 'pt-BR',
    ...(s.video ? { recordVideo: { dir: `${dir}/video-${s.name}`, size: s.viewport } } : {}),
  })
  const page = await context.newPage()
  await page.goto(URL)
  await page.waitForFunction(() => typeof window.ps === 'object', null, { timeout: 30000 })
  await page.evaluate(() => {
    localStorage.setItem('ps:onboarding', JSON.stringify({ arm: 'control' }))
  })
  await page.waitForTimeout(5000)
  await page.evaluate(() => window.ps.startRun('charmander'))
  await page.waitForFunction(() => !!window.ps.run()?.game, null, { timeout: 30000 })
  await page.waitForTimeout(3000)
  // The first run opens on a move pick: take the first card (a tap) until the run plays.
  for (let i = 0; i < 4; i++) {
    const offer = page.locator('.offer').first()
    if (!(await offer.isVisible().catch(() => false))) break
    await offer.tap().catch(() => offer.click())
    await page.waitForTimeout(800)
  }
  await page.waitForTimeout(3000)
  await page.evaluate(() => window.ps.spawn('rattata', 6))
  // Clear whatever opened the run, so the shots show only our sequence.
  await page.evaluate(async () => {
    const { clearToasts } = await import('/src/ui/toasts.ts')
    clearToasts(document.querySelector('#ui'))
  })
  await fire(page)
  for (const [i, at] of [300, 1500, 3800, 6500].entries()) {
    await page.waitForTimeout(i === 0 ? at : at - [300, 1500, 3800, 6500][i - 1])
    await page.screenshot({ path: `${dir}/${s.name}-${i + 1}.png` })
  }
  // A decision screen (level-up offers) stays as it is.
  await page.waitForTimeout(3000)
  await page.evaluate(() => window.ps.offers())
  await page.waitForTimeout(800)
  await page.screenshot({ path: `${dir}/${s.name}-levelup.png` })
  await context.close()
}
await browser.close()
console.log('done', dir)
