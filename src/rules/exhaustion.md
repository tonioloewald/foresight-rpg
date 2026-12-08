# Exhaustion
<!--{ "parent": "conflict", "order": 7 }-->

*One-pager. Fatigue, magic, and divine favour are all the **same thing**: not a point pool you spend down, but a track of **exhaustion levels** — wound-shaped, but shorter, and cleared by **rest, not rolls**. You never tally points; you roll to do the tiring thing, and a level piles on when you reach too hard.*

## The 0–5 track

Exhaustion runs 0 (fresh) to 5, and a level is a penalty to activity the way a wound is — but **domain-weighted**, not universal:

| Lvl | State | |
|---|---|---|
| 0 | Fresh | — |
| 1 | Winded | −1 |
| 2 | Tired | −2 |
| 3 | Spent | −3 |
| 4 | Incapacitated | −4; you can barely act |
| 5 | Collapsed | unconscious — and, pushed past it (exposure, over-exertion), you can die of it |

**How a level penalizes you.** Each track hits activity that draws on *its own* pool at **full** value and everything else at **half**; tracks **stack** with each other and on top of any wound penalty. **Fatigue is the exception — it drags on *everything* at full**, because a body that's spent is spent whatever it's doing. Add the contributions, then round (half away from zero).

> *A wizard is at −3 fatigue (a forced march) and −3 mana (a duel). **Fatigue is always full**, so it is −3 on everything he does; the mana track is full only when he reaches for mana. Swinging a sword: −3 fatigue + half of −3 mana = **−5**. Casting: −3 fatigue + −3 mana, both full = **−6**. Sweet-talking the innkeeper: −3 fatigue + half of −3 mana = **−5** — being bone-tired follows you into the conversation.*

## Getting exhausted

Do something genuinely taxing — a sustained sprint, a long mêlée, a forced march, harsh exposure — and make a **WP check** (as with wounds — an attribute, so **BEF 7**), the *magnitude* of the effort a modifier rather than a pile of extra rolls:

| Band | QR | Result |
|---|:--:|---|
| **Solid** | QR1–3 | you're fine |
| **Marginal** or **poor** | QR4 or QR7 | one level of exhaustion |
| **Bad** | QR10 | worse, or the effort simply fails |

*(Bands are defined once in [Quality Ratings](/quality-ratings/).)*

Some efforts cost a level **automatically**, no roll — a thing you cannot do without burning yourself.

## Recovery — rest, not rolls

You clear **one level at a time**, deepest first, and the deeper it is the more rest it takes:

| Clearing a level at depth… | …takes |
|---|---|
| 1 | a few minutes' breather + refreshment |
| 2 | real rest (an hour or more) → back to 1 |
| 3 | a good night's sleep → back to 2 |
| 4–5 | collapse, deep sleep, or outside help |

So a **Spent (3)** character sleeps it off to **Tired (2)**, rests down to **Winded (1)**, and a breather clears the last — deep exhaustion is a slow climb out, not a nap. And past level 3, keep checking WP or exhaustion starts **converting into real wounds** — you can drop from over-exertion, or die of exposure.

## Magic, and the other powers

By default **magic is just fatigue**: gathering power is taxing, and casting in a **mana-poor** place is simply more exhausting, a **mana-rich** one less — a modifier, not a second resource to track. A setting that wants magic to feel *separate* can give it its **own track** (Mana), and likewise **Spirit** for mystic disciplines; each track wears down independently (your Mana can be wrung dry while your Spirit is fresh) and stacks per the rule above.

### The mana roll, exactly

**There is no "mana cost" to look up. An effect's difficulty is derived from what it is made of**, and that one number does two jobs — it is the penalty on casting it *and* the penalty on not being drained by it:

> **Difficulty = highest intensity among the effect's applications + (number of other applications ÷ 2)**

**The power-pool roll:** having cast, roll **WP** (an attribute, so **BEF 7**) at **EF 7 − Difficulty**. Fail and take **one level of mana exhaustion** — **−1 to further magic** until it is rested off. Succeed and the effect was free.

*(The halving means extra applications tire you at half the rate they complicate the casting, which is why a broad effect is more a test of skill than of stamina, and a single intense one is the reverse. A half-point is real: carry it, since the success chance is just Score × EF — and round the chance to the **nearest** whole, a half rounding up, as [The One Rule](/the-one-rule/) does.)*

> *A lone intensity-2 application is Difficulty 2 — **WP at EF 5**, so WP 9 shrugs it off 45% of the time. A warded gate with Permanence (5) over three other applications is Difficulty **6.5** — **WP at EF 0.5**, about 5%. **A great work always costs its maker**, and no amount of willpower changes that; the roll is only there to tell a candle-flame from a cathedral.*

**And holding an effect in reserve is not free either — something must hold it.** Abeyance offers three answers, and they are the three control modes already printed on every application:

- **Controlled** — you hold it by **concentrating**. Ongoing mental effort, and attention does not divide: you are occupied while it waits.
- **Fixed** — a **set timer**. Nothing ongoing, but no flexibility: it fires when it fires, so you must predict the moment instead of waiting for it.
- **Bestowed** — a **sandestin** holds it for you. Think of it as **a one-use wand** — and the wand costs you a bound sandestin.

So a week of preparation does not quietly become an arsenal. It becomes a week's worth of sandestins, or a row of timers you had to guess right, or a wizard concentrating on yesterday instead of today.

> *This is the price of the famous trick: build the horrific thing at a ritual ease factor where you can actually land it, abey it, and loose it when the fight starts. The shot is free because you paid yesterday — and you spend that fight as a tired man, down to easy magic, having left something behind to hold the fuse.*

| WP | cost 0 | cost 1 | cost 2 | cost 3 | cost 4 | cost 5 |
|--:|--:|--:|--:|--:|--:|--:|
| 7 | 49% | 42% | 35% | 28% | 21% | 14% |
| 9 | 63% | 54% | 45% | 36% | 27% | 18% |
| 11 | 77% | 66% | 55% | 44% | 33% | 22% |
| 13 | 91% | 78% | 65% | 52% | 39% | 26% |

*(Chance of **avoiding** the level. Five levels and you are Collapsed.)*

**Note what this does to the shape of a magician's day.** Even a trivial working is close to a coin-flip for ordinary willpower, so a caster is not metering out a pool — they are **accumulating a debt at a rate they can feel**, and the penalty compounds against the next attempt. That is the point-pool's job done by a check nobody can quietly forget to subtract from. *(If small magics ought to be genuinely free, the lever is this roll's BEF, not the costs.)*

However it's tracked, the shape is **gather then weave**: a **gather roll** whose ease factor reflects how much you're asking for (a candle-flame is trivial; a firestorm brutal). Read its **band** — **solid** (QR1–3) and the power comes free and clear; **marginal** (QR4) and it comes but costs a level; **poor** (QR7) and it doesn't come at all; **bad** (QR10) **fizzles *and* costs a level**. And a caster may **volunteer a level for a one-off +4** — reaching past your limit on purpose, reliable but the bill compounds.

## Divine favour is different — it's earned, not rested

**Divine favour** is spent like the others (temporarily, in the moment), but it isn't refilled by sleep. It's gated by **Piety** — which behaves like a *skill*, except it is driven by **deeds, not experience**: acts of devotion, sacrifice, and living by the god's tenets raise it; betraying them lowers it. A priest doesn't rest to recover standing with their god; they *earn it back*. (Full treatment under Religion.)

*Designer's Note: the stamina/mana/piety point-pools are all gone, and good riddance — a check you can't fudge beats a pool everyone quietly forgets to subtract from. Folding fatigue, magic, and faith into one exhaustion mechanic means one thing to learn, and the "spend a level for +4" lever gives a desperate character a real, costly choice instead of a hard wall. The toughness roll used to be *EN **or** WP*, your pick — and that turned out to be the split confessing it wasn't real. Two attributes interchangeable at every point of use are one attribute wearing two labels, so **EN went** and the roll is simply **WP**. Which is honest: staying on your feet is mostly about refusing to stop. What kind of enduring you're good at now comes from **Endurance quirks**, which can say something a number couldn't — sprinter or marathoner, quick to recover or slow, an iron gut. Purely physiological resistance (poison, disease) is **ST**, where willpower is no help at all.*
