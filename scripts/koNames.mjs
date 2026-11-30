// Korean names for the Korean language (src/i18n/koNames.ts): the official Korean names of every species,
// move, item and ability, keyed by their English names, from PokeAPI's CSV dumps. Writes
// src/i18n/ko/names.generated.json. Run it again when PokeAPI adds names: `node scripts/koNames.mjs`.

import { writeFileSync } from 'node:fs'

const CSV = 'https://raw.githubusercontent.com/PokeAPI/pokeapi/master/data/v2/csv'
const ENGLISH = '9'
const KOREAN = '3'

/** Rows of a CSV as objects keyed by its header (quoted fields may hold commas). */
const parseCsv = (text) => {
  const rows = []
  let row = []
  let field = ''
  let quoted = false
  for (let i = 0; i < text.length; i++) {
    const c = text[i]
    if (quoted) {
      if (c === '"' && text[i + 1] === '"') (field += '"'), i++
      else if (c === '"') quoted = false
      else field += c
    } else if (c === '"') quoted = true
    else if (c === ',') row.push(field), (field = '')
    else if (c === '\n') row.push(field.replace(/\r$/, '')), rows.push(row), (row = []), (field = '')
    else field += c
  }
  if (field || row.length) row.push(field), rows.push(row)
  const [head, ...body] = rows
  return body.filter((r) => r.length > 1).map((r) => Object.fromEntries(head.map((k, i) => [k, r[i] ?? ''])))
}

/** English apostrophes and dashes as the game writes them. */
export const normalize = (s) => s.replace(/[’‘]/g, "'").trim()

/** A table's English → Korean names (the first Korean name wins where two ids share an English one). */
const names = async (table, idKey) => {
  const res = await fetch(`${CSV}/${table}.csv`)
  if (!res.ok) throw new Error(`${table}: ${res.status}`)
  const byId = new Map()
  for (const row of parseCsv(await res.text())) {
    const entry = byId.get(row[idKey]) ?? {}
    if (row.local_language_id === ENGLISH) entry.en = normalize(row.name)
    if (row.local_language_id === KOREAN) entry.ko = row.name.trim()
    byId.set(row[idKey], entry)
  }
  const out = {}
  for (const { en, ko } of byId.values()) if (en && ko && !(en in out)) out[en] = ko
  return Object.fromEntries(Object.entries(out).sort(([a], [b]) => a.localeCompare(b)))
}

const [species, moves, items, abilities] = await Promise.all([
  names('pokemon_species_names', 'pokemon_species_id'),
  names('move_names', 'move_id'),
  names('item_names', 'item_id'),
  names('ability_names', 'ability_id'),
])

writeFileSync(new URL('../src/i18n/ko/names.generated.json', import.meta.url), `${JSON.stringify({ species, moves, items, abilities })}\n`)
console.log(`species ${Object.keys(species).length}, moves ${Object.keys(moves).length}, items ${Object.keys(items).length}, abilities ${Object.keys(abilities).length}`)
