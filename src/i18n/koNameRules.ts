/**
 * How an English name of the game reads in Korean: the official name where PokeAPI has one (`names`, from
 * `scripts/koNames.mjs`), and the game's own forms built from it (Megas, regional forms, Formes).
 */

export type KoDict = {
  readonly species: Readonly<Record<string, string>>
  readonly moves: Readonly<Record<string, string>>
  readonly items: Readonly<Record<string, string>>
  readonly abilities: Readonly<Record<string, string>>
}

/** Names PokeAPI spells otherwise, or the game made up. */
const EXTRA: Readonly<Record<string, string>> = {
  'Up-Grade': '업그레이드',
  'Berry Pouch': '나무열매 주머니',
  Incense: '향로',
  "Dragon's Maw": '용의턱',
  'Forme Change': '폼체인지',
  'Hoopa Unbound': '굴레를 벗어난 후파',
  'Eternal Floette': '영원의 꽃 플라엣테',
  'Antique Polteageist': '진품 포트데스',
  'Mystery Box': '이상한박스',
  'Pink Diamond': '핑크다이아몬드',
  'Health Wing': '체력날개',
  'Muscle Wing': '근력날개',
  'Resist Wing': '저항력날개',
  'Swift Wing': '순발력날개',
  'Pretty Wing': '아름다운날개',
  'Item Ball': '도구볼',
  'Berry Tree': '나무열매 나무',
  'Tall Grass': '풀숲',
  "Jack-o'-lantern": '잭오랜턴',
  // Regions.
  Kanto: '관동',
  Johto: '성도',
  Hoenn: '호연',
  Sinnoh: '신오',
  Unova: '하나',
  Kalos: '칼로스',
  Alola: '알로라',
  Galar: '가라르',
  Paldea: '팔데아',
  Hisui: '히스이',
}

/** Vivillon's wing patterns (only for its patterns: other tables use some of these words for other things). */
export const VIVILLON_KO: Readonly<Record<string, string>> = {
  Meadow: '화원의모양',
  'Icy Snow': '빙설의모양',
  Polar: '설국의모양',
  Tundra: '설원의모양',
  Continental: '대륙의모양',
  Garden: '정원의모양',
  Elegant: '고아의모양',
  Modern: '모던한모양',
  Marine: '마린의모양',
  Archipelago: '군도의모양',
  'High Plains': '황야의모양',
  Sandstorm: '사진의모양',
  River: '대하의모양',
  Monsoon: '스콜의모양',
  Savanna: '사바나의모양',
  Sun: '태양의모양',
  Ocean: '오션의모양',
  Jungle: '정글의모양',
  Fancy: '팬시한모양',
  'Poké Ball': '몬스터볼의모양',
}

const REGIONS: Readonly<Record<string, string>> = { Alolan: '알로라', Galarian: '가라르', Hisuian: '히스이', Paldean: '팔데아' }

/** What a form's parentheses say (`Dialga (Origin Forme)`). */
const FORMS: Readonly<Record<string, string>> = {
  'Origin Forme': '오리진폼',
  'Therian Forme': '영물폼',
  'Incarnate Forme': '화신폼',
  'Terastal Form': '테라스탈폼',
  'Stellar Form': '스텔라폼',
  Blaze: '블레이즈종',
  Aqua: '워터종',
  Combat: '컴뱃종',
}

const apostrophes = (s: string) => s.replace(/[’‘]/g, "'")

/** The Korean for a name, or null where there's none (the English stays). */
export const koName = (dict: KoDict, raw: string): string | null => {
  const name = apostrophes(raw).trim()
  const plain = EXTRA[name] ?? dict.species[name] ?? dict.moves[name] ?? dict.items[name] ?? dict.abilities[name]
  if (plain) return plain
  const species = (s: string) => dict.species[s] ?? EXTRA[s] ?? null
  // Mega Charizard X → 메가리자몽X, Primal Kyogre → 원시가이오가 (the games write them as one word).
  const mega = /^(Mega|Primal) (.+?)(?: ([XYZ]))?$/.exec(name)
  if (mega) {
    const base = species(mega[2]!)
    if (base) return `${mega[1] === 'Mega' ? '메가' : '원시'}${base}${mega[3] ?? ''}`
  }
  const regional = /^(Alolan|Galarian|Hisuian|Paldean) (.+)$/.exec(name)
  if (regional) {
    const base = koName(dict, regional[2]!)
    if (base) return `${REGIONS[regional[1]!]} ${base}`
  }
  const form = /^(.+) \((.+)\)$/.exec(name)
  if (form) {
    const base = koName(dict, form[1]!)
    if (base) return `${base}(${FORMS[form[2]!] ?? form[2]})`
  }
  // Zygarde 10%, Zygarde Complete: the species, then the rest as written.
  const lead = /^(\S+) (.+)$/.exec(name)
  if (lead) {
    const base = species(lead[1]!)
    if (base) return `${base} ${lead[2] === 'Complete' ? '퍼펙트폼' : lead[2]}`
  }
  return null
}
