/**
 * Korean for the move cards' upgrade lines (`+3 damage`, `Recharges 0.3s faster; +20% area`): those lines
 * are short and made of a few hundred recurring phrases, so they're read phrase by phrase here instead of
 * written one by one. A line with any phrase this doesn't know stays in English, whole.
 */

/** Things a move has more of (`+1 seed`), singular and plural. */
const NOUNS: Readonly<Record<string, string>> = {
  seed: '씨앗', petal: '꽃잎', bomb: '폭탄', projectile: '투사체', orb: '구슬', bite: '물기', wave: '파동', ball: '볼',
  meteor: '유성', beam: '빔', jump: '점프', hit: '타격', target: '대상', beat: '박자', shard: '파편', heart: '하트',
  kick: '발차기', ring: '고리', blade: '칼날', spike: '가시', star: '별', leaf: '잎', bubble: '거품', bolt: '번개',
  needle: '바늘', rock: '바위', stone: '돌', shot: '탄', flame: '불꽃', wisp: '도깨비불', spore: '포자', punch: '펀치',
  slash: '베기', claw: '발톱', feather: '깃털', arrow: '화살', fang: '엄니', note: '음표', icicle: '고드름', shell: '껍질',
  bounce: '튕김', sphere: '구체', pulse: '파동', disc: '원반', sword: '검', copy: '분신', clone: '분신', minion: '부하',
  pillar: '기둥', column: '기둥', strike: '일격', slice: '베기', sting: '침', stinger: '독침', drop: '방울', droplet: '물방울',
  coin: '코인', card: '카드', mine: '지뢰', trap: '함정', ghost: '유령', bat: '박쥐', bird: '새', wing: '날개', cloud: '구름',
  tornado: '회오리', whirl: '소용돌이', vortex: '소용돌이', boulder: '바위', pebble: '돌멩이', gem: '보석', crystal: '수정',
  spark: '불꽃', ember: '불씨', fireball: '불덩이', web: '거미줄', thread: '실', vine: '덩굴', root: '뿌리', thorn: '가시',
  bone: '뼈', boomerang: '부메랑', hammer: '망치', fist: '주먹', tail: '꼬리', horn: '뿔', head: '머리', echo: '메아리',
  ripple: '물결', splash: '물보라', geyser: '간헐천', jet: '물줄기', ray: '광선', lance: '창', spear: '창', comet: '혜성',
  moon: '달', sun: '태양', egg: '알', mushroom: '버섯', pollen: '꽃가루', powder: '가루', snowball: '눈덩이', hail: '우박',
  bounceS: '튕김', chain: '사슬', link: '고리', step: '걸음', dash: '돌진', lunge: '돌진', pass: '왕복', loop: '고리',
  spin: '회전', turn: '회전', lap: '바퀴', round: '회', volley: '일제 사격', burst: '폭발', blast: '폭발', explosion: '폭발',
  quake: '지진', tremor: '진동', shockwave: '충격파', bolts: '번개', dart: '다트', bullet: '탄환', missile: '미사일',
  rocket: '로켓', torpedo: '어뢰', mirror: '거울', shield: '방패', barrier: '벽', wall: '벽', zone: '구역', field: '필드',
  puddle: '웅덩이', pool: '웅덩이', patch: '지대', trail: '자국', line: '줄', row: '줄', arc: '호', cone: '부채꼴',
  layer: '층', stack: '중첩', charge: '충전', foe: '적', enemy: '적', pierce: '관통', bounceTo: '튕김',
  barb: '가시', eruption: '분화', hop: '도약', gust: '돌풍', shuriken: '수리검', gear: '톱니', flower: '꽃', swing: '휘두르기',
  slap: '따귀', glob: '덩어리', puff: '훅', diamond: '다이아몬드', apple: '사과', plug: '플러그', jab: '찌르기', hand: '손',
  tear: '틈', cage: '감옥', arm: '팔', drill: '드릴', whirlwind: '회오리바람', nut: '너트', blow: '일격', quill: '가시',
}

const noun = (raw: string): string | null => {
  const w = raw.toLowerCase()
  return NOUNS[w] ?? NOUNS[w.replace(/(es|s)$/, '')] ?? NOUNS[w.replace(/ies$/, 'y')] ?? NOUNS[w.replace(/s$/, '')] ?? null
}

const STATUS: Readonly<Record<string, string>> = {
  burn: '화상', poison: '독', paralysis: '마비', paralyze: '마비', sleep: '잠듦', freeze: '얼음', slow: '둔화', confusion: '혼란',
  confuse: '혼란', status: '상태이상', condition: '상태이상', mark: '표식', seed: '씨뿌리기', weaken: '약화', flinch: '풀죽음',
}

const n = (s: string) => s.replace('−', '-')

type Rule = readonly [RegExp, (m: RegExpExecArray) => string | null]

/** One phrase each; `m[1]`… are the regex's groups. */
const RULES: readonly Rule[] = [
  [/^\+(\d+) damage$/, (m) => `대미지 +${m[1]}`],
  [/^[-−](\d+) damage$/, (m) => `대미지 -${m[1]}`],
  [/^\+(\d+)% area$/, (m) => `범위 +${m[1]}%`],
  [/^[-−](\d+)% area$/, (m) => `범위 -${m[1]}%`],
  [/^\+(\d+)% (reach|range)$/, (m) => `사거리 +${m[1]}%`],
  [/^\+(\d+)% power$/, (m) => `위력 +${m[1]}%`],
  [/^\+(\d+)% (?:speed|faster)$/, (m) => `속도 +${m[1]}%`],
  [/^[-−]([\d.]+) ?s cooldown$/, (m) => `재사용 대기 -${m[1]}초`],
  [/^\+([\d.]+) ?s cooldown$/, (m) => `재사용 대기 +${m[1]}초`],
  [/^([\d.]+) ?s (?:faster cooldown|less cooldown)$/, (m) => `재사용 대기 -${m[1]}초`],
  [/^(?:Cooldown|Recharges) ([\d.]+) ?s faster$/, (m) => `재사용 대기 -${m[1]}초`],
  [/^Recharges ([\d.]+) ?s (?:faster|quicker)$/, (m) => `재사용 대기 -${m[1]}초`],
  [/^\+([\d.]+) ?s duration$/, (m) => `지속 시간 +${m[1]}초`],
  [/^Lasts \+([\d.]+) ?s$/, (m) => `지속 시간 +${m[1]}초`],
  [/^(?:Lasts|Spins|Rampage|Stays|Burns|Holds) \+?([\d.]+) ?s(?: longer)?$/, (m) => `지속 시간 +${m[1]}초`],
  [/^\+(\d+)% duration$/, (m) => `지속 시간 +${m[1]}%`],
  [/^×([\d.]+) (?:on|vs) elites (?:and|&) bosses$/, (m) => `엘리트·보스에게 ×${m[1]}`],
  [/^stronger on elites and bosses$/, () => '엘리트·보스에게 더 강함'],
  [/^×([\d.]+) (?:on|vs) (?:foes with a status|afflicted foes|foes with a condition)$/, (m) => `상태이상인 적에게 ×${m[1]}`],
  [/^(?:Foes it (?:fells|faints)|Defeated foes|Fainted foes|fainted foes|Foes it defeats) (?:explode|burst)$/i, () => '쓰러뜨린 적이 폭발'],
  [/^Arcs to (\d+) more foes?$/, (m) => `적 ${m[1]}마리에게 더 튐`],
  [/^(?:Hits arc|Sparks jump|Hits jump) to (?:nearby foes|(\d+) neighbors?)$/, (m) => (m[1] ? `주변 적 ${m[1]}마리에게 튐` : '주변 적에게 튐')],
  [/^The hit jumps to (\d+) foes$/, (m) => `타격이 적 ${m[1]}마리에게 튐`],
  [/^Bounces to (?:other foes|(\d+) more foes?)$/, (m) => (m[1] ? `적 ${m[1]}마리에게 더 튕김` : '다른 적에게 튕김')],
  [/^Repeats at half damage$/, () => '절반 대미지로 한 번 더'],
  [/^Each cast echoes at half power$/, () => '쓸 때마다 절반 위력으로 메아리'],
  [/^Recasts at once \((\d+)%\)$/, (m) => `즉시 재시전 (${m[1]}%)`],
  [/^Finishes foes ≤(\d+)% HP$/, (m) => `HP ${m[1]}% 이하 적 즉사`],
  [/^Fells foes left with little HP$/, () => 'HP가 적게 남은 적 즉사'],
  [/^Leaves (?:hurting ground|a harmful trail|harmful ground)$/, () => '해로운 지대를 남김'],
  [/^(?:Its hits heal you|Heals part of the damage dealt|Some of the damage heals you)$/, () => '준 대미지 일부 회복'],
  [/^Splits in (?:two|(\d+)) on (?:a )?hit$/, (m) => `맞히면 ${m[1] ?? 2}개로 갈라짐`],
  [/^\+(\d+) pierce$/, (m) => `관통 +${m[1]}`],
  [/^Pierces \+(\d+) foes?$/, (m) => `관통 +${m[1]}`],
  [/^Also fires backwards$/, () => '뒤로도 발사'],
  [/^Chases the nearest foe$/, () => '가장 가까운 적을 쫓아감'],
  [/^Homes in on foes$/, () => '적을 유도해서 따라감'],
  [/^Pulls foes (?:in|into it)$/, () => '적을 끌어당김'],
  [/^Circles around you$/, () => '내 주위를 돎'],
  [/^Flies out and back$/, () => '날아갔다 돌아옴'],
  [/^faster$/, () => '더 빠름'],
  [/^\+(\d+)% (burn|poison|paralysis|sleep|freeze|slow|confusion|status|condition)(?: chance)?$/, (m) => `${STATUS[m[2]!]} 확률 +${m[1]}%`],
  [/^(\d+)% stronger (burn|poison|paralysis|status|conditions?)$/, (m) => `${STATUS[m[2]!.replace(/s$/, '')]} ${m[1]}% 강화`],
  [/^\+(\d+)% status damage$/, (m) => `상태이상 대미지 +${m[1]}%`],
  [/^\+(\d+)% (?:knockback|push)$/, (m) => `밀어내기 +${m[1]}%`],
  [/^(?:pushes|flings) (?:harder|farther)$/, () => '더 멀리 밀어냄'],
  [/^Foes that fall explode$/, () => '쓰러뜨린 적이 폭발'],
  [/^(?:Part of the damage heals you|Drains life)$/, () => '준 대미지 일부 회복'],
  [/^Leaves a trail that hurts$/, () => '해로운 자국을 남김'],
  [/^Leaves (corrosive|acid|poisoned|electrified|burning) ground$/, (m) => `${{ corrosive: '부식', acid: '산성', poisoned: '독', electrified: '전기', burning: '불타는' }[m[1]!]} 지대를 남김`],
  [/^(\d+)% bigger ([a-z]+)$/, (m) => { const w = noun(m[2]!); return w ? `${w} ${m[1]}% 더 크게` : null }],
  [/^(\d+)% faster cooldown$/, (m) => `재사용 대기 -${m[1]}%`],
  [/^(\d+)% slower cooldown$/, (m) => `재사용 대기 +${m[1]}%`],
  [/^\+(\d+)% (weaken|effect|trip) chance$/, (m) => `${{ weaken: '약화', effect: '효과', trip: '넘어뜨리기' }[m[2]!]} 확률 +${m[1]}%`],
  [/^\+(\d+)% of max HP per second$/, (m) => `초당 최대 HP의 ${m[1]}% 회복`],
  [/^Heals (\d+)% HP per second$/, (m) => `초당 HP ${m[1]}% 회복`],
  [/^(?:Throws|Slashes|Strikes|Repeats) again right after(?: \((\d+)%\))?$/, (m) => (m[1] ? `바로 한 번 더 (${m[1]}%)` : '바로 한 번 더')],
  [/^Repeats right after$/, () => '바로 한 번 더'],
  [/^Also (?:strikes behind|blows backward)$/, () => '뒤로도 공격'],
  [/^Charges faster$/, () => '더 빨리 충전'],
  [/^More damage to bosses and elites$/, () => '보스·엘리트에게 대미지 증가'],
  [/^\+(\d+) projectile speed$/, (m) => `투사체 속도 +${m[1]}`],
  [/^\+(\d+)% poison damage$/, (m) => `독 대미지 +${m[1]}%`],
  [/^\+(\d+) (?:more )?([a-zA-Z]+)(?: per second)?$/, (m) => {
    const w = noun(m[2]!)
    return w ? `${w} +${m[1]}` : null
  }],
]

const phrase = (raw: string): string | null => {
  const s = raw.trim()
  for (const [re, ko] of RULES) {
    const m = re.exec(s)
    if (m) return ko(m)
  }
  return null
}

/** Splits on the separators the lines use, then reads each piece: null if any piece is unknown. */
const pieces = (s: string, seps: readonly RegExp[]): string | null => {
  const whole = phrase(s)
  if (whole !== null) return whole
  const [sep, ...rest] = seps
  if (!sep) return null
  const parts = s.split(sep)
  if (parts.length === 1) return pieces(s, rest)
  const out: string[] = []
  for (const p of parts) {
    const ko = pieces(p, rest)
    if (ko === null) return null
    out.push(ko)
  }
  return out.join(', ')
}

/** The Korean for an upgrade line, or null (the line then stays in English). */
export const koMoveLine = (line: string): string | null => pieces(n(line), [/; /, /, /, / and /])
