// Extra WAV-5 cases on a phone held upright: mini map off, a boss on screen, the Arena.
// usage: node extra.mjs <label> <outDir>
import { chromium } from '/home/pedro/.t3/worktrees/pokemon-survivors/pedro-wav-5-notificacoe-8a7a5f67b9148ea6/node_modules/playwright/index.mjs'
import { mkdirSync } from 'node:fs'

const [label = 'after', out = '.evidence'] = process.argv.slice(2)
const dir = `${out}/${label}`
mkdirSync(dir, { recursive: true })
const URL = 'http://localhost:5175/'

const fire = (page) =>
  page.evaluate(async () => {
    const { runToast, clearToasts } = await import('/src/ui/toasts.ts')
    const root = document.querySelector('#ui')
    clearToasts(root)
    const plain = (html) => {
      const s = document.createElement('span')
      s.innerHTML = html
      return s
    }
    runToast(root, 'minor', plain('Você pegou <b>Charcoal</b>!'), 6000)
    runToast(root, 'minor', plain('Charmander aprendeu <b>Ember</b>!'), 6000)
    runToast(root, 'important', plain('Um <b>Snorlax</b> selvagem apareceu!'), 6000)
  })

const open = async (browser, settings, viewport = { width: 390, height: 844 }) => {
  const context = await browser.newContext({ viewport, deviceScaleFactor: 2, isMobile: true, hasTouch: true, locale: 'pt-BR' })
  const page = await context.newPage()
  await page.goto(URL)
  await page.waitForFunction(() => typeof window.ps === 'object', null, { timeout: 30000 })
  if (settings) {
    await page.evaluate((s) => localStorage.setItem('ps:settings', JSON.stringify(s)), settings)
    await page.reload()
    await page.waitForFunction(() => typeof window.ps === 'object', null, { timeout: 30000 })
  }
  await page.waitForTimeout(5000)
  return { context, page }
}

const startRun = async (page) => {
  await page.evaluate(() => window.ps.startRun('charmander'))
  await page.waitForFunction(() => !!window.ps.run()?.game, null, { timeout: 30000 })
  await page.waitForTimeout(3000)
  for (let i = 0; i < 4; i++) {
    const offer = page.locator('.offer').first()
    if (!(await offer.isVisible().catch(() => false))) break
    await offer.tap().catch(() => offer.click())
    await page.waitForTimeout(800)
  }
  await page.waitForTimeout(4000)
}

const browser = await chromium.launch()

{
  const { context, page } = await open(browser, { minimap: 'off' })
  await startRun(page)
  await fire(page)
  await page.waitForTimeout(1200)
  await page.screenshot({ path: `${dir}/extra-minimap-off.png` })
  await context.close()
}
{
  const { context, page } = await open(browser)
  await startRun(page)
  await page.evaluate(() => window.ps.boss('entei'))
  await page.waitForTimeout(4500)
  await fire(page)
  await page.waitForTimeout(1200)
  await page.screenshot({ path: `${dir}/extra-boss.png` })
  await context.close()
}
{
  const { context, page } = await open(browser, null)
  await page.evaluate(() => window.ps.versus('charmander', 'quick'))
  await page.waitForTimeout(16000)
  for (let i = 0; i < 3; i++) {
    const offer = page.locator('.offer').first()
    if (!(await offer.isVisible().catch(() => false))) break
    await offer.tap().catch(() => offer.click())
    await page.waitForTimeout(800)
  }
  await fire(page)
  await page.waitForTimeout(1200)
  await page.screenshot({ path: `${dir}/extra-arena.png` })
  await context.close()
}
{
  const { context, page } = await open(browser, null, { width: 844, height: 390 })
  await page.evaluate(() => window.ps.versus('charmander', 'quick'))
  await page.waitForTimeout(16000)
  for (let i = 0; i < 3; i++) {
    const offer = page.locator('.offer').first()
    if (!(await offer.isVisible().catch(() => false))) break
    await offer.tap().catch(() => offer.click())
    await page.waitForTimeout(800)
  }
  await fire(page)
  await page.waitForTimeout(1200)
  await page.screenshot({ path: `${dir}/extra-arena-landscape.png` })
  await context.close()
}
await browser.close()
console.log('done', dir)
