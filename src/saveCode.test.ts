import { describe, expect, it } from 'vitest'
import { decodeSaveCode, encodeSaveCode } from './saveCode'

describe('save code', () => {
  const save = JSON.stringify({ coins: 1234, unlocked: ['charmander', 'pichu'], name: 'Ash ✨' })

  it('gives back the same save, line breaks and spaces pasted along included', () => {
    const code = encodeSaveCode(save)
    expect(decodeSaveCode(code)).toBe(save)
    expect(decodeSaveCode(`  ${code.slice(0, 10)}\n${code.slice(10)} `)).toBe(save)
  })

  it('refuses what is not a code', () => {
    expect(decodeSaveCode('')).toBeNull()
    expect(decodeSaveCode('hello')).toBeNull()
    expect(decodeSaveCode(encodeSaveCode(save).slice(0, -6))).toBeNull()
    expect(decodeSaveCode(encodeSaveCode('[1,2]'))).toBeNull()
  })
})
