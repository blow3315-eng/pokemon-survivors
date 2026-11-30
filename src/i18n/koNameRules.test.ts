import { describe, expect, it } from 'vitest'
import names from './ko/names.generated.json'
import { koName } from './koNameRules'

describe('koName', () => {
  it('reads the official Korean names', () => {
    expect(koName(names, 'Charmander')).toBe('파이리')
    expect(koName(names, 'Ember')).toBe('불꽃세례')
    expect(koName(names, 'Charcoal')).toBe('목탄')
    expect(koName(names, 'Blaze')).toBe('맹화')
    expect(koName(names, 'King’s Rock')).toBe(koName(names, "King's Rock"))
  })

  it('builds the forms from the species', () => {
    expect(koName(names, 'Mega Charizard X')).toBe('메가리자몽X')
    expect(koName(names, 'Primal Kyogre')).toBe('원시가이오가')
    expect(koName(names, 'Alolan Vulpix')).toBe('알로라 식스테일')
    expect(koName(names, 'Dialga (Origin Forme)')).toBe('디아루가(오리진폼)')
    expect(koName(names, 'Zygarde 10%')).toBe('지가르데 10%')
  })

  it('leaves what it has no Korean for', () => {
    expect(koName(names, 'Dragon Flare')).toBeNull()
  })
})
