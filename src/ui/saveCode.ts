import { playSfx } from '../engine/audio'
import type { Input } from '../engine/input'
import { parseSaveData } from '../game/meta'
import { t } from '../i18n'
import { decodeSaveCode, encodeSaveCode } from '../saveCode'
import { h, later } from './dom'
import { loadSave, writeSave } from './save'
import { choiceDialog, type Screen } from './screens'
import { toast } from './toasts'
import { clearRunSave } from '../runSave'

/**
 * Ajustes > Jogo's progress code: this device's save as a code to copy or a
 * file to keep, and a field (or a file) for another device's code, which
 * replaces this save once confirmed and reloads the page on it.
 */
export const saveCodeScreen = (root: HTMLElement, input: Input, back: () => void): Screen => {
  const m = t().saveCode
  const code = encodeSaveCode(JSON.stringify(loadSave()))
  const mine = h('textarea', { class: 'field-input field-area save-code', rows: 3, readonly: true }, code)
  mine.value = code
  const copy = h('button', { class: 'btn', type: 'button' }, m.copy)
  const download = h('button', { class: 'btn', type: 'button' }, m.download)
  const theirs = h('textarea', { class: 'field-input field-area save-code', rows: 3, placeholder: m.placeholder })
  const picker = h('input', { type: 'file', accept: '.txt,text/plain', class: 'hidden' })
  const file = h('button', { class: 'btn', type: 'button' }, m.file)
  const load = h('button', { class: 'btn confirm', type: 'button' }, m.load)
  const cancel = h('button', { class: 'btn', type: 'button' }, m.back)
  const message = h('p', { class: 'field-message' })
  let closed = false
  let asking: Screen | null = null

  const say = (line: string) => {
    playSfx('denied')
    message.textContent = line
    message.classList.add('error')
  }

  copy.addEventListener('click', async () => {
    mine.select()
    try {
      await navigator.clipboard.writeText(code)
    } catch {
      document.execCommand('copy')
    }
    playSfx('select')
    toast(root, m.copied, 2400)
  })

  download.addEventListener('click', () => {
    playSfx('select')
    const day = new Date().toISOString().slice(0, 10)
    const a = h('a', { href: URL.createObjectURL(new Blob([code], { type: 'text/plain' })), download: `pokemon-survivors-${day}.txt` })
    a.click()
    later(() => URL.revokeObjectURL(a.href))
  })

  file.addEventListener('click', () => picker.click())
  picker.addEventListener('change', async () => {
    const chosen = picker.files?.[0]
    if (chosen) theirs.value = (await chosen.text()).trim()
    picker.value = ''
  })

  load.addEventListener('click', () => {
    const json = decodeSaveCode(theirs.value)
    if (json === null) return say(m.bad)
    message.textContent = ''
    message.classList.remove('error')
    playSfx('select')
    asking = choiceDialog(root, input, m.confirm, [m.yes, m.no], (i) => {
      asking?.dispose()
      asking = null
      if (i !== 0) return
      writeSave(parseSaveData(JSON.parse(json)))
      // A run saved on this device belongs to the progress being replaced.
      clearRunSave()
      location.reload()
    }, m.confirmNote)
  })

  const box = h(
    'div',
    { class: 'dialog box pop bug-form' },
    h('div', { class: 'dialog-title' }, m.title),
    h('p', { class: 'bug-lead' }, m.mine),
    h('span', { class: 'field-box' }, mine),
    h('div', { class: 'buttons' }, copy, download),
    h('p', { class: 'bug-lead' }, m.theirs),
    h('span', { class: 'field-box' }, theirs),
    picker,
    message,
    h('div', { class: 'buttons' }, file, load, cancel),
  )
  const el = h('div', { class: 'screen dim bug-screen' }, box)
  const dispose = () => {
    closed = true
    asking?.dispose()
    offKeys()
    el.remove()
  }
  const close = () => {
    if (closed || asking) return
    playSfx('select')
    dispose()
    later(back)
  }
  cancel.addEventListener('click', close)
  // Inside the fields the game's keys are off (see `createInput`), so Esc is caught here.
  box.addEventListener('keydown', (e) => e.key === 'Escape' && close())
  const offKeys = input.onKey((key) => key === 'Escape' && close())
  root.append(el)
  return { el, dispose, dim: 0.5 }
}
