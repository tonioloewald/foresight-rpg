// The One Rule, as code: SC = Score x Ease Factor, roll D100 <= SC, read the
// Quality Rating. Pure — no DOM, no imports, no I/O — because this is the part
// the web sheet, the native app and any future tactical map all have to agree
// about, and the only way to guarantee that is to have one copy of it.
//
// Sources: src/rules/quality-ratings.md (the QR table, the two hard limits, the
// three readings, Random QR) and src/rules/the-one-rule.md (the ladder, BEFs).
// If a rule changes there, change it here and add a case to resolution.check.ts.

/** QRs are numbered 1-2-3-4-7-10 so that `5 - QR` is the one chaining number. */
export type QR = 1 | 2 | 3 | 4 | 7 | 10
export type Band = 'solid' | 'marginal' | 'poor' | 'bad'

/** The ladder is a MENU OF COMMON VALUES, not a constraint on arithmetic.
 *  EF is a plain multiplier and fractions are legal (a difficulty of 6.5 off
 *  BEF 7 is EF 0.5, and 54% comes out of Incantation 12 at EF 4.5). Quote a
 *  rung at the table; compute with the number. */
export const EF_LADDER = [0, 0.25, 0.5, 1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12, 13, 14, 15] as const

/** Base ease factors. An attribute is higher than a skill because a bare
 *  attribute check is a raw human capacity, not a standard application of a
 *  craft; an absent skill is BEF - 2. */
export const BEF = { attribute: 7, skill: 5, aimedAttack: 4, absentPenalty: -2 } as const

/** Yield: how much of the maximum you got. Failures yield as a QR4. */
export const YIELD: Record<QR, number> = { 1: 1, 2: 0.8, 3: 0.5, 4: 0.25, 7: 0.25, 10: 0.25 }

/** Carry / Build / an object's PM: the single chaining number. */
export const carry = (qr: QR): number => 5 - qr

export function bandOf(qr: QR): Band {
  return qr <= 3 ? 'solid' : qr === 4 ? 'marginal' : qr === 7 ? 'poor' : 'bad'
}

/** EF cannot fall below 0 (flatly impossible) or rise above 15 (as easy as
 *  things get) — the-one-rule.md. */
export const EF_MAX = 15
/** A Score counts as at most 20 for the multiplication. */
export const SCORE_CAP = 20

/** **The over-20 rule.** A Score past 20 counts as 20 and pays the surplus as
 *  ease factor: **+1 EF per full 3 points above**, so 23-25 is 20+1, 26-28 is
 *  20+2. This is not a rounding detail — melee-combat.md's "fencer's licence"
 *  and intense-action.md's magazine example are both built on it, because the
 *  surplus is denominated in the same currency as a penalty. */
export function overTwenty(score: number): { score: number; efBonus: number } {
  if (score <= SCORE_CAP) return { score, efBonus: 0 }
  return { score: SCORE_CAP, efBonus: Math.floor((score - SCORE_CAP) / 3) }
}

/** **Modifiers move along the LADDER, not along the number line** — which only
 *  differs below EF 1, where the rungs are 0, 1/4, 1/2. A BEF 4 shooter who
 *  takes -4 "walks four rungs down to EF 1/2" (intense-action.md), where plain
 *  subtraction would have said 0 and called it impossible.
 *
 *  OPEN (board #5004): magic computes a *fractional* net EF arithmetically
 *  (EF 5 + tempo - difficulty, giving rungs like 4.5), which the ladder has no
 *  place for. Off-ladder inputs here step from the nearest rung; the chapters
 *  need reconciling before that is more than a guess. */
export function stepEf(ef: number, steps: number): number {
  let i = 0
  for (let k = 1; k < EF_LADDER.length; k++) {
    if (Math.abs(EF_LADDER[k] - ef) < Math.abs(EF_LADDER[i] - ef)) i = k
  }
  const j = Math.max(0, Math.min(EF_LADDER.length - 1, i + steps))
  return EF_LADDER[j]
}

/** SC = Score x EF. Deliberately NOT capped at 100 — a score of 15 at a
 *  generous EF is past certainty, and the QR is what you read then.
 *
 *  Rounds to NEAREST, half up: the-one-rule.md's own worked example is
 *  "Score 13 at EF 1/4 -> 3.25 -> roll <= 3". An EF of 0 or less is not a hard
 *  roll, it is "not that way" — see canAttempt. */
export function successChance(score: number, ef: number): number {
  const { score: s, efBonus } = overTwenty(score)
  // Sum every modifier first, then apply it, then clamp (the-one-rule.md).
  const e = Math.min(ef + efBonus, EF_MAX)
  if (!(s > 0) || !(e > 0)) return 0
  return Math.round(s * e)
}

export const canAttempt = (score: number, ef: number): boolean => successChance(score, ef) > 0

/** The QR table, plus the two hard limits: a 100 is never better than QR7, and
 *  a 99 is never better than QR4. The limits floor the quality, so a 100 that
 *  also misses a sub-100 SC is still a botch. */
export function qrOf(roll: number, sc: number): QR {
  if (roll > sc) return roll % 10 === 0 ? 10 : 7
  if (roll === 100) return 7
  const qr: QR = roll <= sc / 10 ? 1 : roll <= sc / 4 ? 2 : roll <= sc / 2 ? 3 : 4
  return roll === 99 && qr < 4 ? 4 : qr
}

// ── dice ────────────────────────────────────────────────────────────────────
// xoshiro128** with a splitmix32 seeder: 32-bit ops only (so no BigInt), passes
// the usual test suites, and seedable — which matters, because a seeded roll is
// one a GM can reproduce and a player can audit. Math.random is not specified
// to be anything in particular, and this is the one number the game turns on.

const rotl = (x: number, k: number) => ((x << k) | (x >>> (32 - k))) >>> 0

function splitmix32(a: number) {
  return () => {
    a = (a + 0x9e3779b9) | 0
    let t = a ^ (a >>> 16)
    t = Math.imul(t, 0x21f0aaad)
    t = t ^ (t >>> 15)
    t = Math.imul(t, 0x735a2d97)
    return (t ^ (t >>> 15)) >>> 0
  }
}

export interface Rng {
  /** The seed, so a roll can be replayed or shown to a suspicious table. */
  readonly seed: number
  /** A uniform integer in [1, n]. Rejection-sampled, so it is not biased. */
  int(n: number): number
  d100(): number
  d10(): number
}

export function makeRng(seed?: number): Rng {
  const s0 = seed ?? (globalThis.crypto?.getRandomValues
    ? globalThis.crypto.getRandomValues(new Uint32Array(1))[0]
    : (Date.now() ^ (Math.random() * 0x100000000)) >>> 0)
  const seeder = splitmix32(s0 | 0)
  const s = [seeder(), seeder(), seeder(), seeder()]
  const next = () => {
    const result = Math.imul(rotl(Math.imul(s[1], 5), 7), 9) >>> 0
    const t = (s[1] << 9) >>> 0
    s[2] ^= s[0]
    s[3] ^= s[1]
    s[1] ^= s[2]
    s[0] ^= s[3]
    s[2] ^= t
    s[3] = rotl(s[3], 11)
    return result
  }
  const int = (n: number) => {
    // Reject the short tail so every face is equally likely.
    const limit = 0x100000000 - (0x100000000 % n)
    let v = next()
    while (v >= limit) v = next()
    return (v % n) + 1
  }
  return { seed: s0 >>> 0, int, d100: () => int(100), d10: () => int(10) }
}

/** A QR out of nowhere (area damage on a bystander, how well an unseen NPC did
 *  their job): D10, weighted towards the mediocre like everything else here. */
export function randomQr(d10: number): QR {
  return d10 === 1 ? 1 : d10 === 2 ? 2 : d10 <= 5 ? 3 : 4
}

// ── one attempt ─────────────────────────────────────────────────────────────

export interface Attempt {
  score: number
  /** The net ease factor: BEF + modifiers, already totalled. */
  ef: number
  sc: number
  roll: number
  qr: QR
  band: Band
  success: boolean
  /** Fraction of the maximum (damage, gold panned, ground covered). */
  yield: number
  /** The modifier this result hands to whatever builds on it. */
  carry: number
  /** The four thresholds, so a sheet can show its working. */
  thresholds: { qr1: number; qr2: number; qr3: number; qr4: number }
}

/** Resolve one attempt. Pass `roll` to record dice thrown on the table instead
 *  of generating one — players who want to roll their own always may. */
export function attempt(score: number, ef: number, rng?: Rng, roll?: number): Attempt {
  const sc = successChance(score, ef)
  const r = roll ?? (rng ?? makeRng()).d100()
  const qr = qrOf(r, sc)
  return {
    score, ef, sc, roll: r, qr,
    band: bandOf(qr),
    success: qr <= 4,
    yield: YIELD[qr],
    carry: carry(qr),
    // The highest roll that still makes each grade. The QR test itself compares
    // against the exact fraction, so these are for showing your working.
    thresholds: {
      qr1: Math.floor(sc / 10), qr2: Math.floor(sc / 4),
      qr3: Math.floor(sc / 2), qr4: sc,
    },
  }
}
