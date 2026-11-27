import { deflateSync, inflateSync } from 'fflate'
import { RULES_VERSION } from './game/replay'
import { decodeSnapshot, restore, snapshot, SNAPSHOT_FORMAT } from './game/snapshot'
import type { Game } from './game/types'

/**
 * Save and resume for a solo run: the whole simulation (`game/snapshot.ts`)
 * plus the shell's side of the run (what it already banked, the missions as
 * they began...), deflated into one localStorage entry. A save is one-shot:
 * resuming takes it out, and any run that ends clears it, so a run is never
 * resumed twice nor banked twice. A save from another rules version (the game
 * updated in between) is dropped: it would play by other rules.
 */

const KEY = 'ps:runSave'
/** Bump when the stored record's layout changes. */
const VERSION = 1

/** What the title shows about a save before it's opened. */
export type RunSaveInfo = { starter: string; time: number; savedAt: number }

type Stored = RunSaveInfo & { v: number; rules: number; format: number; game: string; shell: string }

const toBase64 = (bytes: Uint8Array) => {
  let s = ''
  for (let i = 0; i < bytes.length; i += 0x8000) s += String.fromCharCode(...bytes.subarray(i, i + 0x8000))
  return btoa(s)
}

const fromBase64 = (b64: string) => {
  const s = atob(b64)
  const bytes = new Uint8Array(s.length)
  for (let i = 0; i < s.length; i++) bytes[i] = s.charCodeAt(i)
  return bytes
}

/** Packs a run into the stored text. `shell` may hold Maps and Sets: it goes through the snapshot walker too. */
export const encodeRun = (game: Game, shell: object, savedAt = Date.now()): string => {
  const record: Stored = {
    v: VERSION,
    rules: RULES_VERSION,
    format: SNAPSHOT_FORMAT,
    starter: game.player.starter,
    time: game.time,
    savedAt,
    game: toBase64(deflateSync(snapshot(game))),
    shell: toBase64(deflateSync(snapshot(shell as unknown as Game))),
  }
  return JSON.stringify(record)
}

const parse = (text: string | null): Stored | null => {
  if (!text) return null
  try {
    const r = JSON.parse(text) as Stored
    if (r.v !== VERSION || r.rules !== RULES_VERSION || r.format !== SNAPSHOT_FORMAT) return null
    return r
  } catch {
    return null
  }
}

/** Unpacks what `encodeRun` wrote, or null for a save this build can't play. */
export const decodeRun = <S>(text: string | null): { info: RunSaveInfo; game: Game; shell: S } | null => {
  const r = parse(text)
  if (!r) return null
  try {
    const game = restore(inflateSync(fromBase64(r.game)))
    const shell = decodeSnapshot(inflateSync(fromBase64(r.shell))).state as S
    return { info: { starter: r.starter, time: r.time, savedAt: r.savedAt }, game, shell }
  } catch {
    return null
  }
}

/* ---------------- Storage ---------------- */

/** Writes the run's save; false when it didn't fit (or storage is blocked). */
export const writeRunSave = (game: Game, shell: object): boolean => {
  try {
    localStorage.setItem(KEY, encodeRun(game, shell))
    return true
  } catch {
    return false
  }
}

/** The save's header, without unpacking the game; null when there's none this build can play (such a save is dropped). */
export const peekRunSave = (): RunSaveInfo | null => {
  try {
    const text = localStorage.getItem(KEY)
    const r = parse(text)
    if (!r && text) localStorage.removeItem(KEY)
    return r && { starter: r.starter, time: r.time, savedAt: r.savedAt }
  } catch {
    return null
  }
}

/** Takes the save out and unpacks it (one-shot: it's gone from storage either way). */
export const takeRunSave = <S>() => {
  try {
    const text = localStorage.getItem(KEY)
    localStorage.removeItem(KEY)
    return decodeRun<S>(text)
  } catch {
    return null
  }
}

export const clearRunSave = () => {
  try {
    localStorage.removeItem(KEY)
  } catch {
    // Blocked storage holds no save anyway.
  }
}
