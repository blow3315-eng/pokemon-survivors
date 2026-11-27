import { describe, expect, it } from 'vitest'
import * as dm from './engine/dmath'
import { chooseOffer, step } from './game/game'
import { UPGRADE_IDS, UPGRADES, type Ranks } from './game/meta'
import { startGame, TICK, type ReplayStart } from './game/replay'
import { stateHash } from './game/snapshot'
import type { Game } from './game/types'
import { decodeRun, encodeRun } from './runSave'

const MAX_RANKS = Object.fromEntries(UPGRADE_IDS.map((id) => [id, UPGRADES[id].maxRank])) as Ranks

/** A small bot: circles, picks the first card. */
const play = (g: Game, ticks: number) => {
  for (let t = 0; t < ticks && g.phase !== 'gameover' && g.phase !== 'victory'; t++) {
    if (g.phase !== 'playing' && g.phase !== 'evolving') {
      const offer = g.player.offers[0]
      if (offer) chooseOffer(g, offer)
      continue
    }
    step(g, { move: { x: dm.cos(g.now / 300), y: dm.sin(g.now / 300) }, special: t % 97 === 0, mega: false, lunge: false }, TICK)
    g.events.length = 0
  }
}

describe('run save', () => {
  it('a resumed run steps on exactly like the original', () => {
    const start: ReplayStart = { seed: 7, starter: 'charmander', difficulty: 'normal', ranks: MAX_RANKS, shiny: false, luckyEgg: false, outbreak: null, halloween: false, bag: [], view: { w: 480, h: 270 } }
    const g = startGame(start)
    play(g, 60 * 150)
    const shell = { paid: 120, dexBase: { seen: new Map([[4, 1]]) }, done: new Set(['a']) }
    const text = encodeRun(g, shell, 1)
    console.log(`save: ${(text.length / 1024).toFixed(1)} KB at ${Math.round(g.time)}s, ${g.enemies.length} foes`)
    const back = decodeRun<typeof shell>(text)!
    expect(back.info).toEqual({ starter: 'charmander', time: g.time, savedAt: 1 })
    expect(back.shell.paid).toBe(120)
    expect(back.shell.dexBase.seen.get(4)).toBe(1)
    expect(back.shell.done.has('a')).toBe(true)
    expect(stateHash(back.game)).toBe(stateHash(g))
    play(g, 60 * 60)
    play(back.game, 60 * 60)
    expect(stateHash(back.game)).toBe(stateHash(g))
  }, 60_000)

  it('drops a save it cannot read', () => {
    expect(decodeRun(null)).toBeNull()
    expect(decodeRun('{"v":1}')).toBeNull()
    expect(decodeRun('not json')).toBeNull()
  })
})
