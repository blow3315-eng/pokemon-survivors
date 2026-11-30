import { en } from './en'
import { KO_CORE } from './ko/core'
import { KO_DATA } from './ko/data'
import { KO_FORK_NAMES_1 } from './ko/forkNames1'
import { KO_FORK_NAMES_2 } from './ko/forkNames2'
import { KO_MOVE_DESCS_1 } from './ko/moveDescs1'
import { KO_MOVE_DESCS_2 } from './ko/moveDescs2'
import { KO_MOVE_DESCS_3 } from './ko/moveDescs3'
import { KO_FAMILIES } from './ko/families'
import { KO_LOBBY } from './ko/lobby'
import { KO_LEGENDS } from './ko/legends'
import { KO_MISSIONS } from './ko/missions'
import { KO_MOVE_LINES_1 } from './ko/moveLines1'
import { KO_MOVE_LINES_2 } from './ko/moveLines2'
import { KO_RUN } from './ko/run'
import { KO_PLAZA, KO_SHOP } from './ko/shop'
import { KO_SPECIALS } from './ko/specials'
import { KO_WORLD } from './ko/world'
import { fixJosa } from './koJosa'
import { koMoveLine } from './koMoveLines'
import type { Messages } from './pt'

/**
 * Korean, a fork's own language: English with the Korean written so far laid over it (`ko/*.ts`), so a
 * line nobody translated yet shows in English instead of breaking the type check. Pokémon, move, item and
 * ability names come from `koNames.ts`, not from here.
 */

/** A part of the messages: any key may be left out, at any depth. */
export type KoPart<T> = T extends (...args: never[]) => unknown
  ? T
  : T extends readonly (infer E)[]
    ? T | { readonly [i: number]: KoPart<E> }
    : T extends object
      ? { readonly [K in keyof T]?: KoPart<T[K]> }
      : T

const isPlain = (v: unknown): v is Record<string, unknown> => typeof v === 'object' && v !== null && !Array.isArray(v)

/** `base` with `over` laid on it, key by key (functions and arrays given whole are replaced; an array keyed by index is laid item by item). */
const overlay = <T>(base: T, over: KoPart<T> | undefined): T => {
  if (Array.isArray(base) && isPlain(over)) {
    const at: Record<string, unknown> = over
    return base.map((x: unknown, i) => (at[i] === undefined ? x : overlay(x, at[i] as KoPart<unknown>))) as T
  }
  if (!isPlain(base) || !isPlain(over)) return (over ?? base) as T
  const out: Record<string, unknown> = { ...base }
  for (const [k, v] of Object.entries(over)) if (v !== undefined) out[k] = overlay(out[k], v as KoPart<unknown>)
  return out as T
}

const PARTS: readonly KoPart<Messages>[] = [KO_CORE, KO_RUN, KO_DATA, KO_SPECIALS, KO_WORLD, KO_SHOP, KO_PLAZA, KO_MISSIONS, KO_LEGENDS, KO_FAMILIES, KO_LOBBY]

type Fork = { readonly fork: readonly { readonly name: string; readonly desc: string }[] }

/** Fork names and the lines read whole (those `koMoveLines.ts` can't read phrase by phrase), by their English. */
const FORK_NAMES: Readonly<Record<string, string>> = { ...KO_FORK_NAMES_1, ...KO_FORK_NAMES_2 }
const WHOLE_LINES: Readonly<Record<string, string>> = { ...KO_MOVE_LINES_1, ...KO_MOVE_LINES_2 }

const line = (s: string) => WHOLE_LINES[s] ?? koMoveLine(s) ?? s

/** An upgrade line in Korean (a fork's names and descriptions too). */
const upgradeLine = (u: unknown): unknown => {
  if (typeof u === 'string') return line(u)
  if (isPlain(u) && Array.isArray(u.fork)) return { fork: (u as Fork).fork.map((f) => ({ name: FORK_NAMES[f.name] ?? f.name, desc: line(f.desc) })) }
  return u
}

const laid = PARTS.reduce((m: Messages, part) => overlay<Messages>(m, part), en)

/** The moves' Korean descriptions, by id. */
const DESCS: Readonly<Record<string, string>> = { ...KO_MOVE_DESCS_1, ...KO_MOVE_DESCS_2, ...KO_MOVE_DESCS_3 }

/** The move cards: Korean descriptions where written, upgrade lines read phrase by phrase. */
const moves = Object.fromEntries(
  Object.entries(laid.moves).map(([id, move]) => [id, { ...move, description: DESCS[id] ?? move.description, upgrades: move.upgrades.map(upgradeLine) }]),
) as unknown as Messages['moves']

/** Every line with its particles fitted to the words put in (`koJosa.ts`): functions wrapped, strings fixed. */
const fitted = (v: unknown): unknown => {
  if (typeof v === 'string') return fixJosa(v)
  if (typeof v === 'function') {
    const f = v as (...args: unknown[]) => unknown
    return (...args: unknown[]) => fitted(f(...args))
  }
  if (Array.isArray(v)) return v.map(fitted)
  if (isPlain(v)) return Object.fromEntries(Object.entries(v).map(([k, x]) => [k, fitted(x)]))
  return v
}

export const ko = fitted({ ...laid, moves }) as Messages
