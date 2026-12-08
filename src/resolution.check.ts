// Runnable check of the One Rule: `bun run check`. Same spirit as
// character-rules.check.ts — these are the numbers players will argue about,
// and 'it compiled' proves nothing about arithmetic or about a dice generator.
import * as Z from './resolution'

let fail = 0
const eq = (label: string, got: any, want: any) => {
  const ok = JSON.stringify(got) === JSON.stringify(want)
  if (!ok) fail++
  console.log(`${ok ? 'ok  ' : 'FAIL'} ${label}: got ${JSON.stringify(got)} want ${JSON.stringify(want)}`)
}

// ── SC = Score x EF ─────────────────────────────────────────────────────────
eq('SC: skill 9 at EF 5', Z.successChance(9, 5), 45)
// the-one-rule.md: "Fractions round to nearest (half or more rounds up):
// Score 13 at EF 1/4 -> 3.25 -> roll <= 3."
eq('SC: the book\'s own rounding example (13 at EF 1/4)', Z.successChance(13, 0.25), 3)
eq('SC: and a half rounds UP (9 x 0.5 = 4.5)', Z.successChance(9, 0.5), 5)
eq('SC: the portal, Incantation 12 at EF 4.5', Z.successChance(12, 4.5), 54)
eq('SC: the portal with +3 earned, 12 at EF 7.5', Z.successChance(12, 7.5), 90)
eq('SC: NOT capped at 100 (15 at EF 9)', Z.successChance(15, 9), 135)
eq('SC: EF 0 is not a hard roll, it is impossible', Z.successChance(20, 0), 0)
eq('SC: negative EF likewise (not that way)', Z.successChance(20, -1.5), 0)
eq('canAttempt false at EF 0', Z.canAttempt(20, 0), false)
eq('canAttempt true at EF 0.25 with score 5', Z.canAttempt(5, 0.25), true)
eq('canAttempt false when the quarter rounds to nothing', Z.canAttempt(1, 0.25), false)

// -- the over-20 rule: a Score past 20 is paid as ease factor -----------------
eq('over-20: 20 is just 20', Z.overTwenty(20), { score: 20, efBonus: 0 })
eq('over-20: 22 has no full 3 yet', Z.overTwenty(22), { score: 20, efBonus: 0 })
eq('over-20: 23 is 20+1', Z.overTwenty(23), { score: 20, efBonus: 1 })
eq('over-20: 25 is still 20+1', Z.overTwenty(25), { score: 20, efBonus: 1 })
eq('over-20: 26 is 20+2', Z.overTwenty(26), { score: 20, efBonus: 2 })
// melee-combat.md's fencer: Melee 25 is 20+1, and the spare +1 EF pays for
// standing off-band, so he matches an ordinary expert in his own band.
eq('the fencer off-band (25 at EF 5-1) equals an expert at 20 in band',
  Z.successChance(25, 5 - 1), Z.successChance(20, 5))
// intense-action.md: Firearms 25 taking two aimed shots is at -1 -> EF 4 -> SC 80.
eq('intense-action: Firearms 25, two aimed shots, SC 80', Z.successChance(25, 4 - 1), 80)
eq('EF is capped at 15 however it got there', Z.successChance(10, 99), 150)
eq('the over-20 bonus is summed BEFORE the floor at 0', Z.successChance(25, -1), 0)

// -- modifiers walk the ladder, which only matters below EF 1 -----------------
// intense-action.md: a BEF 4 shooter going all-in for five shots is at -4 and
// "walks four rungs down to EF 1/2" -- plain subtraction would say 0.
eq('stepEf: BEF 4 less four rungs is EF 1/2', Z.stepEf(4, -4), 0.5)
eq('stepEf: and that is SC 5 for Firearms 10', Z.successChance(10, Z.stepEf(4, -4)), 5)
eq('stepEf: above EF 1 the ladder and the number line agree', Z.stepEf(6, 6), 12)
eq('stepEf: cannot fall below 0', Z.stepEf(0.25, -9), 0)
eq('stepEf: cannot rise above 15', Z.stepEf(14, 9), 15)

// ── the QR table, at its boundaries ─────────────────────────────────────────
// SC 40: QR1 <=4, QR2 <=10, QR3 <=20, QR4 <=40
eq('QR1 at the edge (4/40)', Z.qrOf(4, 40), 1)
eq('QR2 just past it (5/40)', Z.qrOf(5, 40), 2)
eq('QR2 at the edge (10/40)', Z.qrOf(10, 40), 2)
eq('QR3 just past it (11/40)', Z.qrOf(11, 40), 3)
eq('QR3 at the edge (20/40)', Z.qrOf(20, 40), 3)
eq('QR4 just past it (21/40)', Z.qrOf(21, 40), 4)
eq('QR4 at the edge (40/40)', Z.qrOf(40, 40), 4)
eq('QR7 just past the SC (41/40)', Z.qrOf(41, 40), 7)
eq('QR10: a miss on a multiple of ten (50/40)', Z.qrOf(50, 40), 10)
eq('a multiple of ten that HITS is no botch (20/40)', Z.qrOf(20, 40), 3)

// ── the two hard limits ─────────────────────────────────────────────────────
eq('a 100 fails even a certainty (100/135)', Z.qrOf(100, 135), 7)
eq('a 100 under a sub-100 SC is still a botch (100/90)', Z.qrOf(100, 90), 10)
eq('a 99 that misses is an ordinary failure (99/90)', Z.qrOf(99, 90), 7)
// The 99 limit only BITES at SC >= 198, where a 99 would otherwise be QR3 or
// better. Score 15 at EF 15 is the top of the ladder: SC 225, QR3 up to 112.
eq('a 99 succeeds but never brilliantly (99/225 would be QR3)', Z.qrOf(99, 225), 4)
eq('a 98 at the same SC keeps its QR3', Z.qrOf(98, 225), 3)
eq('and a 99 is a natural QR4 anyway below SC 198', Z.qrOf(99, 135), 4)

// ── the readings ────────────────────────────────────────────────────────────
eq('carry is 5 - QR, all six rungs',
  ([1, 2, 3, 4, 7, 10] as Z.QR[]).map(Z.carry), [4, 3, 2, 1, -2, -5])
eq('yield 100/80/50/25', ([1, 2, 3, 4] as Z.QR[]).map((q) => Z.YIELD[q]), [1, 0.8, 0.5, 0.25])
eq('failures yield as a QR4', [Z.YIELD[7], Z.YIELD[10]], [0.25, 0.25])
eq('bands: solid is QR1-3, marginal QR4',
  ([1, 2, 3, 4, 7, 10] as Z.QR[]).map(Z.bandOf),
  ['solid', 'solid', 'solid', 'marginal', 'poor', 'bad'])
eq('random QR: D10 1,2,3-5,6-10',
  [1, 2, 3, 4, 5, 6, 7, 8, 9, 10].map(Z.randomQr), [1, 2, 3, 3, 3, 4, 4, 4, 4, 4])

// ── half of all successes are QR4 ───────────────────────────────────────────
// The page claims it; the table had better agree, or the designer's note is wrong.
{
  const sc = 60
  const n = (q: Z.QR) => Array.from({ length: sc }, (_, i) => Z.qrOf(i + 1, sc)).filter((x) => x === q).length
  eq('QR4 is half of the successes at SC 60', n(4) * 2, sc)
  eq('QR1 is a tenth of them', n(1), sc / 10)
}

// ── the dice ────────────────────────────────────────────────────────────────
eq('a seed reproduces the sequence',
  Array.from({ length: 8 }, () => 0).map(((r) => () => r.d100())(Z.makeRng(12345))),
  Array.from({ length: 8 }, () => 0).map(((r) => () => r.d100())(Z.makeRng(12345))))
eq('different seeds do not', Z.makeRng(1).d100() === Z.makeRng(2).d100() &&
  Z.makeRng(1).d10() === Z.makeRng(2).d10(), false)
{
  const rng = Z.makeRng(0xf0e51817)
  const N = 200000
  const counts = new Array(101).fill(0)
  for (let i = 0; i < N; i++) counts[rng.d100()]++
  eq('d100 never rolls 0 or 101', [counts[0], counts[101]], [0, undefined])
  const faces = counts.slice(1, 101)
  eq('d100 hits all 100 faces', faces.filter((c) => c > 0).length, 100)
  // Per-face spread is NOT a sharp test: at 2000 per face one sigma is already
  // 2.2%, so an honest generator wanders past 6% routinely. Keep a loose bound
  // for the gross failures and let chi-square do the real work.
  const expected = N / 100
  const worst = Math.max(...faces.map((c) => Math.abs(c - expected) / expected))
  eq('d100: no face off by more than 15%', worst < 0.15, true)
  // chi-square, 99 df: well under the 1-in-1000 critical value of ~148.
  const chi = faces.reduce((a, c) => a + (c - expected) ** 2 / expected, 0)
  eq(`d100 chi-square ${chi.toFixed(1)} < 148`, chi < 148, true)
  const tens = new Array(10).fill(0)
  for (let i = 0; i < N; i++) tens[rng.d10() - 1]++
  eq('d10 hits all ten faces', tens.filter((c) => c > 0).length, 10)
}

// ── a whole attempt ─────────────────────────────────────────────────────────
{
  const a = Z.attempt(12, 4.5, undefined, 37) // a recorded physical roll
  eq('attempt: SC from score and EF', a.sc, 54)
  eq('attempt: honours a roll thrown on the table', a.roll, 37)
  eq('attempt: 37 of 54 is a marginal success', [a.qr, a.band, a.success], [4, 'marginal', true])
  eq('attempt: and hands +1 to whatever builds on it', a.carry, 1)
  eq('attempt: shows its working', a.thresholds, { qr1: 5, qr2: 13, qr3: 27, qr4: 54 })
  const miss = Z.attempt(9, 0.5, undefined, 50)
  eq('attempt: the great work drains its maker', [miss.sc, miss.qr, miss.band], [5, 10, 'bad'])
}

console.log(fail ? `\n${fail} FAILURE(S)` : '\nall resolution checks passed')
process.exit(fail ? 1 : 0)
