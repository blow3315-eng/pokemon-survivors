/**
 * Korean particles follow the word before them (파이리가, 리자몽이): the Korean lines are written with both
 * forms, `이(가)`, `을(를)`, `은(는)`, `와(과)`, `(으)로`, and this picks the one that fits once the name is in.
 */

/** Whether a syllable ends in a consonant (받침), and whether that consonant is ㄹ (which takes `로`, not `으로`). */
const ending = (c: string): { batchim: boolean; rieul: boolean } | null => {
  const code = c.charCodeAt(0)
  if (code >= 0xac00 && code <= 0xd7a3) {
    const jong = (code - 0xac00) % 28
    return { batchim: jong !== 0, rieul: jong === 8 }
  }
  // Digits as read in Korean: 영 일 이 삼 사 오 육 칠 팔 구.
  const digit = '0123456789'.indexOf(c)
  if (digit >= 0) return { batchim: [true, true, false, true, false, false, true, true, true, false][digit]!, rieul: [false, true, false, false, false, false, false, true, true, false][digit]! }
  return null
}

const PAIRS: Readonly<Record<string, readonly [string, string]>> = {
  '이(가)': ['이', '가'],
  '을(를)': ['을', '를'],
  '은(는)': ['은', '는'],
  '와(과)': ['과', '와'],
  '과(와)': ['과', '와'],
  '이(나)': ['이나', '나'],
}

/** The last letter before a particle, past markup (`*`, `_`) and closing brackets. */
const lastLetter = (s: string, end: number) => {
  for (let i = end - 1; i >= 0; i--) if (!'*_)]」 '.includes(s[i]!)) return s[i]!
  return ''
}

/** Picks every particle's form in a line; a word it can't read (Latin letters) keeps the vowel form. */
export const fixJosa = (line: string): string =>
  line.replace(/이\(가\)|을\(를\)|은\(는\)|와\(과\)|과\(와\)|이\(나\)|\(으\)로/g, (match, offset: number) => {
    const e = ending(lastLetter(line, offset))
    if (match === '(으)로') return e?.batchim && !e.rieul ? '으로' : '로'
    const [after, vowel] = PAIRS[match]!
    return e?.batchim ? after : vowel
  })
