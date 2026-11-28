# ForeSight — GM Cheat Sheet
<!--{ "parent": "reference", "order": 1 }-->

## The One Rule

> **Success Chance = Score × Ease Factor.** Roll **D100 ≤ SC** to succeed.

**EF ladder:** 0 — ¼ — ½ — 1 — 2 — 3 … 15. (0 = impossible, 15 = automatic.) Add all modifiers, *then* apply.

**BEF:** bare **attribute 7** · most **skills 5** · aimed attack (Firearms/Archery/Heavy Weapons) **4**. *An attribute at 15+ is past SC 100 — read the QR, not the pass.*

**A +1 EF is worth your whole Score** in the sweet spot (Score 15: EF 5→6 = 75%→90%), ~half at the ¼/½ rungs. Keep modifiers small.

**Rule of thumb:** `+5` trivial · `+3` very easy · `+1` easy · `0` average · `−1` hard · `−3` very hard · `−5` extreme · `−7` near-impossible. *(Just remember +5 easy / −5 hard.)*

## Quality Ratings

| Roll vs SC | QR |
|---|---|
| ≤ SC/10 | **QR1** |
| ≤ SC/4 | **QR2** |
| ≤ SC/2 | **QR3** |
| ≤ SC | **QR4** |
| > SC | **QR7** (fail) |
| > SC & a multiple of 10 | **QR10** (botch) |

*Caps: a 100 is never better than QR7; a 99 never better than QR4.*

**Yield %:** QR1 **100** · QR2 **80** · QR3 **50** · QR4 **25** (failures yield as QR4).
**Read one column only:** *Yield* (how much) · *Time* (QR4 ≈ 200% of estimate) · *Carry* — one chaining number, **5 − QR** (QR1 +4 … QR4 +1, QR7 −2, QR10 −5) · *Band* (solid QR1–3 · marginal QR4 · poor QR7 · bad QR10). Never penalize the same choice twice (pay the EF up front, the success includes it).

## Open-Ended Resolution

- **Oppose:** both roll, **compare QRs** — better wins; **equal cancels** (just-barely block; keep going); break ties by Score only if forced.
- **Block (how much got through):** defense ≥ attack negates; else attack drops **(5 − defending QR)** notches; failed defense = full; QR10 defense = attack one notch *worse*.
- **Build on a result:** **+(5 − QR)** as an EF *modifier* (QR1 +4 … QR4 +1); opposing a standing result, same as a penalty.

## Damage

> **Damage = Yield × (DC ÷ 2)** ⟶ wound levels.  (Large/tough target: **÷ Damage Scale**.)

**DC anchors:** very strong person's fist **4** · 9mm pistol **8** · 7.62 rifle **11**.
**Melee DC = UCDC + weapon `+n`** (UCDC from ST: 1–5 → 0 · 6–8 → 1 · 9–12 → 2 · 13–14 → 3 · 15–16 → 4); **ranged DCs are absolute**. Melee mods run +0 (fist) to +5 (greatsword) — weapons differ by **nP / Parry / reach / price**, not by DC. Parry: staff **+2**, sword & greatsword **+1**, mace/knife/spear **0**, axe **−1**, shield **+1** more. *The sword is the benchmark — everything else wins one column and pays for it.*
**Types:** M melee (slow & heavy: blades, clubs, fists, arrows) · I impact (fast: bullets, fragments) · B beam (lasers) · S stun (reads **I**). **No rating in a type = no protection.**
**Order:** Protection (less the weapon's **n**P) off the **DC** → `Yield × DC ÷ 2` → down **A** notches: *3 → 2 → 1 level → stun check only → nothing*. So **A1** turns 1 level into a stun check and a stun check into nothing, and since half of all successes are QR4, **any A at all means half the hits that land stop counting**. A good roll dilutes Protection but *never* Absorb, and `nP` doesn't touch Absorb either — **Protection is beaten by penetration, Absorb only by DC**. Soft armor has no A; rigid shells do.
**Coverage & Gap:** armor protects only what it covers — the hit-location roll decides if it was in the way. A **partial** piece also has a **Gap**: on a hit it covers, roll D10, **≤ G and it wasn't in the way** (open helm **G5**, greaves/bracers **G4**, large shield **G4**, visored helm **G2**, sealed **G0**). A **shield** covers *as positioned* — nothing against someone he isn't facing. A called shot at the eye slot *buys* the gap for an up-front EF penalty — then don't roll it. **Armor's costs are real levers against it:** weight feeds exhaustion, −PC is his awareness (so flank him), −CO is his finesse, and most armor is not full plate.
**Hit location:** roll D10, or call the shot for an up-front EF penalty (covers cover, too).

## Combat (sequence)

1. **Awareness → Initiative.** Surprised → Startled → Alert → Ready → Lying-in-wait; modify for big factors (can't see = bad). Sets the roll.
2. **Declare best → worst Init** (ties by Score): each chooses **Act** or **Wait**. Waiting *persists* across rounds — the unaware get no declaration turn 1 (ambush!).
3. **React / pre-empt:** a waiter reacting may go just after — or **pre-empt** (Coordination roll modified by Initiative QR, ties by Init Score) to go just before. *Nobody is ever certain they act first.*
4. **Your turn:** one **Primary** + one **Secondary** action (no AP budget; throughput = skill & body).
5. **Reactions** (parry/dodge/flinch/cover): unlimited, **cumulative −2 each**.

*Round ≈ 3–5 s (longer for vehicles). Spread attacks — a hurt/stunned foe is far less dangerous than a dead-or-healthy one.*

## Wounds, Stun & Exhaustion

**Wound level** 0→6 (4 incapacitated · 5 dying · 6 dead); **−(level) to everything**. *Converting from hit points? A level ≈ **6 D&D hp**, so the track ≈ 36 — and a sub-wound stun hit is 1–3 points, i.e. a stab wound.* New damage adds on. Pain Resistance = **WP, BEF 7** on a hit → **QR1–3** shrug / **QR4 Shaken** (−2, one action) / **QR7 Stunned** (only recover-from-stun; QR1 clears) / **QR10 out cold**. *Raw damage ≥ ¼ level → roll, even with no wound: that's the gut punch. Under ¼ → **nothing happened** — the floor is set at the blow that would stun an ordinary person, and armor is what pushes hits below it.* **Add the damage first, then roll** — it's modified by your (new) wound level and exhaustion like anything else; no special severity rule.
**Convalescence:** roll WP at the level's interval (Light daily, Med 5d, Heavy 20d, Incapacitated daily, Dying every few minutes — and *deteriorating*) — success drops a level, QR10 raises; worst-level penalty until healed/treated.

**Exhaustion** (fatigue, mana, etc.): hard exertion → WP check (BEF 7): **QR1–3** fine, **QR4–7** +1 level, **QR10** worse or the effort fails. **Full** penalty to its own domain, **half** to all else — *except fatigue, which is full against everything*; tracks **stack** (round half **away from zero**). Clears by **rest, one level at a time** — depth 1 = breather, 2 = long break, 3 = sleep, 4 = near-coma, 5+ = intervention. 4+ converts to wounds.

**Mana / Piety / Spirit** — separate exhaustion tracks, not point pools, and **no skill of their own: the roll is WP**. **Effect Difficulty = highest intensity + (other applications ÷ 2)**, and it does both jobs: cast at **EF 5 + tempo − Diff**, then roll **WP** (BEF 7) at **EF 7 − Diff** or take **one level** of that track (−1 to further magic). **Tempo:** snap (secondary) −2 · primary +0 · careful +2 · deliberate +4 · ritual +6. **Earned back:** sympathy +1 each for *opposition / contagion / similarity* · aesthetic +1 · apt verse +1 — no penalty for going without. **Push it:** take a level for a one-off **+4**.
