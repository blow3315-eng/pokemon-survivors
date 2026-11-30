import { describe, expect, it } from 'vitest'
import { fixJosa } from './koJosa'

describe('fixJosa', () => {
  it('picks each particle by the word before it', () => {
    expect(fixJosa('파이리이(가) 나타났다')).toBe('파이리가 나타났다')
    expect(fixJosa('리자몽이(가) 나타났다')).toBe('리자몽이 나타났다')
    expect(fixJosa('*불꽃세례*을(를) 배웠다')).toBe('*불꽃세례*를 배웠다')
    expect(fixJosa('리자드(으)로 진화')).toBe('리자드로 진화')
    expect(fixJosa('리자몽(으)로 진화')).toBe('리자몽으로 진화')
    expect(fixJosa('레벨 7(으)로')).toBe('레벨 7로')
    expect(fixJosa('레벨 3(으)로')).toBe('레벨 3으로')
    expect(fixJosa('물과 불꽃와(과) 풀')).toBe('물과 불꽃과 풀')
  })
})
