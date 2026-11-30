import { hansDeep, loadHans } from './hans'
import type { Messages } from './pt'

export type { Messages }

/** Supported languages, in menu order. `name` is always shown in its own language. */
export const LOCALES = {
  pt: { name: 'Português', short: 'PT', tag: 'pt-BR' },
  en: { name: 'English', short: 'EN', tag: 'en-US' },
  es: { name: 'Español', short: 'ES', tag: 'es-419' },
  fr: { name: 'Français', short: 'FR', tag: 'fr-FR' },
  zh: { name: '繁體中文', short: '繁中', tag: 'zh-TW' },
  zhHans: { name: '简体中文', short: '简中', tag: 'zh-CN' },
} as const satisfies Record<string, { name: string; short: string; tag: string }>

export type Locale = keyof typeof LOCALES

/**
 * The game's languages: the site's, plus Korean (a fork's own: no site pages, `ko.ts` lays the Korean written
 * so far over the English). Where the game reaches the site (links, routes) Korean goes as English (`locale`).
 */
export const GAME_LOCALES = {
  ...LOCALES,
  ko: { name: '한국어', short: '한', tag: 'ko-KR' },
} as const satisfies Record<string, { name: string; short: string; tag: string }>

export type GameLocale = keyof typeof GAME_LOCALES

/** The languages text tables are written in: Simplified Chinese is made from the Traditional (`hans.ts`). */
export type Written = Exclude<Locale, 'zhHans'>

/**
 * Each language's messages in a chunk of its own: the game downloads only the
 * one it shows (the site's build-time pages read them all from `./messages`).
 */
const CATALOGS: Record<GameLocale, () => Promise<Messages>> = {
  pt: () => import('./pt').then((m) => m.pt),
  en: () => import('./en').then((m) => m.en),
  es: () => import('./es').then((m) => m.es),
  fr: () => import('./fr').then((m) => m.fr),
  zh: () => import('./zh').then((m) => m.zh),
  zhHans: async () => {
    const [{ zh }] = await Promise.all([import('./zh'), loadHans()])
    return hansDeep(zh)
  },
  ko: () => import('./ko').then((m) => m.ko),
}

const loaded: Partial<Record<GameLocale, Messages>> = {}

/** Loads a language's messages once (a failed load, a stale chunk after a deploy, can be retried). */
export const loadLocale = async (l: GameLocale): Promise<Messages> => {
  const messages = (loaded[l] ??= await CATALOGS[l]())
  if (l === current) await syncNames(l)
  return messages
}

let namesLoaded = false

/**
 * Korean shows the official Korean names of Pokémon, moves, items and abilities: `koNames.ts` rewrites the
 * data tables' `name`s in place, and puts the English back when the language changes again.
 */
const syncNames = async (l: GameLocale) => {
  if (l !== 'ko' && !namesLoaded) return
  const names = await import('./koNames')
  namesLoaded = true
  names.localizeNames(l === 'ko')
  nameShown = names.shownName
}

let nameShown = (name: string) => name

/** A name drawn on its own (a speaker's), in Korean while Korean is on; `koNames.ts` stays a lazy chunk. */
export const shownName = (name: string) => nameShown(name)

export const LOCALE_IDS = Object.keys(LOCALES) as Locale[]

/** The languages the game's own menu offers, in order. */
export const GAME_LOCALE_IDS = Object.keys(GAME_LOCALES) as GameLocale[]

const KEY = 'ps:lang'

const isLocale = (v: unknown): v is Locale => typeof v === 'string' && v in LOCALES

const isGameLocale = (v: unknown): v is GameLocale => typeof v === 'string' && v in GAME_LOCALES

/**
 * A language tag's locale (`pt-PT` → pt, `es-MX` → es), or null. Chinese goes by script: Traditional for
 * `Hant` and Taiwan, Hong Kong and Macau, Simplified for the rest (`zh-CN`, `zh-SG`, `zh-Hans`). A locale id
 * (a page's `data-locale`) is itself: a bare `zh` is the Traditional page's.
 */
const localeOfTag = (tag: string): Locale | null => {
  if (isLocale(tag)) return tag
  const [lang = '', ...rest] = tag.toLowerCase().split(/[-_]/)
  if (lang === 'zh') return rest.some((p) => p === 'hant' || p === 'tw' || p === 'hk' || p === 'mo') ? 'zh' : 'zhHans'
  return isLocale(lang) ? lang : null
}

/** Saved choice first, then the first browser language we support, else English. */
export const detectLocale = (saved: string | null, languages: readonly string[]): GameLocale =>
  isGameLocale(saved) ? saved : (languages.map(gameLocaleOfTag).find((l) => l !== null) ?? 'en')

/** A browser language's game locale: Korean (`ko-KR`) too. */
const gameLocaleOfTag = (tag: string): GameLocale | null => (tag.toLowerCase().split(/[-_]/)[0] === 'ko' ? 'ko' : localeOfTag(tag))

const readSaved = () => {
  try {
    return localStorage.getItem(KEY)
  } catch {
    return null
  }
}

/**
 * A localized page (`/es/` sets `data-locale`) beats the browser language: search visitors play in the language they searched in.
 * `/en/` doesn't set it: it's the x-default page, which search shows a Spanish browser when `/es/` doesn't rank, so the browser decides there.
 */
const preferredLanguages = (): readonly string[] => {
  const page = globalThis.document?.documentElement.dataset.locale
  return page ? [page] : (globalThis.navigator?.languages ?? [])
}

/** This fork plays in Korean until a language is picked in Ajustes (a classroom's Chromebooks may be set to any language). */
const FIRST_LOCALE: GameLocale = 'ko'

let current: GameLocale = detectLocale(readSaved(), [FIRST_LOCALE, ...preferredLanguages()])

/** The site's language for the one on show (Korean has no site pages: its links go to the English ones). */
export const locale = (): Locale => (current === 'ko' ? 'en' : current)

/** The language on show, Korean included. */
export const gameLocale = () => current

/** The language tag dates and numbers are written in (`ko-KR` for Korean, which `locale` sends as English). */
export const localeTag = () => GAME_LOCALES[current].tag

/**
 * Messages of the current language. Call it at render time, so a language switch shows up on the next render.
 * Empty until `loadLocale(locale())` lands: `main.ts` waits for it before booting. Never wait for it with a
 * top-level `await` here: Safari 26 ran the importers while this module was still suspended, with its exports undefined.
 */
export const t = (): Messages => loaded[current]!

/** Loads a language, then switches to it and remembers it. Screens re-render themselves (see `main.ts`). */
export const setLocale = async (next: GameLocale) => {
  await loadLocale(next)
  current = next
  await syncNames(next)
  document.documentElement.lang = GAME_LOCALES[next].tag
  try {
    localStorage.setItem(KEY, next)
  } catch {
    // Storage blocked: the choice just lasts this session.
  }
}

/** The language after `l`, wrapping around: the menus cycle through them. */
export const nextLocale = (l: Locale) => LOCALE_IDS[(LOCALE_IDS.indexOf(l) + 1) % LOCALE_IDS.length]!

const numberFormats = new Map<string, Intl.NumberFormat>()

/**
 * Whole number with the current language's thousands separator (`1.250`, `1,250`).
 * The HUD formats the run's ₽ every frame, so each language's formatter is built once.
 */
export const formatNumber = (n: number) => {
  const tag = GAME_LOCALES[current].tag
  let format = numberFormats.get(tag)
  if (!format) numberFormats.set(tag, (format = new Intl.NumberFormat(tag, { maximumFractionDigits: 0 })))
  return format.format(Math.round(n))
}

/** A number with up to `digits` decimals in the current language (`1,25` in pt and es, `1.25` in English). */
export const formatDecimal = (n: number, digits = 1) => n.toLocaleString(GAME_LOCALES[current].tag, { maximumFractionDigits: digits })

/** A `YYYY-MM-DD` day as day and month in the current language (`15/10`, `10/15`). */
export const formatDay = (day: string) => {
  const [y, m, d] = day.split('-').map(Number)
  return new Date(Date.UTC(y!, m! - 1, d!)).toLocaleDateString(GAME_LOCALES[current].tag, { day: '2-digit', month: '2-digit', timeZone: 'UTC' })
}

export const formatPokeDollars = (amount: number) => `₽ ${formatNumber(amount)}`

/** Big ₽ in short (`₽ 41,2M`, `₽ 50k`; below 1,000 in full), for the festival's pot and its milestones. */
export const formatPokeDollarsShort = (amount: number) =>
  amount >= 1_000_000 ? `₽ ${formatDecimal(Math.floor(amount / 100_000) / 10)}M` : amount >= 1_000 ? `₽ ${formatDecimal(Math.floor(amount / 100) / 10)}k` : formatPokeDollars(amount)

/** Whether the language on show is Chinese, either script (the CJK font, character wrapping). */
export const cjk = () => current === 'zh' || current === 'zhHans'

/** The language a text table is read in: Simplified Chinese reads the Traditional, converted (`inLanguage`). */
const written = (l: GameLocale): Written => (l === 'zhHans' ? 'zh' : l === 'ko' ? 'en' : l)

/** A table's text in the language on show, for tables read outside `t()`: Simplified Chinese gets the Traditional, converted. */
export const inLanguage = <T>(table: Readonly<Record<Written, T>> & { readonly ko?: T }): T =>
  current === 'zhHans' ? hansDeep(table.zh) : current === 'ko' ? (table.ko ?? table.en) : table[written(current)]
