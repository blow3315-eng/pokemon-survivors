import { ABILITIES } from '../data/abilities'
import { BRANCHES } from '../data/branches'
import { SPECIAL_COMPANIONS } from '../data/companions'
import { BUFFS, PROPS } from '../data/consumables'
import { CURSES } from '../data/curses'
import { DIG_TREASURES } from '../data/digTreasures'
import { DOMAINS } from '../data/domains'
import { ENEMIES } from '../data/enemies'
import { WINGS } from '../data/places'
import { ROSTER } from '../data/roster'
import { GA_BRANCHES_A, GA_FAMILIES_A } from '../data/gaFamiliesA'
import { GA_FAMILIES_B } from '../data/gaFamiliesB'
import { GA_BRANCHES_HOOK, GA_FAMILIES_HOOK } from '../data/gaFamiliesHook'
import { GA_FOSSILS } from '../data/gaFossils'
import { GA_MEGA_FAMILIES_A } from '../data/gaMegaFamiliesA'
import { HATCHLINGS, PLAYABLE } from '../data/hatchlings'
import { ITEMS } from '../data/items'
import { PATH_FORMS } from '../data/legendPaths'
import { LEGENDS } from '../data/legends'
import { MEGAS } from '../data/megas'
import { MEGA_BRANCHES_B, MEGA_FAMILIES_B } from '../data/megaFamiliesB'
import { OGERPON_MASKS } from '../data/mythicals'
import { REGIONAL_FAMILIES } from '../data/regionalFamilies'
import { ROCKET_FAMILIES } from '../data/rocketFamilies'
import { HIDEOUT_BOSSES as HIDEOUT_BOSSES_ROCKETHIDEOUT } from '../data/rocketHideout'
import { HIDEOUT_BOSSES as HIDEOUT_BOSSES_ROCKETHIDEOUTFOES } from '../data/rocketHideoutFoes'
import { SC_FAMILIES } from '../data/scFamilies'
import { SEASON_ONE_EGGS } from '../data/seasonOneEggs'
import { SEASON_ONE_KITS } from '../data/seasonOneKits'
import { BAG_ITEMS as BAG_ITEMS_SHOP, EVO_ITEMS } from '../data/shop'
import { REGIONS, STARTERS } from '../data/starters'
import { DIAMOND_POLL, POLL, POLLS } from '../data/supporters'
import { CARAVAN, CARPENTER, STALLS, TAILOR } from '../data/visitors'
import { VIVILLON_PATTERNS } from '../data/vivillon'
import { BAG_ITEMS as BAG_ITEMS_BAG } from '../game/bag'
import { CONSUMABLES } from '../game/consumables'
import { DUO_MOVES } from '../game/duoMoves'
import { EGG_MOVES_2 } from '../game/eggMoves2'
import { EGG_MOVES_3 } from '../game/eggMoves3'
import { FOSSIL_KIT_MOVES } from '../game/fossilKitMoves'
import { GA_HOOK_MOVES } from '../game/gaHookMoves'
import { GA_KIT_A_MOVES } from '../game/gaKitAMoves'
import { GA_KIT_B_MOVES } from '../game/gaKitBMoves'
import { GA_KIT_MA_MOVES } from '../game/gaKitMAMoves'
import { GALLOP_MOVES } from '../game/gallopMoves'
import { LEGENDARY_MOVES } from '../game/legendaryMoves'
import { LEGENDARY_MOVES_2 } from '../game/legendaryMoves2'
import { LEGENDARY_MOVES_3 } from '../game/legendaryMoves3'
import { LEGENDARY_MOVES_4 } from '../game/legendaryMoves4'
import { LEGENDARY_MOVES_5 } from '../game/legendaryMoves5'
import { LEGENDARY_MOVES_6 } from '../game/legendaryMoves6'
import { MEGA_KIT_B_MOVES } from '../game/megaKitBMoves'
import { UPGRADES } from '../game/meta'
import { MOVES } from '../game/moves'
import { PATH_LEGEND_MOVES } from '../game/pathLegendMoves'
import { REGIONAL_MOVES } from '../game/regionalMoves'
import { ROCKET_KIT_MOVES } from '../game/rocketKitMoves'
import { SC_KIT_MOVES } from '../game/scKitMoves'
import { SEASON_ONE_EGG_MOVES } from '../game/seasonOneEggMoves'
import { SEASON_ONE_KIT_MOVES } from '../game/seasonOneKitMoves'
import { SHOP_TM_MOVES } from '../game/shopTmMoves'
import { SHOP_TM_MOVES_2 } from '../game/shopTmMoves2'
import { SIGNATURE_MOVES } from '../game/signatureMoves'
import { SKETCH_MOVES } from '../game/sketch'
import { SPECIALS } from '../game/special'
import { TM_MOVES } from '../game/tmMoves'
import { ULTRA_MOVES } from '../game/ultraMoves'
import { VERB_EVOLVED_MOVES } from '../game/verbEvolutions'
import names from './ko/names.generated.json'
import { koName, VIVILLON_KO, type KoDict } from './koNameRules'

const ROOTS: readonly unknown[] = [
  PROPS,
  REGIONS,
  WINGS,
  ROSTER,
  ABILITIES,
  BRANCHES,
  SPECIAL_COMPANIONS,
  BUFFS,
  CURSES,
  DIG_TREASURES,
  DOMAINS,
  ENEMIES,
  GA_BRANCHES_A,
  GA_FAMILIES_A,
  GA_FAMILIES_B,
  GA_BRANCHES_HOOK,
  GA_FAMILIES_HOOK,
  GA_FOSSILS,
  GA_MEGA_FAMILIES_A,
  HATCHLINGS,
  PLAYABLE,
  ITEMS,
  PATH_FORMS,
  LEGENDS,
  MEGAS,
  MEGA_BRANCHES_B,
  MEGA_FAMILIES_B,
  OGERPON_MASKS,
  REGIONAL_FAMILIES,
  ROCKET_FAMILIES,
  HIDEOUT_BOSSES_ROCKETHIDEOUT,
  HIDEOUT_BOSSES_ROCKETHIDEOUTFOES,
  SC_FAMILIES,
  SEASON_ONE_EGGS,
  SEASON_ONE_KITS,
  BAG_ITEMS_SHOP,
  EVO_ITEMS,
  STARTERS,
  DIAMOND_POLL,
  POLL,
  POLLS,
  CARAVAN,
  CARPENTER,
  STALLS,
  TAILOR,
  VIVILLON_PATTERNS,
  BAG_ITEMS_BAG,
  CONSUMABLES,
  DUO_MOVES,
  EGG_MOVES_2,
  EGG_MOVES_3,
  FOSSIL_KIT_MOVES,
  GA_HOOK_MOVES,
  GA_KIT_A_MOVES,
  GA_KIT_B_MOVES,
  GA_KIT_MA_MOVES,
  GALLOP_MOVES,
  LEGENDARY_MOVES,
  LEGENDARY_MOVES_2,
  LEGENDARY_MOVES_3,
  LEGENDARY_MOVES_4,
  LEGENDARY_MOVES_5,
  LEGENDARY_MOVES_6,
  MEGA_KIT_B_MOVES,
  UPGRADES,
  MOVES,
  PATH_LEGEND_MOVES,
  REGIONAL_MOVES,
  ROCKET_KIT_MOVES,
  SC_KIT_MOVES,
  SEASON_ONE_EGG_MOVES,
  SEASON_ONE_KIT_MOVES,
  SHOP_TM_MOVES,
  SHOP_TM_MOVES_2,
  SIGNATURE_MOVES,
  SKETCH_MOVES,
  SPECIALS,
  TM_MOVES,
  ULTRA_MOVES,
  VERB_EVOLVED_MOVES,
]


/**
 * The game's data tables (Pokémon, moves, items, abilities and the families and forms built on them) read
 * their `name`s at render time all over the UI, so Korean rewrites those names in place rather than in every
 * screen: `localizeNames(true)` once the Korean messages load, `localizeNames(false)` back to the English.
 * Only display names change: the simulation never reads them (its state and replays stay the same).
 */

const DICT: KoDict = names

/** Every object whose `name` was rewritten, with its English. */
const english = new Map<Record<string, unknown>, string>()

const isObject = (v: unknown): v is Record<string, unknown> => typeof v === 'object' && v !== null

/** Each object reachable from the tables, once (functions and other values are skipped). */
const walk = (root: unknown, visit: (o: Record<string, unknown>) => void, seen: Set<unknown>, depth = 0) => {
  if (!isObject(root) || seen.has(root) || depth > 8) return
  seen.add(root)
  if (root instanceof Map || root instanceof Set) {
    for (const v of root.values()) walk(v, visit, seen, depth + 1)
    return
  }
  visit(root)
  for (const v of Object.values(root)) walk(v, visit, seen, depth + 1)
}

let korean = false

export const localizeNames = (on: boolean) => {
  if (on === korean) return
  korean = on
  if (!on) {
    for (const [o, name] of english) o.name = name
    english.clear()
    return
  }
  const seen = new Set<unknown>()
  for (const root of ROOTS)
    walk(
      root,
      (o) => {
        if (typeof o.name !== 'string' || english.has(o)) return
        const ko = (root === VIVILLON_PATTERNS && VIVILLON_KO[o.name]) || koName(DICT, o.name)
        if (ko === null) return
        english.set(o, o.name)
        o.name = ko
      },
      seen,
    )
}

/** A name drawn on its own (a speaker's, `ui/dialogue.ts`), in Korean while Korean is on. */
export const shownName = (name: string) => (korean ? (koName(DICT, name) ?? name) : name)
