# ForeSight — New Edition Design Document

*Status: working draft, 2026-06-12. Captures decisions from initial design discussion.*

## Goal

A streamlined, updated edition of ForeSight built on the unpublished 2004 2nd edition draft (primary text source) and the 1986 original (tone, and anything 2004 dropped), with combat and several simplifications drawn from ForePlay (2015, the "ForeSight Lite" experiment). The benchmark for accessibility is the original tournament one-pager: a player who has never seen the system should be playing in minutes.

**Source hierarchy, sharpened (2026-07-17).** The rules *derive* from 2004 — text, structure, terminology — as amended by the decided simplifications below. 1986 is a **content quarry**: mine it for what 2004 dropped and for tone, but assume anything drawn from it needs revision and updating. The asymmetry to keep in mind is that the two drafts fail in opposite directions: **2004 is edited, modernized and proofread but was never playtested; 1986 shipped and got played.** So 2004 winning the *prose* is uncontroversial, while 2004 winning a *number* is an untested intention overriding table evidence. Where they disagree on a number or a probability, that is a calibration question for REVIEW.md, not a default.

## Provenance: the setting came first (2026-11-28, Tonio)

*"It's not surprising ForeScene has a trail — it predates ForeSight. I originally wrote it as the missing setting for SPI's Universe and then wrote ForeSight when I found out SPI was defunct."*

**The system was written to carry a world that already existed.** The sequence is: a ~300-page sourcebook for SPI's *Universe* (the summer of 1983–4), then **ForeScene** as the setting that game was missing, then the discovery that SPI had folded — and only then a system of its own, because the setting needed one. ForeSight is not a ruleset that later acquired settings; it is the ruleset a setting needed.

Three things follow, and all three are already house principles arriving from their source:

- **"Transparency — the setting seen through the rules is just the setting."** That reads as an aesthetic preference until you know the rules were written *second*, to be the window. A rule that shapes the world without being asked to isn't a design flaw here, it is a betrayal of the original brief.
- **"Players go where the system has teeth."** The unwritten chapters (Interpersonal, Travel, Religion, NPCs) are not optional colour that a combat engine can do without. The combat engine is the thing that got written *for* a setting, and chapters without consequence are places the setting cannot be played.
- **The benchmark has always been a world, not a competitor.** Which is the same instinct as *the standard is absolute, not relative* — the question was never "better than Universe", it was "what does this world need in order to be playable".

*Archival note: ForeScene survives as a published adventure (The Flawed Utopia), one page of its own on the ~1996 site, and the 1986 spacesuit illustration — see `legacy/README.md`. The campaign setting itself was deliberately retired: "The campaign setting originally described in ForeScene will not be reprinted in its original form."*

## First principle (the thesis)

**Keep mechanics simple, but push the probabilities in the right general direction with the right general magnitude — and let the results speak for themselves.** ForeSight does not chase precise simulation. It chases *believable* outcomes from *memorable* rules: a handful of common-sense ease-factor modifiers, one resolution rule, and outcomes whose likelihoods lean the way reality leans. Everything below serves this. When a choice is between mechanical fidelity and a rule you can run from memory that still points the right way, choose the latter. The emergent behaviors this produces — combat that rewards suppression over focus-fire, snipers who can't be certain they'll fire first, armor that's worth wearing — are evidence the approach works, not features that were each separately engineered.

**Companion principle — transparency.** ForeSight must not color the setting it's used for. *The setting viewed through ForeSight is just the setting.* Rules are adaptable *to* a world, never grafted *onto* it (this is why the game is genre-agnostic). The practical test: any rule with a setting-level consequence — an ability everyone would take, a power that implies a whole class of people, an economy a price list assumes — must make that consequence **explicit**, so the GM chooses their world rather than inheriting one by accident. Hidden world-shaping is the cardinal sin; the strong-but-declared is fine.

This litmus test has driven every refinement of ForeSight for decades, and the family history maps the two ways to fail it. **ForeSight Enhanced (FSE)** overshot into complexity — it went explosively in the wrong direction and is being ignored entirely. **ForePlay** overshot the other way into minimalism — it abandoned Score × EF and collapsed the attributes, losing too much grain — but in the process it produced the **most refined combat sequence** of any version. The new edition aims for the saddle point between those failures: hence we lift ForePlay's combat/initiative sequence wholesale while discarding its dice and its four-attribute model, and keep the proven 2004 chassis everywhere else.

## The standard: absolute, not relative (2026-08)

**ForeSight began as a *delta*.** It started life as the changes worth making to the best game rules available at the time — a set of corrections measured against the competition. Almost every change since has come from a different question: not *how about being better than those?* but **how about being the best game possible?**

**The two questions produce different work, and the difference is not a matter of ambition — it's a matter of what counts as finished.** A relative standard asks for the *smoothest character generation workflow compared to everyone else's*. An absolute one asks for **the smoothest character generation workflow we can conceive of**, and the same substitution applies to every other part: the clearest combat, the least bookkeeping, the fewest rules that carry the most weight.

**The operational consequence is what makes this worth writing down: *"every game does it this way" stops being a defence and becomes a suspicion.*** Under a relative standard, matching the field *is* success, so a universal convention is invisible — there is nothing to compare it against. Under an absolute one, a convention nobody has ever questioned is the most likely place to find an unexamined defect, precisely *because* nobody has examined it.

**That is not theory; it is where the 2026 work has actually come from.** Both of the blind spots found in 2026-08 were of exactly this kind, and both had survived decades of testing without a single complaint:

- **Chargen gotchas** — new players' sheets rebuilt in the first session or two. Nobody logged it, because every RPG of the era did it.
- **Free combat movement** — a complete klutz manoeuvres in a melee exactly as well as an acrobat. Nobody logged it, because every system does it.

**So the standing heuristic: "par for the course" is a bug report.** Whenever the justification for a rule turns out to be *that's how it's done*, that is the signal to look harder. Comparison with other games remains useful for **finding** problems — they've hit the same walls — and is never sufficient for **settling** whether something is good enough.

> ⚠ **The guard, and it is necessary.** An absolute standard invites infinite polish, and an unbounded "best possible" is how you get **GURPS** — maximal fidelity, permanently unfinished, unplayable from memory. The standard is applied to *the goal*, not to simulation: **the best possible game that you can run from memory and build a character for in minutes.** Every candidate improvement still has to pass the survival criteria (cheap to track, changes only when it matters) and still has to fit on its one-pager. A change that makes the game more faithful and less runnable has failed the absolute standard, not met it.

## Story comes from friction (2026-08)

**This is the sentence the combat work keeps arriving back at, so it belongs with the first principles.** A story is something pushing back. Remove the resistance and you don't get a smoother story, you get **no story** — just a sequence of intentions being carried out.

**The failure mode at one end is frictionlessness, and it is where the whole medium has drifted.** In Skyrim you cannot even struggle running uphill. The terrain is therefore **scenery**: it can be looked at, and it can never be a *factor*. Nothing in that world is able to talk back to you, so nothing in it means very much. Tabletop has drifted the same way — the systems compared above are the *less* abstract ones; GURPS and D&D go further still.

**But the same friction succeeds or fails depending on the *medium*, and this is the distinction that actually matters.** Somebody built a 90s computer RPG where fatigue and foul weather slowed you down; it was **not very popular**. Yet trudging exhausted through appalling weather is the **load-bearing** heart of *The Left Hand of Darkness* — Genly Ai and Estraven crossing the Gobrin Ice is the best thing in the book, and it is **nothing but** friction. Identical hardship, opposite results.

**The variable is compression: can the medium deliver the *meaning* of an ordeal without making you *undergo its duration*?**

| Medium | Compression | So friction becomes |
|---|---|---|
| **CRPG** | poor — time passes in real time, and a slowed character means a slowed *player* | **tedium.** The player suffers minutes, not stakes |
| **Novel** | total — a month of ice is a chapter | **theme.** The ordeal is the point |
| **Tabletop** | excellent — *if the rules permit it* | **either**, and which one is a design decision |

**That is not a given for tabletop; it is a requirement we have to meet.** A face-to-face game sits near the novel by nature — the table narrates, elides, and cuts — but a rules set can easily destroy that advantage by demanding resolution at the wrong grain. Forty rolls for a forced march *is* the CRPG failure, reproduced with dice.

> **So the requirement: the unit of resolution must scale to the narrative unit.** A week of hard travel should be a check or three, carrying real stakes and real decisions — push on or make camp, ration or eat, keep the sledge or abandon it — and no rolls at all for the hours in between.

**Which is also the honest reason for the mechanisms this edition chose.** Exhaustion is a short **level track** with a check *when you push*, not a pool drained by the hour; turn length is **elastic**; a pursuit runs at a longer tempo than a fight. Each is a compression device. Fatigue decremented hourly would be the same phenomenon administered at the wrong grain — and the **survival criterion** (*cheap to track, changes only when it matters*) is the filter that catches it.

**And there is a third condition, without which the other two aren't enough: friction must have a *countermove that pays*.** Adding an uphill penalty to Skyrim would improve it **only if reading the ground and finding an efficient route were rewarded**. On its own, a slope penalty is a tax — you go slower, you are mildly annoyed, and nothing you know or notice changes the outcome. Paired with terrain worth reading, the same penalty turns the landscape from an **obstacle** into **information**, and navigation becomes a thing a player can be *good at*.

**This re-diagnoses the 90s game, and more kindly.** Fatigue and weather weren't the mistake. Fatigue and weather **with no rewarded answer** were: the player absorbed the hardship and had no way to be *clever* about it. The genre eventually proved the point — modern survival games are built on exactly that friction and are enormously popular, because they reward route planning, packing, timing your travel, and reading the sky. Same resistance, plus a countermove, minus the duration.

**So the complete test, and all three parts are load-bearing:**

> 1. **Compressible** — the medium can deliver the ordeal's meaning without its duration.
> 2. **Answerable** — competence can respond to it; there is a *play* available, not just a cost.
> 3. **Rewarded** — playing that response well visibly pays, so mastery accrues.
>
> **Fail (1) and friction becomes tedium. Fail (2) or (3) and it becomes a tax.**

**Every piece of friction this edition has added passes all three**, which is worth checking because it is the reason they feel different from bookkeeping. Wounds bite — and the answer is not being hit: position, disengagement, picking your fight. Movement can fail — and the answer is choosing your ground, and driving *him* onto the bad stuff. A bead can be lost — and the answer is spending beats and picking your moment. Reach bands hurt — and the answer is controlling distance. Exhaustion accumulates — and the answer is pacing yourself and choosing when to push. In each case a good player visibly outplays a poor one, which is what separates friction from a fine.

**Stated as a rule: friction must cost you *decisions*, not *duration* — and not *bookkeeping*. And the decisions must be winnable.** Felt, not administered; answerable, not merely endured.

**It is also how the setting becomes visible through the rules**, which is the transparency principle from the other side. If climate matters in your world, climate must be able to **reach the dice**; otherwise it is set dressing, however well described. That is what wounds that bite, movement that can fail, aim that can be lost, and reach bands you have to fight over are all *for*. Each one is a place the world gets to answer back.

> ⚠ **Be clear-eyed: this is a real cost and it narrows the audience.** Frictionless design is popular for reasons, and a table that wants to carry out its intentions unimpeded will not enjoy this game. The bargain ForeSight offers is that **what happens to you is worth telling someone about afterwards** — and that bargain is only honest if the friction never turns into homework.

## Load-bearing — do not touch

**Score × Ease Factor resolution.** SC = Score × EF, roll D100 under. Playtested to death; works well in the middle of the probability range and acceptably at the edges, which alternative systems (including a clever-dice-math replacement engine that was actually built and tried) do not. Sacred.

**Wound levels** as the model for status effects. Good enough for the most important status effect in the game, therefore the template for the others (see Exhaustion below).

**The 2004 modifications system**, including treating NPCs as modifiable objects. Extended rather than trimmed — see Background Factors below.

**Fields of Knowledge.** Survive as a concept but kept simple. Load-bearing for game balance: skills like Theory and magical spellcasting collapse the game balance once characters get good, unless gated by fields.

**Quality Ratings.** Incredibly well tested. Not great at the extreme end (the super-soldier always scores bullseyes — though that's arguably more realistic than the alternatives) but works better in the central band (fairly good people trying fairly hard things) than anything else tried. QR levels stand in for ForePlay's margin-based critical levels wherever the combat port needs them.

**The damage model** (2004: damage classes, wound levels, hit location). Proven. ForePlay's Toughness/Shaken model was calibrated for the open D10 probability system, which didn't work in practice, and doesn't come along.

**Magic's two-step structure** (gather mana, then weave). Gather is the roll that can cause exhaustion; weave difficulty is driven by spell complexity (vs. size). Well balanced as is; do not collapse into one roll.

**Merit Points** — but correctly understood: they are progression/regression in social structures (how much faction A likes you, how badly the police want you in prison), not a luck currency. Hero-point "chips" are a separate, unnecessary mechanic for most games — ForeSight already has it in an appendix and it never got used. Cut.

## Decided simplifications

1. **Attributes: one number.** No inherent vs. trained values. Attributes are markedly more expensive beyond 12.

2. **One point currency.** No separate character points vs. experience points. Just points.

3. **Background factors are skill blocks** (with options in some cases), with a simple rule for overlapping skills gained from multiple sources (exact form TBD — candidate: take the better, +1). Field Experience may become a set of skill bonuses. Conceptually, background factors are *player character modifications* — same machinery as item/NPC mods.

4. **Pools become exhaustion levels.** Fatigue and mana stop being point pools and become wound-style levels. Tiring activity → EN check, failure causes exhaustion; mana-intensive activity → WP check (the existing gather-mana roll), failure causes exhaustion. Levels stack like wounds; recovery requires rest and rolls. Mana exhaustion penalizes mana-based skills; fatigue penalizes physical activity heavily and everything else somewhat. Rationale: in practice players conveniently forget to track pools; exhaustion checks produce good effects and can't be ducked. Magnitude of effort is a check modifier, not extra rolls.

5. **Delete gravity/environment/temperature familiarity tables.** G/E/T become flagship *examples* of long-term familiarity and unfamiliarity, not subsystems.

6. **Attribute consolidation: nine → five. Final set: ST, CO, IN, PC, WP.** *(Was seven — EN and AP left in 2026-08; see "The five" below.)*

   DX + AG merge into **Coordination**; remarkable agility or prestidigitation become talents. **EM folds into PC**, with empathy variation as a quirk — empathy is essentially perception of people, possibly handicapped (or sharpened) by neurotype, so PC is the right default and a quirk models the deviation (the way exceptional eyesight or deafness sit on top of PC). **AP stays** *(— superseded 2026-08; AP becomes a quirk family, see "Quirk families" below. The reasoning below is preserved because its premise survives: looks matter. Its conclusion — that they are therefore one number — does not.)* The idea that looks aren't important is a conceit; a good-looking person can do things an ugly person can't, just as surely as an agile or smart person can. Pretending otherwise violates the game's founding principle (no truths denied by the system).

   The test that separates these cases: **attributes are for independent capabilities; quirks are for deviations from a correlated default.** AP correlates with nothing (you can be weak, stupid, clumsy, and gorgeous), so it looked like it must be an attribute — **superseded; see "Quirk families"**. EM correlates strongly with PC, so it's a default plus deviations. The test cuts both ways: we don't want eyesight or left-hand coordination becoming attributes either — sub-capabilities stay quirks, independent capabilities stay attributes.

   Anti-pattern to avoid: replacing attributes with a bunch of special-case modifiers makes the game *more* complex while seeming simpler. GURPS is the huge example — four attributes plus so many special-case faux attributes that the count doesn't matter, and it still ends up making any Nobel-prize-winning scientist an expert scuba diver. Attributes should carry real weight; talents/quirks are for genuine edge cases, not attribute replacements. Corollary: keep skills costed independently of attributes (ForeSight already does) so high attributes don't make polymaths automatic.

   Guiding heuristic for everything else: almost every bad idea in ForeSight came from accepting a bad idea from a previous game (usually James Bond 007) — audit anything inherited.

7. **Combat: ForePlay's initiative/action model only, ported to Score × EF.** ForePlay's resolution and damage mechanics are a blind alley — ditch them. What survives is the awareness-based structure, extensible beyond combat.

   The design principle (why action points failed): ForeSight's action-point budgets had too big an impact. The basic division is (1) *who has situational awareness?* and (2) *who acts first?* How much you can do is determined by the limits of the human body and of skill, not by a budget. Very high firearms skill means pulling the trigger fast, independent of agility; a magician who is superb at weaving isn't slowed down by being a shitty dancer. Coordination helps *at the margin* with pre-emption; situational awareness is driven by PC + IN + combat experience + paying attention to the correct thing.

   **The settled combat model (one-pager target):**
   - **Awareness state** drives the Initiative roll, coarse-grained. ForeSight's real strength is the *transition* from narrative play to "shit going down": characters span a spectrum from totally surprised (woken by a sudden attack) to fully aware (an ambusher lying in wait). Big effects modify it (visored helmet = disadvantage; a sniper observing the scene in safety = advantage). Once the fight is live, awareness tends to level out to simple things — e.g. whether you can see.
   - **Declaration order:** best to worst Initiative, ties resolved by score. On your declaration you choose to **act** or to **wait**.
   - **Waiting persists:** anyone still waiting from the previous turn remains waiting until their declaration comes up again. The totally unaware probably get no declaration at all on turn 1 — which is exactly why ambushes are devastating.
   - **Reaction & pre-emption:** when a waiter reacts to something happening (typically someone acting), they may act immediately *after* it — or attempt to **pre-empt** and go just *before*. Pre-emption is a **Coordination roll modified by the Initiative QR**, ties resolved by Initiative Score. (Reflexes do the work; awareness biases the odds — no good having lightning reflexes if you're confused or unaware — but it's still a roll, so even a superbly coordinated, well-positioned sniper retains a lot of uncertainty.) Success → you go just before; failure → you go just after. Pre-emption can itself be pre-empted (counter-sniper), but this is rare. *(This is deliberately handling the nastiest edge cases in combat — ones that vastly more complex systems like Aftermath never even attempted.)*
   - **Turn length is elastic, set by the tempo of the contest — not a fixed number.** Direct personal combat is a ballpark 3–5s per turn, punctuated by random-duration periods of downtime (hiding behind cover, recovering your breath). Vehicle pursuits run longer turns with opportunities for direct attack further apart, and the length scales with the vehicle: sailing boats have much longer turns than fighter jets. The GM sets the tempo to fit the scene.
   - **Turn cadence:** the model of a turn is a fencer advancing–attacking–retreating, or a shooter popping out from cover–firing–pulling back. **Primary action** is the thing you concentrate on (often an attack). **Secondary actions** are positional or advantage-setting (pop up, aim) — with real tradeoffs (pop up and fire and you're still partially exposed).
   - **Reactions** (parries, dodges, flinches, ducking back to cover) are *not* a finite pool — they carry **cumulative penalties** (keep parrying and you just get worse and worse at it). Dodging-and-giving-ground grants a one-off advantage, which makes melee maneuver organically — something essentially no other TTRPG (or even most video-game RPGs) achieves.

   **The central design truth (why these scenarios work):** the actor *never knows for certain they will act first*. They can be pretty sure, but not certain. This single fact is what makes ForeSight's combat work where others fail. The driving gedanken experiments were always: the Western shootout; the Western shootout with a dastardly sniper; the Iai duel; the hostage situation. None of these resolve correctly in any other TTRPG, because removing the uncertainty collapses every one of them into "highest number goes first." In ForeSight the police sniper in a hostage standoff is *correctly* loath to just shoot the hostage-taker's sniper — because he can't be sure he'll resolve first, and the rules make that hesitation rational. The probability arrows, given situation and circumstance, all point in the right direction — which is about as much as any general simulation can hope to manage.
   - Each round, characters are **Unaware, Active, or Reactive**. Active characters try to get the first blow in; Reactive characters declare a **trigger event** and act in response to it (if they notice it). All-Reactive standoffs are a feature ("the two samurai circled each other warily…").
   - **Pre-emption:** when an Active character's action triggers a Reactive one, the simpler action type resolves first (Minor before Secondary before Main); ties go to initiative. Initiative: Active rolls reflexes/initiative, Reactive rolls perception.
   - **Turns = Main + Secondary + Minor action** (each downgradable). Sprint consumes the whole turn. No "free actions" — it's either of no consequence or it's not free.
   - **Unlimited reactions, cumulative cost:** parry/dodge/opportunity attacks as often as you like between turns at a cumulative –2 each.
   - Stance & balance; grappling as three levels of advantage (partially restrained / restrained / completely restrained, or "control" when fighting over an object).

7a. **Combat reduces to two load-bearing ideas: Initiative and Simultaneous Action.** (2026-07-17.)

   Everything in combat answers one of two questions, and the pair is exhaustive:

   - **Initiative** — *when* do you act? Order of action, pre-emption, and the **quantizing of activity** into rounds.
   - **Simultaneous Action** — *how much* do you get to do in that quantum, and *how well*?

   These are duals, and that's the point: Initiative cuts time into quanta, and Simultaneous Action prices what you cram into one. Naming them separately is what lets the second one exist at all — "how much can you do at once" is meaningless without a window to measure it against.

   **The rule:** every task takes **−1 for each *other* task attempted, −1 more for each task ranked above it** — i.e. task *i* of *n* is at −(n−1)−(i−1). One thing: 0. Two: −1/−2. Three: −2/−3/−4. Read as an ease factor hit or as reduced yield, per the usual one-column rule.

   **Why this shape:**

   - **It's not a new subsystem — it's the reaction ladder generalized.** The old rule ("reactions stack a cumulative −2") is the same ladder seen edge-on: with k reactions, the k-th is at −2k under either formulation. The magnitudes were therefore already table-calibrated; the only genuinely new claim is that *your primary also pays for your distraction*. A generalization that deletes an existing rule rather than adding one is the right kind.
   - **The spotter falls out; no assistance rule is needed.** A sniper ranging his own shot and firing is n=2 (shot at −1); hand the ranging to a spotter and he's n=1, at 0. The +1 is *derived*. This also caps help at your own focused best (n bottoms out at 1), so assistance can't be stacked, and it prices a helper by exactly what they take — a helper who takes nothing gives nothing. A helper whose *data is better than yours* is a separate, ordinary situational EF bonus (same family as aimed/braced); that's where a second point comes from.
   - **n counts attention, not activity — and it self-polices.** A task is *a thing you want rolled*. Nothing else counts, so advance–attack–retreat stays a single unpenalized task and the baseline doesn't silently become −1 (which would just rename the baseline and make the −1 do no work). It needs no GM adjudication: decline to make your movement a task and you simply move, noisily, and eat it. This preserves 2004's "secondary actions" as the common case where the secondary wants no roll, and preserves "no free actions" — consequence and attention are different currencies.
   - **It must not double-charge**, per the standing principle. The ladder owns the cost of dividing your *own* attention; situational EF describes only the *world* (range, cover, light, the target's movement). Shooting on the move pays −1 on the ladder and takes no additional "firing on the move" modifier.
   - **The floor does real work.** From a typical BEF 5 at Score 15, n=3 gives EF 3/2/1 → 45%/30%/15% — playable. The cliff only appears when the situation has *already* pushed you under EF 1, where only three rungs remain (½, ¼, 0). Clarice Starling in Buffalo Bill's basement — locate him, keep the gun on target, move quietly, in the dark — lands on 0 across the board, and that is the correct answer: she survives because he cocks the revolver, not because she rolled. The n=3 tier is mostly a **deterrent**; its job is to make "stop moving, drop the flashlight" the smart play.

   **Open question — retroactivity (needs playtest).** −(n−1) requires knowing n *up front*, but reactions arrive after you've already rolled your primary: attack at n=1 (no penalty), get forced into two parries, and the attack should retroactively have been at −2. Unworkable at the table. **Resolution adopted:** tasks you *declare together* share the cost on the ladder; an *unplanned* reaction pays the flat cumulative −2 it always has. So **the parry you saw coming is cheaper than the parry you didn't** — which is thematically right, keeps reactions unlimited, and hands another real reward to declaring a wait with a trigger, reinforcing the act-or-wait spine of the initiative system. This is a split between planned and unplanned attention, not a full unification; whether the two rates want to be reconciled further is a table question.

8. **Magic & religion come forward.** HindSight's arcane magic and religion (piety, intervention, priests & avatars) systems are carried into the new framework, rebuilt on the new chassis: gather mana (the exhaustion-triggering roll) then weave (difficulty driven by spell complexity, not size); piety/divine power likewise. ForePlay's power-pool roll semantics are the model: success = power works free and clear; failure = works but causes exhaustion; critical failure = fizzles *and* exhausts. Mystic disciplines and psionics remain underdeveloped legacy material — defer or cut.

9. **Character creation in minutes.** Base templates that take 3–7 background factors (plus quirks etc.). Fast path: template + ~3 picks and you're playing. Full tweaking available once players know the rules. ForePlay's Pasts/Perks/Flaws/Quirks tables and NPC archetype + modification tables are the raw material.

10. **Equipment tables updated.** ForeSight's and HindSight's equipment tables brought forward and refreshed. ForePlay's compact stat blocks (weapons: attack/parry/damage/reach; armor: protection with damage-type annotations plus perception/dexterity/agility costs; vehicles: cruise/max/terrain/accelerate/turn/redline) are a good model for presentation density.

11. **Broad skills, differentiated by familiarity.** Merge narrow skill splits where the underlying competence is one thing — e.g. handguns + longarms become Firearms, with a familiarity covering the gap if needed. (Same machinery as strategy 5: familiarities absorb what used to be subsystems and skill splits.)

## Design note: don't hide a player's own character from them (2026-08)

**The case:** in HindSight, **Piety is a secret the GM keeps about your character**. You spend time and experience pursuing belief, and the GM privately tracks how well you're doing.

**Why it's out.** It is, in one sense, atmospheric — and the reason it's tempting is real: a devout character shouldn't *know* their standing with a god the way they know their Strength. But the cost is that **part of your own character sheet is unavailable to you**, and that makes it an *untrusting* mechanic. It is the same move as making a player roleplay a delusional character by lying to them: it manufactures the experience by withholding, rather than by giving the player something to play. Equivalent techniques used on actors by directors are now generally regarded as abuse, and the analogy is not a stretch — both work by denying an informed participant their own ground truth.

**What replaces it.** Piety is a **skill, visible on the sheet, driven by deeds rather than experience points** and earned back by devotion rather than rest, gating a **divine-favour exhaustion track** (see Exhaustion). The player can see it, plan around it, and *choose* to spend it — which is more playable, and produces the same fiction without the deception. It also decouples the character from one GM's private ledger: the old design effectively welded a character to a single setting and referee, which is fine until the campaign ends or the group changes.

**It also assumes a social framing most tables don't have.** A GM-held ledger presupposes one persistent referee running one continuous campaign. A great deal of actual play isn't that: a **pool of characters, rotating GMs, and a "campaign" that is vague, cooperative, or nonexistent**. Bob runs something this week, Shirley runs something next week, and players pull their characters off the rack — which is exactly how *James Bond 007* adventures worked, the very system ForeSight's resolution engine descends from. Any stat that lives in one GM's head makes a character non-portable between tables, and silently punishes the most common way people actually play.

This converges with the architecture: the delivery model already requires **each character to be a self-contained record** (see *Delivery, hosting & persistence* — characters saved by players, campaigns hosted by GMs). GM-secret state is not merely untrusting, it is **unserializable** — it cannot live in the character record, so it cannot travel with the character. The design principle and the data model point the same way.

**The general principle, which will recur:** *a player's own character is not a place to hide information.* Uncertainty belongs in the **world** (what the god will actually do, whether the omen means what you think) and in the **roll** (QR is already a graded-confidence report — see the EM/PC note). It does not belong in a hidden stat. Watch for this whenever a subsystem is tempted to track something about a PC in secret — corruption, sanity, standing, true loyalties. Model the *uncertainty*, not the *concealment*.

## Worked case: EN stays separate — the test refusing a merge (2026-08)

A tester proposed folding **EN into ST and WP**. Rejected, and it's worth recording because every other worked case in this document *merges* something — this one shows the same test cutting the other way, which is evidence it's a test rather than a rationalisation for simplification.

> **Superseded in scope, 2026-08 — read this carefully, because it was not simply reversed.** The case below defeats **merging EN into ST**, and it still does: strength and endurance genuinely diverge, and that divergence is the norm. What actually happened is a **redistribution, not a merge.** EN's *rolls* went to **WP** (exhaustion, Pain Resistance, convalescence, stun recovery), its *physiological robustness* went to **ST** (poison, disease), and its *specificity* went to the **Endurance quirk family**. Nothing below is retracted; it simply answered a narrower question than the one that was finally asked. See "The five".

**1 · It fails the two-way transfer test, in both directions and commonly.** Elite endurance athletes are frequently not strong; elite strength athletes frequently have mediocre endurance; at the extremes the training is antagonistic. And the decisive point: **this divergence is the norm, not a pathology.** The whole argument for merging DX+AG was that deft-but-clumsy is the *exception* — so the same reasoning that merged those keeps ST and EN apart. Independent capability → attribute. Deviation from a correlated default → quirk. EN is plainly the former.

**2 · It would concentrate leverage on ST.** EN currently gates exhaustion checks, stamina, and half of Pain Resistance. Folded in, ST would gate melee damage *plus* carrying capacity *plus* exhaustion — exactly the double-leverage failure named as the **bound** on collapsing in the Coordination note. ST becomes the must-max attribute, which is the pathology the merge was supposed to avoid.

**3 · It asserts a falsehood.** Aerobic capacity and maximal force production are distinct physiological systems, not two readings of one. Modelling them as one is failure mode (a) from the 1986 ForeWord, aimed at bodies.

*Process note: the same tester also wants DX and AG re-separated, apparently on the grounds already answered in the Coordination note. **Answered on its merits 2026-10 (board #2893):** same resolution as EN — Coordination is the spine and the deft-but-clumsy case is a Coordination-family quirk. The tester's second and larger claim, that reducing the attribute count simplifies nothing, is not answered by argument at all; it is the question the attribute ablation exists to settle, and if nine attributes discriminate better than five-plus-quirks the cut gets reverted. But it's telling that one person's two proposals point in opposite directions under a single consistent test: EN separate because the divergence is ordinary, CO merged because it isn't.*

## Design note: the equipment model (2026-08)

Equipment isn't one thing. Weapons, clothing, vehicles, tools and general gear **aggregate differently**, and that difference is the whole design problem. Three decisions settle it.

**1 · Two levels of modification, kept apart.**
- **Item-level** — adjectives modify *the item's own stats*. A "target heavy sliver rifle" is `sliver rifle` + `target` + `heavy`, each adjusting PM/DC/ranges/mass/cost. Closed, tabular, and resolvable at *build* time: a modified item can be precomputed into the catalogue.
- **Character-level** — the item modifies *how an action resolves* (armour protection, a toolkit's PM, a holster's effect on the draw). Resolvable only at *play* time, against a specific action.

**2 · The unifying abstraction is the modifier, not the stat block.** Each item emits zero or more modifiers carrying **target** (what it touches), **scope** (when it applies) and **combine** (how it stacks with others of its kind). Aggregation differences then live in *data*, not in special-case code:

| Kind | Combine rule |
|---|---|
| **Weapons** | **select-one** — only what's wielded contributes (mass still counts) |
| **Clothing / armour** | **per-location, not layered** — see below |
| **Vehicles** | **substitute / nest** — its stats replace yours for movement; you inherit its damage track and cover |
| **Tools** | **best applicable, never additive** |
| **General gear** | **situational hook**, best-of per trigger (draw, concealment, initiative) |
| *(all)* | **encumbrance sums** — the one thing that genuinely adds |

**3 · The three settled questions.**

- **Hit locations are long established: seven** — left and right legs, left and right arms, abdomen, chest, head. So coverage is real, and clothing that protects *some* locations (a Kevlar vest over chest and abdomen) is the normal case rather than an edge case.
- **Armour does not layer.** You don't pile armour on and sum protection; more armour is bought with **major coordination costs**, not with arithmetic. This kills the hardest sub-problem outright — no layering formula, no best-plus-one fudge. An item covers locations and protects them; the price is what it does to you.
- **Tools never stack.** *Two okay toolkits don't add up to a workshop.* Best applicable only. This one matters most numerically: a **+1 EF is worth roughly your whole Score in the sweet spot** (see the grain note), and the tradesman anchor shows the pro-versus-improvised swing is already **two EF steps** — most of the distance between an expert and an amateur. Additive tools would dwarf skill itself.

*The through-line: every combine rule above is a form of "take the relevant one", never "add them up" — except encumbrance, which is the only thing that genuinely accumulates. That's the same instinct as the rest of the system: modifiers stay small, and the interesting decision is which thing applies, not how big a pile you assembled.*

## The thesis: quirks with a narrow attribute spine (2026-09)

**Tonio, closing a long argument:** *"this is why in my opinion quirks with a narrow attribute spine win."* That is the unifying stance behind several decisions that looked separate — 9→5 attributes, the quirk families, Flaw as a carrier, granularity going down. One position, not four.

**The argument, now with outside evidence:**

1. **A numeric axis is uninformative at both ends.** At the **ceiling** it says nothing — Traveller's Kimball Kinnison was effectively `FFFFFF`, maxed on all six, and indistinguishable from Doc Smith's other protagonists. In the **middle** almost everyone sits at the same value, so the effective band is narrow. Magnitude discriminates only in a thin zone between.
2. **Widening the list does not fix it.** Traveller had six attributes and still couldn't tell its characters apart, while each axis charged every sheet its share of `n(n−1)/2` tradeoffs. More columns, no more discrimination.
3. **A wide list invites category errors.** Traveller's sixth attribute was **social standing** — a property of your *situation*, not of you, which can change while you don't. Our own test (independent · discriminating · scalar · observer-independent) rejects it outright.
4. **Quirks do not cap, and are qualitative.** They discriminate at *any* attribute level, including the ceiling, and — being narrower than the axis they modify — they can express what a number cannot: *striking in a particular way, and here is who that works on.*
5. **Quirks are opt-in.** An attribute is a permanent column on every sheet, paid for in complexity by everyone. A quirk costs nothing to the character who doesn't have it.

**Second witness: the Marvel universe (Tonio) — *"attributes are useless differentiator."*** An entire shared universe where the numeric layer is openly decorative: the *Official Handbook* rates everyone 1–7 and **Hulk and Thor are both "Class 100."** Maxed, and indistinguishable by number. Thor, Hulk, Colossus, Juggernaut and She-Hulk are all "super strong" and the ST value separates none of them — **Hulk's rage, Colossus's gentleness, Juggernaut's unstoppability** do, and not one of those is a magnitude.

*And **Daredevil is this document's flaw/perk model in the wild**: blind (a **flaw**, granting no points) + heightened senses (a **perk**, paid for) + Catholic guilt (an **inclination**) + lawyer (**Fields**), over attributes — agile, tough — shared with a dozen others. The non-fungible compensation is visible: the redirected capacity went into the senses, the night work, and the day job.*

**But Marvel also demonstrates the *opposite* failure, and that is what makes the precondition load-bearing.** Those characters are each defined by **a bespoke rule** — Wolverine heals, Juggernaut cannot be stopped once moving, Cyclops has the beam. **Maximum differentiation, unbounded complexity, unlearnable at scale** — which is why superhero RPGs keep collapsing into power-construction kits, and why HERO ends up with characters *"practically unkillable and un-slow-downable."*

| | differentiation | complexity |
|---|---|---|
| **Wide numeric spine** (Traveller) | ≈ none | moderate, and paid by everyone |
| **Bespoke rule per character** (Marvel) | maximum | unbounded, unlearnable |
| **Narrow spine + familied quirks** | high | **bounded — one *shared* vocabulary** |

> **So: a narrow numeric spine carries the *rule*, and a rich qualitative layer carries the *character*.**

**⚠ The precondition, and it is load-bearing:** this only beats a wide spine if the quirks stay **familied** (grouped, with a combine rule, so stacking is never adjudicated ad hoc) and **bounded** (~3, capped by credibility). Without both it is the GURPS failure this document already names — *"four attributes plus so many special-case faux attributes that the count doesn't matter."* **Narrow spine plus unorganised quirks is GURPS with extra steps** — or, per the table above, the **Marvel** end reached by accident: one bespoke rule per character, arrived at a quirk at a time. The family/combine work exists precisely to make the thesis safe.

**And it is a hypothesis under test, not an axiom.** The character-expression ablation (see `Test Plan.md`, and board #2905) measures exactly this: the **lift** from adding Fields and quirks to attributes-and-skills. If quirks don't lift, the thesis is wrong and we will know.

**The connection to *story comes from friction* is not decoration.** A character with no quirks has no *internal* friction — no flaw, no tradeoff, nothing pushing back. Kinnison is not merely hard to encode; he is **dramatically inert**. A system built for friction being unable to express him is the system working, not a gap in it. **The characters worth playing are the ones with quirks, which is why the quirk layer is where the expressiveness belongs.**

## Open: a structure for personality — filling the Inclination slot (2026-09)

**Tonio:** *"The one thing we haven't formally represented is personality. This shouldn't be a constraint on players but it's worth considering as a structure. Needs, Sense of Self, Big Five…"*

**We already have the carrier; we lack the vocabulary.** The five-carrier table lists **Inclination** — *what you'll choose to do; persistent, shifts through play rather than purchase; free; constrains nothing mechanically* — and it has sat unpopulated. So the question isn't *should personality be represented*, it's **what fills Inclination.**

**Big Five is the wrong shape, by this document's own argument.** Five rated axes is a **wide numeric spine**, and the thesis above establishes that those don't differentiate: high-O/low-A is Traveller's problem relocated to personality. It is empirically respectable and **descriptive** — it says how a person varies from a population mean, not what they do when the door opens. We want **generative**.

**Needs and Sense of Self are generative.** A need produces action; conflicting needs produce scenes. Self-concept is the most potent of the three, because the **gap between self-image and the actual sheet is where character lives** — Lancelot believes he is the perfect knight and isn't, which is his whole story. (It also meets the perk note: the strikingly good-looking character who never learned to cross a road safely does not *know* that's why.)

**Proposed shape — three sentences, no numbers:**

| | | Generates |
|---|---|---|
| **Need** | what they want, now | action |
| **Self-image** | what they believe they are | friction, via the gap against the sheet |
| **Line** | what they won't do | the hard choice |

**The third is this game's founding principle made operational.** *Willing* is already declared at least as important as *able* — Indiana Jones is able but not willing to destroy the Ark with a rocket launcher. **A stated line is the most playable personality datum available, and costs no mechanics.**

**Two payoffs beyond character creation:**
- **A GM tool for instant NPCs** (already on the roadmap): three sentences is fast enough to generate at the table and specific enough to play consistently across sessions.
- **The fidelity rubric for the character-expression test.** Need / self-image / line are essentially what a precis conveys, so scoring *"is this a good representation?"* stops being vibes.

> ⚠ **The failure mode, named so it is never adopted: never roll it.** Pendragon rolls personality traits, taking the choice out of the player's hands — the same violation as secret Piety in a different costume (see *don't hide a player's own character from them*). **No rolls, no bonuses for acting in character, no mechanical reward.** The moment personality pays, it stops being personality and becomes a build — and the disadvantage-economy pathology arrives by the back door.

## Design principle: granularity goes *down*, not sideways (2026-08)

The same question keeps arriving in different costumes — *shouldn't X be its own attribute / skill?* — and it has one answer: **push the fine grain into the cheaper, narrower mechanism rather than adding an axis everyone has to carry.**

| Question | Wrong move | Right move |
|---|---|---|
| Deft hands vs. graceful body? | split CO into DX + AG | one **Coordination**, deviations as **quirks** |
| Reads people vs. acts on the reading? | an **EM** attribute | **PC** for the read, an **inclination** for what you'll stake on it |
| Tumbling vs. general fitness? | an **Acrobatics** skill | broad **Athletics**, specialisation via **long-term familiarity** |
| Surgery vs. plumbing? | a **Surgery** skill | broad **Repair**, directed by a **Field of Knowledge** |

**The Acrobatics case is the clearest statement of the rule.** In the source genre — the Hong Kong fantasies Ch'i is built from — *everyone* can do acrobatics; it's baseline competence, not a specialist divide, so a separate skill would assert a distinction the setting doesn't have. But hard acrobatic work is genuinely hard, so the specialist needs *something*: that something is **long-term familiarity on top of the broad skill**, which is exactly the mechanism decided-simplification #11 exists to provide (and #5 keeps G/E/T as its flagship examples rather than a subsystem).

**Repair is the precedent, and it carries the strongest evidence.** All the "doing delicate things with your hands" skills were collapsed into **Repair** on exactly this reasoning: *surgery is plumbing with different knowledge driving it.* The manual competence — steady hands, careful sequenced work under pressure, not panicking when it's wet — is generic. What differs is the **Field of Knowledge** that directs it, plus familiarity with the specific job.

The evidence that this is really true, rather than merely tidy: **non-specialists have been talked through procedures they had no training for**, in real time, by someone who has the knowledge but not the hands. That isolates the variable exactly. Same hands, no knowledge, task impossible; supply the knowledge from outside and the task becomes possible. If the manual skill and the knowledge weren't genuinely separable, remote guidance could not work at all — and the vivid limiting case is someone doing it to themselves. This also explains the ForeSight structure that has been there since 1986: a great many skills are **Skill × Field** pairs, and it's why Repair is a *diagnose-then-fix* chain, with the diagnosis QR feeding the fix.

> ### The governing rule for perks, quirks and flaws
>
> **The purpose of a quirk — and this includes perks and flaws — is to help *describe a character*. At best it is a tradeoff. It is never a currency to minimax.**
>
> Everything else in this section is a corollary, and any future rule that contradicts this one is wrong no matter how well it prices out:
>
> - **Drawbacks fund nothing.** The moment a downside pays, describing a character becomes shopping.
> - **Compensation must be non-fungible** — redirected attention, never points, because points don't remember where they came from.
> - **Would the drawback actually bite?** If no, it isn't a quirk; it's a perk wearing one, and it should be paid for.
> - **Would anyone take this deal on the merits?** If yes, the offset is too big.
> - **A family is territory, not price** — what a quirk touches is a separate question from what it costs.
> - **What limits them is credibility, not balance** — a pile of perks is ridiculous long before it is unbalanced.
>
> The test to apply to any proposed quirk, perk or flaw is simply: *does this make the character easier to picture?* If instead it makes the character sheet easier to optimize, it has failed, and no amount of careful costing rescues it.

**On what actually limits perks.** A perk is, by definition, a net good deal — that is what distinguishes it from a quirk. So it is worth being blunt about why you can't have many: **not because the economy forbids it, but because a character wearing a pile of them is ridiculous.** They stop being someone you can picture and become a shopping list. The customary cap (take about three) is a rule of thumb standing in for that judgement, not a balance figure.

**There is no game balance here to protect, and pretending otherwise causes the damage.** ForeSight does not claim that two characters built on equal points are equal, or that they should be. The points economy exists to stop *arithmetic* nonsense — buying the same thing twice, a skill above its ceiling, a total that doesn't add up. **Credibility and the GM stop *fictional* nonsense**, and that has always been an explicit power: the GM may require a rethink because the abilities don't match the concept, or because the character doesn't fit the setting.

Neither mechanism substitutes for the other, and **asking the economy to do the second job is the category error that produces disadvantage economies in the first place.** Once you believe the points guarantee balance, every drawback must have a price, and the moment every drawback has a price the whole thing is a store.

**So there are six downward carriers, not two** — each *narrower* than a new axis, but they are not interchangeable, and they differ most importantly in **permanence**:

| Carrier | What it says | Permanence | Cost shape |
|---|---|---|---|
| **Quirk** | who you *are*, in a **small** way — nimble-fingered, graceful, short-sighted *(with glasses)* | **permanent and irrevocable**, character-defining | a **tradeoff**: the good half is paid for by the bad half. Cheap in the sense a bargain is cheap, not in the sense a small purchase is |
| **Flaw** | an outright bummer — blind, haemophiliac in a world without clotting factor, doomed | **permanent**, and generally **not chosen by the character** | **free, and it funds nothing.** Not a trade at all: there is no good half paying for the bad one |
| **Perk** | a focused advantage you *bought* — no downside attached | **permanent** | **not cheap.** A straight-out advantage, so it's paid for in points at full price. Narrow scope is what keeps it affordable at all |
| **Inclination** | what you'll *choose* to do | persistent, but shifts through **play** rather than purchase | free; it costs nothing and constrains nothing mechanically |
| **Familiarity** | what you've *been doing lately* | acquirable, and **losable** | cheap **and fast** — a motivated adult, or a whole stunt team, can go and get one |
| **Field of Knowledge** | what your hands are *pointed at* | acquired over years, then kept | 4 points per year, hierarchical, shared across skills |

**Quirk and perk are the same *shape*, differing in how you pay.** Both are permanent and narrow. A **quirk is a trade** — the good half comes with the bad half. A **perk is a purchase** — a clean advantage with no drawback, paid for in points at full price, affordable only because it is tightly focused.

**ForePlay 2015 priced flaws, and 2026 stops.** ForePlay gave a flaw *one attribute point or two skill points* — and then immediately apologised for it in the text: *this isn't intended to be a store: design the character you want; sometimes a weakness is just a weakness.* That caveat is the whole 2026 position, already written down. If it is not a store, do not put a price tag on the shelf. **The grant was vestigial apology, and it goes.** What survives from ForePlay is the sentence, which belongs in the rules verbatim.

*(ForePlay's own Blind entry also shows the failure mode: −4 Perception, then **+1 and +3** for touch and hearing. That is the falsehood identified below — that the costs and compensations roughly cancel, and that the compensations are perks. A blind character's hearing is not a bonus; their attention budget is simply spent differently, and the game should not pay them for it.)*

**Flaws do pay — in capacity, not in currency, and that is what makes them safe.** Refusing the point grant does not mean a flaw leaves no mark on the build, and it shouldn't: it genuinely makes sense that someone blind from childhood concentrated on the skills blindness doesn't cripple, **and had more hours to spend on them.** That is a real tradeoff and it belongs in the character. The question is only what it's denominated in.

**The principle: the compensation must be non-fungible.** A point grant converts a specific fact about a body into **universal currency** — and universal currency is exactly what gets carried out of the room and spent on something unrelated. That is the whole mechanism of the exploit: blindness funds telepathy because points don't remember where they came from. Redirected attention *does* remember. It can only be spent **inside the space the flaw leaves open**, so a blind character's compensation can never buy marksmanship, and the optimization path closes by construction rather than by GM vigilance.

**So it's expressed in the same currency the flaw actually costs: time.** ForeSight already denominates a life in years — background factors are years lived, fields are 4 points per year. A flaw is therefore an argument about **how those years went**, and may justify a field, a deeper field, or a familiarity in an area the flaw doesn't touch. GM's call, as ever, and cheap: fields don't do violence, so nothing here is worth shopping for.

**This is the same trade as age**, and the two should be written the same way. Years buy fields, skills, contacts and background factors while taking capability away — *capability for capacity*, and it is fiction rather than a ledger. A 55-year-old with four more background factors and a bad knee is a better character than a 25-year-old, not a worse one. A flaw runs the same exchange on a different axis.

**The test that sizes it — and it is a bound, not a number: *would anyone take this deal on the merits?* If yes, the offset is too big.** However the years were redirected, a blind person would, in almost every case, still rather not be blind. That has to remain true after the offset is applied, or the offset has become a price, and a price makes the flaw shoppable. This is the mirror of the quirk-versus-perk test: that one asks *would the drawback actually bite?*, this one asks *would the compensation actually tempt?* — and the answers must be **yes** and **no** respectively.

**The consequence is a large simplification: flaws never need to be priced at all.** Because none of them is purchasable, blindness and haemophilia do not have to be costed relative to each other, and there is **no flaw point table** to build, balance, or argue about — a whole chapter other systems carry that this one simply doesn't. All that's required is to stay under the line, and for any real flaw the line is very far away. It also settles the open question above in favour of the small explicit allowance: one field is nowhere near tempting enough to buy blindness with, so it is safe *and* it matches the intuition. Cap it at one, GM-approved, and **never** in a skill that routes around the flaw's own domain.

**The offset exists to make the character right, not to make them whole.**

**And the same logic runs in reverse, which completes the pair.** A flaw redirects capacity *into* the space it leaves open; a **perk suppresses capacity it made unnecessary**. Someone strikingly good-looking may simply be a few skills short, because a range of problems were solved for them before they had to learn anything — the traffic stopped, so they never learned to cross the road carefully. That is not a penalty imposed on the perk; it is a competence that never got bought, because nothing ever forced it.

**General form: a reliably available capability atrophies its mundane substitute.** Looks are only the obvious case. Someone who levitates never learned to climb; someone rich never learned to haggle; someone with perfect recall never learned to take notes. This is the **same lens the magic rules already use** — *benchmark against the mundane, and judge an effect by what the world becomes if it is reliable*. Reliability is precisely what suppresses the ordinary skill, whether the source is a spell or a face.

**It is non-fungible in the same way, and therefore equally safe.** The player does not get to nominate which competences they skipped — the perk determines them. You cannot take *Gorgeous* and elect to have never learned underwater basket weaving; you skipped the things that stopped being your problem. And it is **not a discount**: the perk still costs full price. The gaps are a consequence, not a rebate.

**Mechanically it needs no new rule** — it is the existing permission to *sell off free-package skills a character plausibly lacks*, which until now had no reason attached to it. This is the reason. Same currency as everything else here: time, and what it went into.

> **Two guards.** It must not harden into *beautiful people are stupid* — a tired trope, and false. And it must stay an **invitation, never a tax**: the player chooses a specific, characterful gap because it makes the character real, and the GM never levies one. Keep the gaps **narrow and non-crippling**; anything that genuinely impairs is a **flaw**, and should be written as one.

The payoff is that these gaps are **story engines rather than penalties**. A gorgeous character who never learned to cross a street safely is more fun at the table — and more *legible* — than the same character carrying a −1 somewhere.

**We do not adopt disadvantages as a point source** — the GURPS / HERO pattern, where drawbacks fund advantages. A drawback may carry *some minor offset*, but never enough to be worth shopping for. A disadvantage economy turns **building an interesting character into a minimax exercise**: you take blindness to fund telepathy, then see through everyone else's eyes, and the blindness is an accounting entry rather than a fact about the character. Choose to play someone blind **because it is interesting**; the system should neither bill you for it nor pay you a windfall.

**This is empirical, not fastidious.** Every game that adopts the economy turns it into a pathology. ForeSight itself tried it long ago and the result was worse than the commercial examples — precisely *because* it was defined in the most general and powerful form available, which is the natural thing to do and the thing that maximises the exploit surface. Generality is a virtue nearly everywhere in this system; here it is the failure mode.

**Why the economy cannot be fixed, only declined.** The problem isn't sloppy pricing, it's that **a drawback's cost is unknowable at design time** — it depends on the build and the campaign, and the player knows both while the designer knows neither. Players therefore self-select the drawbacks that are *free for them*, so a symmetric trade is symmetric only on the page.

*Fallout* shows this cleanly. Its "better with handguns, worse with longarms" perk is a clean trade on its face, yet the game charges for it as a straight **advantage** — and that is the **right** call, because nobody who cares about longarms would ever take it. The drawback lands only on characters who were never going to feel it. It doesn't constrain the concept; it *leans into* one the player already had.

**And the mirror case shows why no exchange rate rescues it.** Take a drawback with genuine compensations: a blind person really does get priority seating, and really may attend to sound more acutely than a sighted person does. That is an honest trade — an actual cost with actual offsets. **Would anyone take it for points? No.** Not at any rate the system could offer.

So the two cases bracket the whole space. Where the drawback is **unreal** — a penalty on something you were never going to do — everyone takes it, and the compensation is pure profit. Where the drawback is **real**, nobody takes it, because a genuine loss is not a resource you trade for build efficiency. **The mechanism therefore selects for insincerity by construction:** the only trades that get taken are the ones that aren't trades.

There is a second reason to refuse it. Pricing blindness as a fair exchange for some purchased benefit asserts something false about blindness — that its costs and its compensations roughly cancel, and that the compensations are *perks*. That is failure mode (a) from the 1986 ForeWord, a falsehood implied by the game-system, aimed at people rather than physics.

**Stated as arithmetic, the system cannot balance.** The advantage being bought is *already points-balanced* — priced fairly on its own terms. The drawback funding it costs the taker **nothing**, because it falls on something they had no intention of doing. So the transaction is a fairly-priced benefit acquired at a discount funded by zero. Every such trade strictly increases effective power relative to a character who simply declined to play the game, and no adjustment of the numbers repairs it: the only price that makes the drawback honest is *zero*, at which point there is no economy left to run. This is why the answer is to decline the mechanism rather than to tune it.

**The test that follows, for telling a real quirk from a perk in disguise:** *would this drawback actually bite a character who wants this benefit?* If the answer is no — if the downside is one the taker has already decided not to care about — then it is **not a trade, it is an advantage**, and it should be priced as a **perk**. A trade only earns its discount when the same character genuinely feels both halves. (This is the same instinct as the magic keystone *price the capability, not its costume*.)

**So what *is* the reward for playing an interesting character? Playing an interesting character.** That is not a dodge, it is the premise of the activity. A drawback chosen because it makes someone worth playing pays out in every scene they're in; a drawback chosen because it funds a purchase pays out once, on the character sheet, before play starts.

This is also why the system must not bribe you into it. **The moment being interesting earns points, the choice stops being about the character** — you're no longer asking "who is this person?", you're asking "what's the exchange rate?" An incentive doesn't reinforce the good behaviour here; it replaces the motive with a worse one.

**And it scopes the game deliberately.** ForeSight is not built for play whose object is winning character construction. To be clear, **that is genuinely fun** — but it is *a different game*, not a style of this one. It's a construction-and-exploit puzzle that happens to use RPG rules as its raw material, and its characteristic output is **monstrosities**: builds that are mechanically superb and incoherent as people. Players who enjoy it entertain themselves precisely by producing the monstrosity; the absurdity is the punchline, and the "character" is a scorecard.

That's why the two can't be served at once. **The optimisation game's success condition is the roleplaying game's failure condition** — an extreme build is a win in one and an unplayable person in the other. A system that rewards both is just a roleplaying game with a superior alternative activity bolted on, and the alternative is easier and more immediately gratifying, so it wins.

So: no build-optimisation surface, no arbitrage between subsystems, no reason to bring a spreadsheet. Future features shouldn't chase it. The interesting decisions belong in play.

**This corrects an earlier note in this document.** The Coordination discussion claimed the CO merge "only works if quirks can be negative and grant points", reasoning that a deft-handed, clumsy-bodied character would otherwise be worse off than under DX/AG, where they could dump AG and bank the difference. That imported the GURPS assumption. **The banked points were the minimax artifact, not a feature owed to anyone.** The trade stays available and cheap — but it is a *character* choice, not an *economy*.

> ⚠ **Terminology to settle:** the DX/AG passage above says remarkable agility or prestidigitation "become **talents**". If a talent *is* a perk, unify the word; if they differ, say how. Two names for one carrier is exactly the kind of drift this document exists to prevent.

**Quirks come in two shapes: standing and intermittent.** A *standing* quirk applies whenever its scope does — nimble-fingered, one-eyed, carrying a few extra kilos (−EF on agility tasks and running speed). An *intermittent* one applies **when something already happening triggers it** — arthritis in cold or damp, an old wound that bites on the first hard exertion of the day, a limp that shows once you're carrying an exhaustion level.

The rule for intermittent quirks: **they must hang off a condition already in play, never their own timer.** Anything that asks the table to track "is it flaring today?" fails the survival criterion (cheap to track, changes only when it matters) and will be quietly dropped — at which point the character sheet is lying. Tie it to weather, exertion, an exhaustion level, or a roll that's being made anyway, and it costs nothing to run.

**Quirks come in named families, and a family carries its own combine rule.** *Appearance*, *Empathy*, *Coordination*, *Endurance*, *Age* — grouping them is not filing convenience; it is what stops a GM adjudicating stacking case by case at the table. Each emits a modifier with a **target**, a **scope** and a **combine**, exactly like a piece of equipment (see the equipment note above); the family is simply the combine group.

**A family is defined by its territory, not by how you pay for it — so one family spans perks, quirks and flaws.** *Endurance* holds a **perk** (you are built like a Kalenjin distance runner), several **quirks** (sprinter versus marathoner), and a **flaw** (a condition that guts your endurance across the board). They are one family because they all modify the same rolls and therefore all need the same combine rule; they are different carriers because they are paid for differently. Conflating the two questions — *what does it touch?* and *what does it cost?* — is what makes other systems' lists of this stuff unnavigable.

> **A note on the word — settled.** **Quirk** does two jobs: it is the **umbrella** for the whole spectrum (as in the governing rule above), and it is the name of the **middle carrier** — small, two-sided, free — as against a **perk** (great genes) or a **flaw** (blindness). The overloading is deliberate, and the alternatives are worse. *Trait* was tried and rejected: too vague, and it pulls toward **personality** when everything here is about **ability, body and circumstance** — the exact wrong connotation, given this game's central distinction between what a character *can* do and what they're *willing* to do. There is no neutral word worth teaching a reader.
>
> So: where the scope genuinely matters, **name the three** — *"perks, quirks and flaws"* — and use the umbrella elsewhere. The book's chapter is **Quirks**, because that is what a reader will look it up under.
>
> ⚠ **Still open:** *talent vs perk* (see the terminology flag above) — two names for one carrier, which is exactly the drift this document exists to prevent.

**Default: within a family, quirks do not stack — best applicable only, and this includes perks and flaws.** This holds across carriers: a perk and a quirk in the same family that fire for the same reason still give you only the better one. The same rule as tools and armor, and for the same reason: a +1 EF is worth roughly a whole Score in the sweet spot, so anything additive dwarfs the skill it modifies. 
**Exception: family members that aren't on the same axis do stack.** *Gorgeous* and *Scarred* are both Appearance, but they are not two ends of one dial to be netted off — they fire on different audiences and different readings, and a face can genuinely be both. The test is the one the combine rule is really asking: **do these two fire on this roll for the same reason?** Same reason → take the best. Different reasons → both apply. That question is answerable in a second, which is the only standard that matters.

**Why a family beats an attribute here: a quirk can be *specific* in ways a number cannot.** AP-as-an-attribute asserts a **total order** on attractiveness — that all observers would rank the same faces the same way, differing only in threshold. That is not what the world looks like. Observers agree substantially at the extremes and diverge sharply on **type**: whether an audience is oriented toward you at all, and then which particular striking thing they're struck by. A quirk can say *striking in a particular way, and here is who that works on*. An attribute can only say 13.

> **This supersedes the "AP stays" argument recorded in decided-simplification 6 and in the collapse test below.** That argument turned on **independence**: AP correlates with nothing — you can be weak, stupid, clumsy and gorgeous — therefore it must be an attribute. The reasoning was sound and **incomplete**. Independence is necessary, not sufficient. An axis must *also* be (a) something characters meaningfully differ on in play, and (b) a **scalar, observer-independent quantity**. ST is both: the rock goes up or it doesn't, and it does not matter who is watching. AP is neither — it is multi-dimensional *and* it is in the eye of the beholder.
>
> The founding principle that motivated keeping AP — **looks matter, and a system that denies it is lying** — is not abandoned here; it is better served. The false claim was never "looks matter". It was "looks are one number."

### The five: ST, CO, IN, PC, WP

**Final set, 2026-08.** DX+AG merged into CO, EM folded into PC, and **EN and AP left the attribute list entirely** to become quirk families. Nine down to five.

**The set has a shape, and the shape is the argument for stopping here.** **ST** and **CO** are the *power* and *finesse* of the body; **WP** and **IN** are the power and finesse of the mind; **PC** is the feedback loop between mind, body and surroundings. That is a structure a reader can hold in their head, which is the whole point of a game you can run from memory — and it is the first time the attribute list has had one. (It is a *presentation* virtue rather than evidence: the structure was noticed after the five were chosen, not derived before. But given two defensible sets, take the memorable one.)

**The cognitive win is geometric, not linear, and this is the part that matters most.** Counting *sinks* — how many places points can go — nine to five is a 44% cut. But that is not what a player actually does at the build screen. They **weigh attributes against each other**, and the number of pairwise tradeoffs is `n(n−1)/2`: **nine attributes present 36 comparisons; five present 10.** A **3.6× reduction in the thing that actually makes character creation feel like work.** Every axis removed takes a whole row and column of the comparison matrix with it.

That is the founding goal restated in arithmetic — *a character buildable in minutes, rules you can run from memory* — and it is the strongest single argument for stopping at five rather than six or seven. It also raises the standard each survivor must meet: with only five axes, each one gets far more of the player's attention, so an attribute that doesn't discriminate between characters is now conspicuous rather than merely inert. That is precisely the test EN and AP failed.

**Where EN's work went — and why the move was nearly free.** Exhaustion, Pain Resistance, convalescence and shaking off a stun are now **WP**. The rules had been writing those as *"EN or WP"* for years, which was the split telling us it wasn't carrying weight: if two attributes are interchangeable at every point of use, they are one attribute wearing two labels. Pushing through exhaustion really is a matter of refusing to stop. Purely **physiological** resistance — poison, venom, disease — went to **ST**, the body's robustness, where willpower plainly doesn't help. Endurance quirks supply the situational modifiers throughout.

**This rescues WP rather than diminishing it.** WP was itself a deletion candidate on the same evidence that indicted EN — it drove no skill formulas, and designs didn't differ on it. It now gates a large share of core resolution, which settles the open question of whether EN's departure should take WP with it: **decisively not.** The two had identical profiles only because neither was doing anything; give one of them the work and the tie breaks.

**And it removes a whole class of pointless finessing.** With five attributes and a folded skill list, the path from *intent* to *build* is short and obvious: **want to be good at melee? Raise the attributes the skill uses, buy levels in it. You are now good at melee.** You do not have to discover that you were also supposed to buy five adjacent things, without which your fighter is quietly non-functional.

**The rule this states, which the edition has been applying piecemeal without naming: if a build is non-functional without X, then X is not a choice — it is a tax, and it should not be a purchase.** Make it free, fold it into the skill that implies it, or make it an attribute roll everyone can make. This is exactly why **Pain Resistance and Stamina are not skills** (you roll the attribute; nobody can forget to buy them), why **Search and Initiative are in the free package**, and why *surgery is plumbing with different knowledge driving it*. It is also the same guard as the one on power-pool access above — **don't charge for what everyone must have** — so it is one rule with several applications rather than a set of ad-hoc kindnesses.

**The reason to care is that hidden prerequisites reward system mastery over characterization.** A player who knows the system builds a functional fighter; a newcomer with the same concept and the same points builds a broken one, and doesn't find out until the first fight. That is the *same* pathology as the disadvantage economy — the game quietly rewarding knowledge of the rules rather than interest in the character — and it deserves the same answer. **A purchase is only worth having as a purchase if declining it is a real choice.**

### The behavioural evidence for this, from 1986 (recorded 2026-08)

**This isn't a hypothetical failure — it is a measured one, from the edition that has the testing behind it.** 1986 chargen was full of gotchas, and the observed consequence was that **new players routinely had their character sheets rebuilt during the first session or two**, once they discovered they had built a pile of junk. That is behavioural evidence in the sense this document privileges: not an opinion about the rules, but a record of what people actually did with them.

**The dangerous part is why nobody complained: it was par for the course.** Every RPG of the era did this, so the cost was **invisible rather than absent** — normalised, and therefore never reported as a defect. This is a real limit on the evidence standard and belongs alongside it: *blind testing measures what testers noticed, and testers do not notice genre-wide conventions.* **Absence of complaint is not evidence of absence of a problem** where the problem is normal everywhere. Any rule surviving on "nobody ever objected" needs re-examining on those grounds.

**And the pleasure was real, which is what makes it a trap.** Mastery of the weird corner cases *was* part of the fun, and it would be dishonest to pretend otherwise. But that fun was **distributed regressively**: it accrued to players who already knew the system, and was **paid for by newcomers**, who bought it with a wasted evening and a character they had to throw away. That is the same shape as every other pathology in this section — the disadvantage economy, hidden prerequisites, minmaxing — a benefit to the system-literate funded by everyone else. Recognising the fun was genuine is not a reason to keep the mechanism; it is a reason to **find where that pleasure can be paid for honestly**.

**Which gives the design rule: put the depth where a mistake is cheap.** A bad decision *in play* costs you one roll, and you learn something. A bad decision *in construction* costs you the campaign, or an evening and a rebuild. So **construction should be forgiving and legible; play is where the system may be deep.** Mastering the Ease Factor ladder, reading a combat, finding the precise magical effect instead of the big one — all of that rewards system knowledge without ever producing a broken character sheet. The corner-case fun doesn't have to be deleted. It has to be **moved to where losing costs a round instead of a campaign.**

**One more consequence, and it turns the old workaround into a feature.** Rebuilding was universal and GMs permitted it as a matter of course — which means the table had already diagnosed the problem and was applying a **social** remedy to a **mechanical** fault. The 2026 edition should absorb that remedy rather than depend on it: say plainly that **a character may be rebuilt freely until the player is happy with it**, and make the tooling match. The web character sheet makes a rebuild cost nothing, so what used to be a GM's favour becomes a stated right — and the *first* line of defence stays the one above: don't build the gotchas in.

### Worked fix: the beats divisor was a gotcha, and it's gone (2026-08)

**The new rules had one of these too, and it's instructive that it survived this long.** Intense Action set beats-per-round at **Score ÷ 5** primary, **÷ 10** secondary, rounding up — which is a **breakpoint rule wearing a formula's clothes.** Firearms 20 and 21 are the same character in every way that matters and get **four** and **five** beats respectively. The player who knows this buys the 21st point; the player who doesn't spends it somewhere sensible and is quietly worse. *"WTF, you took 19 in Handguns?!"* is the sound of a system punishing someone for not having read it closely enough — the precise failure mode described above, reproduced by a 2026 rule rather than inherited from 1986.

**The fix used machinery that was already there: repetitions are tasks.** The attention ladder already priced doing two *different* things at −1 each. A second shot is simply a second thing, so it goes on the same ladder — and then there is nothing to look up, no threshold, no rounding. **You are never told how many actions you get; you decide how thin to spread yourself, and the dice price it.**

**It deletes rather than adds**, which is the signature of the right fix: the divisor goes, the round-up goes, and so does the *"an attribute used as the ability counts double"* patch — a special case that existed only because raw attributes bought almost no beats under a divisor that no longer exists.

**And the resulting behaviour is better on its own terms, independent of the gotcha.** A fixed allowance is not a decision; a ladder is one *every round*. **Skill now buys the option to spend beats rather than a ration of them** — a Firearms 25 shooter can take two near-certain shots or five long ones, and that's a real choice with a real cost. Meanwhile a **Firearms 10** shooter who empties a magazine is rolling SC 10 a shot and hits nothing, which is both correct and self-limiting: the rule no longer has to *forbid* what incompetence already punishes. Rules that stop you doing a thing are worse than rules that let you do it badly.

> ⚠ **Calibration, and it is real.** This is a meaningful nerf at the top: 5 beats used to be free for a Score-25 shooter and now costs **−4**, which at EF ≈ Score in the sweet spot is enormous. Two things to test: (1) whether **−1 per beat** is the right slope at all, and (2) whether **repeating one task should be cheaper than splitting between two** — firing twice is intuitively easier than firing while moving, and the merged ladder currently prices them the same. Resist fixing (2) with a second ladder unless play demands it; a gentler single slope is the cheaper answer.

### Worked fix: free movement was the same blind spot (2026-08)

**A second genre convention that nobody ever reported as a defect, for exactly the reason given above.** In previous editions of ForeSight — and in essentially every system either of us can name — **combat movement is free and automatic**. Which means *a complete klutz manoeuvres in a melee exactly as well as an acrobat*: the most common physical activity in the game is the one place your body doesn't matter. That is plainly wrong, it was never listed as a problem, and the reason is the one recorded above — **testers don't report conventions that are universal**. The chargen gotchas and free movement are the same blind spot found twice, which is good evidence the blind spot is real and worth hunting deliberately.

**What it costs to fix: nothing, because it rides the machinery already built.** Movement is a **Coordination** task on the attention ladder; the ground sets the ease factor; **QR7 loses your balance, QR10 puts you down.** On a clear dry floor the EF is high and nobody rolls — the rule is invisible until the footing matters, which is the survival criterion this document applies to everything.

**What it buys is disproportionate**, and it is mostly *situations rather than numbers*: backing off and tripping over something is a staple of action cinema and of real fights, and it has never once happened at anybody's table. Giving ground under pressure, disengaging from a committed opponent, fighting on stairs or scree or a wet deck — all of these become live. And it creates a **tactical distinction the old rules could not express at all**: the graceful fighter can break contact, circle to better ground and re-enter, while the clumsy one is committed to the fight whether he likes it or not, because backing out is a risk he can't afford.

**Aim gets the same treatment, and the pair suggests a general move.** Aiming stops being a free action or a special attention-cost and becomes **a fire action that points the weapon instead of discharging it** — same roll, same modifiers, and the **QR sets the advantage (`5 − QR`)**, so a brilliant bead is +4 and a botched one leaves you pointed at the wrong place. **Recoil then lands where it belongs**: re-acquiring after a shot is an aim taken under recoil, so rate of fire regulates itself physically and a heavy weapon is slower without any rule saying "heavy weapons are slower."

**Aim went one step further, and the step is worth recording because it fixed a bug in the first version.** Treating aim as an ordinary repeated task meant the attention ladder *ate* it: three aims plus a shot is four beats at −3 apiece, so the carefully aimed shot came out **worse than a snap shot** — exactly backwards. Two changes fixed it, and both improved the rule on its own terms:

1. **The bead ratchets.** Your bead is `5 − QR` of your **last** aim and it applies to your **next beat, including the next aim** — so a good bead makes a better one likelier. Aim once for a rough +1, again to settle at +2 or +3, again for +4.
2. **The ladder counts outcomes, not rolls.** Beats poured into *one* shot are concentration; beats spent taking *more* shots are division. **Patience is free; greed is not.**

**The ratchet caps itself without a cap**, which is the part to be pleased about. The ceiling is +4, and at +4 another aim can only hold or lose it — a QR4 knocks you from +4 back to +1. So you aim until satisfied and then shoot, because the next aim is pure risk. Nothing forbids over-aiming; **the mechanic simply stops paying**, which is always the better way to bound a behaviour.

**And it replaces a sticky modifier with an activity.** The old *taking a bead* handed you a flat **+3** that sat there until you did something else — a state, not an action. A bead now lasts **one beat**: spend it shooting, spend it aiming again, or lose it. The sniper lying in wait is *doing something* every beat and can be interrupted at any of them, which is both truer and far better for play. It also gives **recoil** and **target movement** an honest home — each is simply a penalty on the aim you must keep making.

### Design note: position as a named state, not a measured distance (2026-08)

**Most systems force a choice, and it is a false one.** Either position is abstracted away entirely — the theatre-of-the-mind approach, where nobody has a meaningful reason to move and combat becomes an exchange of attack rolls — or position is *measured*, which means a hexgrid, a battlemat, and a box of figures. Par for the course, both ways, and neither is what a table actually wants.

**The three-band reach model is the third option.** Each melee weapon prefers **Reach**, **Normal** or **Close**; you get +1 at your own band, −2 one off, −4 two off. Position therefore *exists, matters, and is contested* — but it has **three values**, so it can be tracked in conversation.

**The load-bearing structural detail: it is one state per *engagement*, not a position per combatant.** Two fighters share a single band, agreed between them, and changing it is a contested combat move. That is one word to remember per exchange — which is why it survives without a map, where anything requiring each fighter's location does not.

**What it buys is a *qualitative* reason to move.** *I have a two-handed sword and he has a dagger: I want him out there, he wants to be inside my guard.* That sentence is the whole tactical situation, it needs no measurement, and it generates the manoeuvring that ForeSight melee has always been good at — previously at the cost of wanting figures on the table. It also means **only one fighter can be happy at a time**, so a melee is a running argument about distance rather than a stationary dice exchange.

**It also answers the *symmetric* case, which is the common one and the one most systems fail.** Two fighters with sword and shield both prefer the same band, so reach alone gives them nothing to contest — and yet real fights between equals are full of movement. Most games have no answer here at all: movement in melee is inert unless somebody has bought a special-case feat for it. ForeSight already had the answer and it only needed connecting: **giving ground is a defence.** Yielding distance blunts an attack *and* takes you out of your own band, so the defender trades his +1 for defensive advantage and the attacker must spend a beat closing back to reclaim his. **Press, yield, close, yield** — the rhythm of a fight between equals, falling out of two rules written independently, with nothing added.

**And the two rules together make Coordination decisive in melee without a rule saying it is.** Give two identically equipped fighters different CO and the better mover can **strike and give ground**: his blow lands in-band at +1, the counter comes from a band neither wants at −1, and reclaiming it means *coming after him* — a contest the slower man is worse at and which puts him on the floor if he loses it badly. **This is the fencer, and it is emphatically *not* a happy accident — it is one of ForeSight's original gedanken cases**, designed for deliberately and **proven in play under the 1986 rules**. The claim to make here is therefore not novelty but **cost**: 1986 delivered the fencer only by finessing **three** things in concert — **Speed**, **Initiative**, and **Melee Weapons** — where 2026 gets the same archetype out of rules that all exist for other reasons (reach bands, the footwork roll, the attention ladder), and without a Speed stat at all, since **CO** absorbed it. Same proven behaviour, far less machinery.

**Which makes the fencer a regression test rather than a nice-to-have.** It has behavioural evidence behind it: it worked at tables, repeatedly, for years. So if a change to reach, footwork, or the ladder stops producing a viable strike-and-withdraw fighter, **that is a regression to be fixed, not a matter of taste.** Any recalibration of the `+1 / −1 / −3` spread or the ladder slope must be checked against it. (The magical fencer in the power/finesse note is the same design target in a different subsystem — a recurring intent, not a coincidence.)

**The exploit it would otherwise be is closed by making range *contested* rather than declared.** Withdrawal and pursuit are one opposed Coordination roll, so the better mover wins the argument **usually, not automatically**, equal QRs hold the distance, and both spend a beat on the ladder. What a CO advantage buys is *the good end of every exchange* — not free hits, and not an infinite loop.

**Why the deep-skill version works — and it is the *over-20* rule doing it, not a curve artifact.** A large skill advantage lets you back right off and *wear* the penalty, because **Score past 20 is paid in exactly the currency the penalty is denominated in**: Melee 25 is **20+1**, and that spare **+1 EF cancels the −1 for standing off-band**. A 20+1 fighter fights a band away from his weapon's best distance and is *no worse off than an ordinary expert standing in his*. That is a designed consequence of "every 3 points over 20 is +1 EF", not an accident of the arithmetic.

**Below 20 the same step bites much harder**, and here the multiplication does the work: `SC = Score × EF`, so the loss comes off a big Score's **surplus** (Melee 20 off-band is SC 80 — still fine) and off a small Score's **chance of connecting at all** (Melee 10 off-band: 60 → 40). **Adverse conditions therefore favour the expert** — darkness, rain, broken ground, awkward distance — true to life and almost never modelled, because most systems use *additive* modifiers where −2 is −2 for everybody. Worth stating in the rules text so GMs reach for it deliberately.

*(Corrected 2026-08: an earlier version of this note used "Melee 25 → SC 125", forgetting that **Scores cap at 20 for the multiplication**. The conclusion survives; the mechanism is the over-20 EF bonus.)*

### Combat tempo: decisive or ineffectual, never attritional (2026-08)

**The observed figure, across decades of tables: a ForeSight fight takes a few minutes of play, and thirty at the outside. A D&D fight can eat an entire session.** That is behavioural evidence of the kind this document privileges, and the gap is not a matter of pacing skill — it is structural.

**The mechanism is not lethality — it is that being wounded has *consequences*.** A wound is **−(its level) to everything you do**, so the first solid hit makes you worse at defending, at moving, at hitting back; which makes the next hit likelier; which makes you worse again. **Damage feeds back into the thing that prevents damage**, and a fight tips. Add stun, shaken and exhaustion, which stack on the same character, and it tips faster.

**Contrast the pool.** Hit points *are* the war of attrition — if it takes N landed blows to drop someone, combat length is bolted to N and the middle of every fight is arithmetic. Worse, an HP character fights at **full effectiveness at 1 HP**, so there is no feedback, no tipping, and no signal: the fight is a flat exchange right up until someone drops.

**So the second, less obvious gain is that a ForeSight fight has a *readable state*.** Because damage degrades, both sides can see who is losing **while it is still happening** — and that is what makes it *hopeless-looking* rather than merely short. In a pool system only the GM knows the score.

**So exchanges come out decisive or ineffectual, and rarely in between** — which is also what the QR distribution does on its own: half of all successes are QR4, a quarter of the maximum. Most passes produce a nick, a stumble, a parry that held; occasionally one produces a corpse. The *rhythm* is therefore nothing-nothing-nothing-**everything**, which is both what violence actually looks like and what reads well at a table.

**The consequence worth being explicit about: the decisive phase is *before contact*.** Awareness, initiative, waiting for a trigger, footing, distance, who is armed and who is ready — that is where the small stacked advantages accumulate, and by the time blades cross the fight is largely already decided (see the *Unforgiven* note above). Combat is a **mode you pass through**, not the main loop. If a fight consumes a session, the game is *about* fighting, whatever else its text claims.

**And because the state is readable, the *right* outcomes become available.** A losing side that can see it is losing will **surrender, break, flee, or beg** — so fights end the way fights actually end, which is rarely with everyone dead. The interesting decision is not *"do I hit him again"* but *"is this still worth it"*, and it gets made mid-fight, with real information, by both sides. **Mercy, prisoners, and running away are mechanically supported outcomes** rather than GM fiat.

> ⚠ **The honest cost, stated in the rules rather than discovered at the table.** Getting hurt is *expensive* and the loop is unforgiving once it starts, so characters who fight fair and often will accumulate consequences fast. The behaviour that follows is correct for the fiction ForeSight runs — avoid the fight, negotiate, ambush, bring overwhelming force, and disengage early when it turns — but it is genuinely **not** the D&D bargain, where combat is the entertainment, you are at full strength until you drop, and death is rare. A table expecting that will be surprised. Tell them first.

### Same odds, different outcomes — and what that gives the GM (2026-08)

**Two systems can agree on *who wins* and disagree completely on *what winning looks like*.** Put a combat-optimised ForeSight character against a combat-optimised HERO or RuneQuest one and the **probability of prevailing may be equal or better** for the ForeSight character. The *spectrum* is what differs: the HERO/BRP build tends to win **without a scratch**, or with wounds that don't signify. The ForeSight build may come off clean — and stands a fair chance of ending the fight **significantly wounded**.

**The structural reason is that ForeSight has a *populated middle*, and the comparison systems mostly don't** (Tonio's reading of them, and both are doing it deliberately):

| | What most outcomes are | What the tail is | Does the middle bite? |
|---|---|---|---|
| **HERO** | nothing — *passive defence* is a penalty on incoming attacks, i.e. **"doesn't get hit"** | *(by intent, there isn't one)* — a basic character survives a 9mm to the head, and being hurt means **hit points need topping up** | No. Characters are meant to be **practically unkillable and un-slow-downable** |
| **RuneQuest / BRP** | *"'tis but a scratch"* — passive **defence** plus active **dodge** and **parry**, and then armour subtracting on top | a critical to the head and **you are dead**; crippling exists but is rare and fixable | Barely — the middle is nominal, so outcomes are effectively **bimodal** |
| **ForeSight** | **a light wound, and a light wound is a pretty huge bummer** — as is one level of exhaustion | incapacitated, then dying | **Yes. That is the whole design.** |

**And the bimodality isn't a flaw in those systems — it is *forced* by the mitigation stack.** Layer enough machinery that reduces the chance of taking **any** damage — a passive to-hit penalty, a dodge, a parry, then armour subtracting from whatever survives all three — and the probability mass piles up at *zero*. Once nothing normally happens, the only way to make combat frightening again is a **critical, one-shot tail**. The design ends up with *nothing, nothing, nothing, dead* because it built three layers whose job is to produce *nothing*.

**ForeSight's answer is that every defensive layer is *graded* rather than binary.** A defence is an opposed QR that **eats part** of the blow rather than negating it; armour **absorbs** but weapons **pierce**; and what lands arrives as **levels that penalise you immediately**. Nothing in the chain has "and then nothing happens" as its normal output, so the middle of the distribution stays populated and no lethal tail has to be bolted on to make anyone care.

> **Design rule: prefer graded mitigation to binary mitigation.** A layer that *zeroes* outcomes hollows out the middle and forces a lethal tail to compensate. A layer that *reduces* them keeps every outcome in play.

> ⚠ **Calibration constraint that follows, and it is load-bearing: level 1 must already hurt.** A **light wound** and a **single exhaustion level** each need to be a genuine bummer. If either drifts toward "'tis but a scratch", the middle collapses, and everything above — readable state, graduated GM feedback, surrender and flight as live options — collapses with it. **Check this first whenever the damage or exhaustion numbers are recalibrated.**

**But the real prize is what it hands the GM: a feedback channel with intermediate values.** In a game where you are fine until you are dead, the GM's only instrument for *that was a bad decision* is **killing the character** — an instrument that is terminal, unrecoverable, and socially fraught, and which therefore teaches nothing except that the table is dangerous. ForeSight says the same thing quietly and proportionately:

> *"That was dumb — you died."* versus *"That was dumb — you're medium wounded now."*

**The second one is a lesson; the first is an ending.** The player learns it, keeps playing, and carries the consequence into the next scene — which is also where the wound does its second job, because it is still −(level) to everything when the next thing happens.

**And it keeps the GM honest without making them an antagonist.** With only a terminal instrument available, a GM who wants to signal *that was a mistake* must either **fudge** — dishonest, and it hollows out every future roll — or **execute** — adversarial, and it feels personal however fair the dice were. A graduated consequence lets them simply apply the rules and let the result speak, which is what this document asks of every other mechanic (see *don't hide a player's own character from them*). **Mechanics that force the GM to choose between lying and punishing are badly designed mechanics.**

### Closing the circle: the three-hour combat, solved four times over (2026-08)

**The problem is a *time-budget* problem, and that is the honest way to state it.** Session time is the scarcest resource any table has. A fight that eats three hours has not merely been slow — it has **crowded out everything the game is actually for**, and no amount of enjoying the fight changes what it displaced.

**ForeSight attacks it from four directions at once, which is why it doesn't leak.** A single clever rule can always be routed around; four independent mechanisms cannot:

1. **Fights are short.** No hit-point pool to grind, and a QR spread that makes exchanges decisive or ineffectual rather than incremental. There is no middle phase made of arithmetic.
2. **Fights are worth avoiding.** A light wound is a serious bummer, and you don't recover from it by topping up a number — so the sensible response to a fight is *not to be in one*.
3. **Fights end before they finish.** Because damage degrades and the state is **readable**, a losing side can see it losing and will surrender, break, or run — so fights conclude at the point of decision rather than running all the way to a body count.
4. **Avoidance is playable and rewarded.** Awareness, Initiative, waiting on a trigger, position, footing, ambush, and simply talking. The pre-contact phase is where the small advantages stack, so **preparation is where the skill lives** and a well-played approach can settle a fight before anyone rolls to hit.

**The fourth is what makes the first three honest, and it is the one most easily left out.** Making combat unattractive *without* providing something better to do is not design, it's frustration — the table still fights, only now resentfully. This is exactly the friction test applied to combat itself: **combat is friction, and the rewarded countermove is not fighting.** Avoidance has to be *answerable* and *rewarded*, or "combat is dangerous" is just a tax on the only activity you supplied.

**But the alternative paths must themselves have friction, stakes and risk — or they are not alternatives, they are exits.** This is where the argument closes on itself: **friction is story, and story is the reward.** Friction is therefore not a cost that some separate reward compensates for; **it is the mechanism by which the reward is produced.** A sneak past the guards that cannot fail, a negotiation that cannot go wrong, a journey that cannot cost anything — these don't *save* the evening from combat, they **empty** it. You have traded a bad three hours for a hollow ten minutes.

**So every path has to be a real one.** Talking your way in must be able to fail badly, and interestingly. Going around must cost time, or footing, or exhaustion, or the element of surprise. Preparation must be spendable and losable. Each path must pass the same three-part test as any other friction — **compressible, answerable, rewarded** — and each must be somewhere that things *go wrong*.

> **The deeper cause of the three-hour combat, and the last one to name: players go where the system has teeth.** If combat is the only subsystem that can genuinely go wrong, a table will fight — not because it wants to, but because fighting is the only place the game answers back. Most systems implement combat to three decimal places and leave persuasion, travel and intrigue as a shrug and a GM ruling. **The fights are long partly because they are the only thing that is really there.**

**Which sets the brief for every chapter still unwritten** — Interpersonal, Travel, Religion, NPCs, and the rest. They do not need combat's page count; they need **combat's consequence**. A social scene that can leave you exposed, a journey that can leave you exhausted in the wrong place, a bargain that binds — each with a countermove that competence answers and skill is rewarded for. Get that right and the game stops needing to *discourage* fighting, because fighting stops being the only place where anything happens.

> **Net: the game spends its time on what it is about.** Combat stays available, frightening, and quick — and the hours it does not consume go somewhere that can also go wrong, which is the only kind of time worth having back.

### Design brief: Interpersonal — "Interact or Die" (2026-08)

**Source.** A 1986 section survives as **§3.2 Character Interaction** (`legacy/foresight-1986/foresight-1986.md:2825`). A fuller treatment existed in **ForeSight Enhanced**, which is **missing from `legacy/`** and should be hunted down — Tonio gave a talk on this material titled *"Interact or Die"*. Note FSE overshot into complexity generally, so mine it for the **model**, not the machinery.

**What interaction is *about* — four dimensions:** **relationship** (building or maintaining), **information** (getting it), **persuasion**, and **deception**.

**Both parties arrive with a goal**, even if one of them only wants the conversation to end. That is the first thing 1986's version lacks: its NPC is a *demeanour on a table*, not a participant with an aim.

**The load-bearing idea: effects land on any dimension, for either party, intended or not.** You went in for information and the net result is that **you gave** information — they inferred what you were after, and from that your underlying intent — **and annoyed them**, changing a relationship, or creating one where none existed. And all of it runs both ways. **A conversation is an exchange in which every move can move any cell, including cells you weren't playing for.** That is what makes interaction worth mechanising at all, and it is precisely what a single Persuasion roll cannot express.

**Abilities**, in the 2026 five-attribute frame: **PC** (with the empathy quirks) reads, **IN** reasons, **WP** controls. Then the *passive* contributors — **Appearance** (now a quirk family), **Charm**, **Confidence**. The split maps cleanly onto the attribute shape: **WP is what you emit under control, PC is what you read back**, and IN is what you do with it. PC is the feedback loop, exactly as in the five-attribute note.

**Structured, tense interaction can borrow the Initiative rules** — an interrogation, a cross-examination — with empathy modifiers very much applying. **WP is controlling and measuring your own response; PC/Empathy is bomb-damage assessment.** 1986 already gestures at this: the spokesperson makes an Empathy roll *before* to read the demeanour, and *another after* to find out how it landed. Keep that two-roll shape; it is the read-act-read loop.

> ⚠ **The hard constraint, and 1986 states it too:** *"I do not recommend that this system be used against/on PCs, since it is usually more fun to act out the part."* **Mechanics must not turn player input into outcomes, and must never replace talking.** The player says what they say. What the dice decide is **what you perceive**, **what you can control**, and **what happens to NPCs** — never what a player's own character believes, feels, or says.
>
> **The concealment distinction that follows** (and it separates this cleanly from the secret-Piety anti-pattern): hiding **how your move landed on someone else** is legitimate — you genuinely don't know, and reading it is what the Empathy roll is *for*. Hiding **your own character's state** is not. 1986 conceals the Charisma QR, which is fine on that test; secret Piety is not.

> ⚠ **The design risk is obvious and must be designed against from the start.** Four dimensions × two parties is eight cells, and eight cells is a spreadsheet — which fails this document's own friction test at *compressible*. The likely resolution: **one roll, one QR; the GM narrates which dimensions moved**, and only *persistent* changes get written down (a relationship level, information gained or leaked). Nothing tracked between the moments it matters.

### The social skills, in detail (2026-09)

**The BEFs are cut to 3, and the reason is the article's own rule.** *"Interact or Die"*: **any skill use without relevant player input, however inane, incurs a −2 penalty; a player who has a good idea of what he/she wants a given roll to represent and expresses this idea can receive very good positive modifiers."** Written as a penalty that is exactly the mis-framing the *price the good habit* note warns against, so the baseline moves instead: **Charm, Confidence and Perform carry a BEF of 3**, which *is* the "I use my Charm on her" case, and **saying something worth hearing earns it back and more.**

**Why these three and not every skill.** The −2 is stated generally, but for most abilities the input is implicit and adequate — *"I shoot at him"* tells the GM everything. **Social skills are the case where the input is the substance**: what you actually say *is* the attempt, so the bare roll is genuinely a worse attempt rather than a normally-specified one. The BEF should describe the typical application, and for these three the typical unengaged application is the −2 case.

*Worked: a competent professional at Score 15 who just rolls is at EF 3 → **SC 45**. The same professional who says something apt is at EF 5 → **SC 75** — the tradesman anchor. Engagement is worth about thirty points, which is roughly what it's worth in life.*

**And the input has to be *relevant*, which is what stops it inflating.** The article's example is exact: rolling the wine around your mouth and remarking on it works on a villain of good taste and fails on a boor. The size of the bonus is a judgement about **fit to this listener**, not a reward for having spoken — so a player cannot farm it by narrating.

#### Charm and Confidence were overlapping, and the 1986 split is the right one

Both skills claimed "persuasion". They shouldn't. The original definitions are cleaner than what we had:

| | It moves | It is |
|---|---|---|
| **Charm** `(IN+PC)/2` | **how they feel about you** | warmth, affability, social grace, presence, first impressions |
| **Confidence** `IN` | **what they'll do** | persuading, fast-talking, bluffing, lying convincingly, bribery, intimidation, composure |
| **Perform** `(IN+PC)/2` | **what they believe you are** | music, acting, oratory, the expressive arts; disguise and sustained impersonation |

**Charm makes them like you; Confidence makes them do things.** The two are genuinely independent — the bully who gets compliance without affection, the delightful person nobody obeys — and keeping them separate is what lets a character be one and not the other.

#### The four dimensions are mechanically anchored, not just descriptive

This is the payoff, and it was not obvious until the skills were pulled apart:

| Dimension | Carried by |
|---|---|
| **Relationship** | **Charm** |
| **Persuasion** | **Confidence** |
| **Deception** | **Confidence** (the quick lie) and **Perform** (the sustained role) |
| **Information** | **PC**, with the empathy quirks — an *attribute roll*, not a skill |

**That information is an attribute and not a skill is deliberate and consistent**: it sits with Pain Resistance and Stamina, the things everyone does by nature and nobody should be able to *forget to buy* (see *no mandatory purchases*). Reading people is not a purchase; it is what PC is *for*. It also means every character can always attempt the read — which the interaction loop needs, since **PC is the bomb-damage assessment** after every move.

**Oratory stays in Perform** *(settled 2026-09)*. The article puts oration outside Confidence, calling it *"a combination of literary skill and charisma"* — and the instinct behind that survives, but the carrier is Perform, for a reason that is mechanical rather than taxonomic:

> **Charm and Confidence work on a *person* whose reaction you can read. Oratory works on a *room* you cannot.** The interaction loop's read-back — PC as bomb-damage assessment — is what those two skills steer by, and it barely functions on a crowd. A speech is committed before you can tell how it is landing, which is a different act, and Perform is where acts-committed-to-an-audience live.

**And the article's "literary skill" half is preserved as the pattern Perform already uses: Perform is *delivery*; a Field is *content*.** Craft art is Repair plus a Field; a disguise is made with a Field and worn with Perform; a speech is written with rhetoric — a Field — and **delivered** with Perform. One rule, three applications, and no need to reach for Charm.

### The quantity that matters is *relative net* success (2026-08)

**SC 100 is certainty of the *roll*, never of the *outcome*.** A melee attack is opposed — his defence can eat part of it or all of it — and even a landed blow is then filtered through location, armour and the wound track. So "I cannot miss" is not "I cannot fail"; it only means the first link in a chain of several holds. The same is true of the shot that is aimed, taken, located, and then absorbed.

**Which sharpens "adversity favours the expert" considerably.** The point is not the expert's absolute success chance — it's the **gap in net outcomes**. Drop the ease factor on *both* fighters and the expert pays out of surplus while the novice pays out of his chance of doing anything at all; the *ratio* of net successes moves further than either number does. **Skill in this system is expressed as skill-and-counter, not as a solo throw**, so it is always the relative quantity that decides the fight.

**The design exemplar is *Unforgiven*.** Munny does not win because he is fast. He wins on **a stack of small, individually unremarkable advantages** — he shoots the armed man first, he picks the moment, he has the weather and the dark, and above all he is *calm*. The film argues this in its own text: Beauchamp's education is precisely that the man who wins is the one who **took his time**, not the quick one. **A game that models gunfighting as one "Fast Draw" number cannot produce that scene.** A game of many small ease-factor modifiers, each attached to a decision, produces it as a matter of course — a high probability of the expected result, and no certainty.

**And the reason to decompose a task into rolled steps is *narrative legibility*, not fidelity.** This is the real justification for turning aim and movement from free actions into rolls. When the chain is made of real steps, **failure acquires a cause you can name**: you didn't "just miss" — you never settled your bead, or you didn't see him in time, or you went over on the wet cobbles. Success gets the same treatment. One roll yields "you missed"; a chain yields a *story*, at identical probability and no extra bookkeeping, because each step was a decision someone was making anyway.

> ⚠ **The bound.** Decompose only the steps that are **genuine decisions**. A step nobody chooses is not a story, it's a die roll with a costume on — and that way lies the action-point bookkeeping this edition exists to delete.

**And it composes with the footwork rule rather than duplicating it.** Range control is simply *the commonest reason to move in a fight*, so closing on a spearman is an ordinary Coordination task, opposed, that can be failed — and failing it in the wrong place is how you end up on the floor.

### Framing principle: price the good habit, not the omission (2026-08)

**A bonus for doing the sensible thing and a penalty for skipping it are arithmetically identical and behave completely differently at a table.** ForeSight 2004 already applied this to firearms — the handgun BEF was knocked *down* and *having aimed* became a positive modifier, rather than leaving the BEF high and penalising the unaimed shot. Same numbers, different bookkeeping, and the second one actually happens.

**The asymmetry is about who is holding the incentive:**

- **A bonus is claimed.** The person who benefits is the person who has to remember it — the only bookkeeping arrangement that has ever reliably worked. And a *forgotten* bonus is self-correcting, because the player notices and says so.
- **A penalty must be imposed.** The GM has to remember it *and* be the one to apply it, against a player who would rather they didn't. A forgotten penalty is **silent and permanent**: it makes everyone quietly better than they should be, and nobody at the table ever finds out.

**Applied, and it also removed a divergence rather than creating one.** Aim was briefly put on `4 − QR` to match PM, which left it disagreeing with the One Rule's general **Build** chain (`5 − QR`). The better fix keeps **one chaining number for the whole system** and moves the *baseline* instead: **aim stays on `5 − QR`, and the aimed-attack skills — Firearms, Archery, Heavy Weapons — take a BEF of 4 rather than 5.** A rough bead (+1) then reproduces the old numbers exactly, and a good one beats them. This is the general lesson in miniature: **when a modifier is mis-framed, fix the baseline, not the modifier** — moving the modifier breaks its consistency with every other use of the same idea.

*(Note the firearm's forgivingness now lives in the **skill formula** rather than the BEF, which is where it belonged: Archery is a ½-skill you spend years on, Firearms is not. That distinction survives the BEF cut untouched.)*

**So set the BEF at the careless baseline** — the shooter who raises the weapon and fires — and let aiming, bracing, choosing the moment, using the right tool and taking a spotter earn their way up. **Failing to do them earns nothing, which is punishment enough.**

**This is another instance of the absolute standard.** Games write "unaimed: −2" because that is how a *designer* thinks — a deviation from the ideal case — not how a *table* plays. It is par for the course, it has never been questioned, and it is wrong for a reason that has nothing to do with the numbers being wrong.

> ⚠ **The bound.** This does not license inflating everything into bonuses; that just moves the arithmetic and adds a stack of modifiers to remember. It says: when a modifier is genuinely *optional good practice*, express it as the bonus. Situational facts the world imposes — range, darkness, cover, a moving target — remain penalties, because there is no habit being rewarded and no player who wants to remember them anyway.

> **The general move, worth stating because it keeps paying: replace a free or automatic action with an ordinary roll whose *quality* produces the next state.** It adds no subsystem — the roll, the ladder and the QR table already exist — and it converts a piece of dead bookkeeping into a source of situations. It also gives **QR10** a consistent job across every action type: *you may take no further action of this kind this round*, which is what removed the need for a cap on beats.

> ⚠ **Watch for leverage concentration** — the standing caution from the Coordination note. **CO** gates pre-emption plus everything DX and AG separately gated; **WP** now gates every exhaustion check, Pain Resistance, and convalescence. Two of five attributes carry a lot. The mitigation for WP is that its load is almost entirely **defensive** — maxing it buys durability, not capability — so it should not dominate the way an offensive concentration would. **Verify during point-economy playtesting.**

**Worked family: Endurance — and why it does *not* follow AP out of the attribute list.** *(Written before the decision above; the conclusion did not survive, but the reasoning that produced the AP/EN distinction did, so it is kept.)* EN and AP look like the same case (both drive few or no skills; both bundle several things under one number) and they resolve differently, which makes the pair a useful calibration of the tests.

EN fails the *multi-dimensionality* half: it currently bundles at least three things that correlate poorly — **sustained output** (can you march all day), **resistance to insult** (disease, poison, cold, hunger), and **recovery rate** (how fast you clear an exhaustion level). The unfit man with an iron gut and the marathoner who catches every cold are both ordinary. So far, this is the AP complaint.

But EN **passes the observer-independence test that AP fails**. Whether you can still be walking at hour nine is a fact about the world; nobody's taste enters. There is a real central tendency — *fit* — that a single number tracks usefully. And that is precisely the configuration the framework already has an answer for, because **Coordination is the same shape**: a genuine central axis, with the interesting variation living in deviations from it. CO kept its column and grew a quirk family. EN should do the same.

So the rule the pair establishes: **multi-dimensional + observer-relative → the axis was an illusion, replace it with the family (AP). Multi-dimensional + observer-independent, with a real central tendency → keep the axis, add the family for the deviations (EN, CO).**

This also answers the standing critique that character designs don't differ on EN. The likely cause is not that endurance doesn't matter — it is that **EN is featureless**: there is nothing to *say* about your endurance except a number, so nothing about it is character-defining and nothing about it shows up on the build screen. A family gives it things to say. That is a testable prediction and a cheaper experiment than deleting an attribute: add the family, see whether designs start differing.

The family spans all three carriers, which is what a family is for: a **perk** (built like a Kalenjin distance runner — a clean advantage, bought at full price and narrow enough to be affordable), **quirks** (sprinter or marathoner; an iron gut), and **flaws** (a condition that guts endurance across the board). And it has somewhere real to attach — every member hangs off the **exhaustion track**, i.e. off rolls already being made, which is the survival criterion for intermittent quirks.

**Chronic conditions: a four-line template, not a subsystem.** Haemophilia, asthma, diabetes, epilepsy, chronic pain, a joint that never set right. These are the stress test for the quirk machinery, because they are **diverse, specific, and endless** — no catalogue will ever be complete, so what the game must ship is a way to *write one in a minute*. Four lines, and they are the equipment modifier record (target / scope / combine) with the fields renamed for a human being:

| Line | What it says | Why it's this |
|---|---|---|
| **Attach** | the roll or track it touches | must be one **already being made** — wounds, exhaustion, Pain Resistance, an attribute check |
| **Trigger** | when it bites | must be a condition **already visible at the table** — cold, dust, exertion, a missed meal, an injury. **Never its own timer** |
| **Effect** | one thing, usually an EF shift, a lost automatic pass, or a recovery penalty | one line, or it won't survive contact with play |
| **Management** | the medication, equipment or routine that suppresses it | the interesting half — see below |

**The management line decides which carrier the condition is.** ForePlay already had this exactly right, in one clause: *"Myopic — can be corrected with technology (**in which case it's a Quirk**)."* Short sight plus spectacles is a small two-sided thing you occasionally lose — a **quirk**. Short sight in a world with no lenses is a **flaw**. The condition did not change; its management did.

That makes the fourth line load-bearing rather than decorative, and it means **the same condition changes carrier with the setting**. Haemophilia at TL5 is a prescription and a quirk; at TL1 it is a flaw, and a reason you did not reach adulthood. Same four lines, entirely different life. This is the **setting visible through the rules** — a founding principle, not a bonus.

**Management is also where the drama is.** A well-managed condition is *invisible* almost all the time, which is both true to life and exactly right for play: it costs the table nothing until the story takes the management away. Insulin needs refrigeration; an inhaler is a small object that can be lost, crushed, or left in the other coat. The condition is not a penalty the character carries around — it is a **dependency the adventure can reach for**, and everyone understands its loss instantly without being told the rule.

**Severity needs no levels — write the condition twice.** Mild and severe asthma are two entries, not one with a dial; often the mild one is a quirk and the severe one a flaw. Cheaper to run and easier to pick.

**Conditions can be acquired in play.** A wound that heals badly becomes a chronic quirk — or a flaw, if it's bad enough — by the same template. This is the honest version of a scar table: consequences that are specific, permanent, and hang off machinery already in motion.

**No upside is required, and none is manufactured.** Most of these have no compensating good half — which is precisely the definition of a **flaw** rather than a quirk, and is why the sixth carrier had to exist. **They grant no points**, because drawbacks never fund anything here, and they cost none, because charging a player for their character's body would be absurd. You take one because it is who the character is — which is the whole answer this game gives about why anyone builds an interesting character. What the game must not do is treat a condition as either a tragedy or a secret advantage. It is a fact about a body, it is specific, it is bounded, and the rules should be as matter-of-fact about it as a character's height.

**The selection heuristic falls out of the permanence column: a quirk is who you are; a familiarity is what you've been doing lately.** Jackie Chan learning roller-skating for one film is emphatically *not* a quirk — it isn't permanent and it isn't character-defining; it's a familiarity, and pricing it as a quirk would be a category error that also makes it far too expensive. Conversely "nimble-fingered" is not a familiarity: you don't stop being it because you changed jobs.

Before adding an attribute or a skill, check whether one of those six already carries the distinction — **and check you've picked the right one**, because getting the carrier wrong misprices the thing even when the decision not to add an axis was correct.

**The test — and it must fail in *both* directions to justify a split:**

1. *Forward:* does being good at X make you good at Y? — "Can I be a skilled acrobat and be hopeless at climbing a rope or throwing a ball?" **No.**
2. *Reverse:* does not having X make Y impossible? — "Is a gifted athlete fundamentally unable to do a cartwheel?" **No.**

If competence transfers either way, it's one skill. Split only when both answers are genuinely yes — which is rare, and is why the skill list is short.

**The real-world case is Jackie Chan.** Trained from childhood in acrobatics and martial arts, then acquiring whole new physical vocabularies for individual films — extreme roller-skating for one, a ball sport for another. That is *exactly* the model: a very high broad skill, plus narrow **familiarities picked up deliberately and comparatively fast** for a specific purpose. It also marks the real difference between the two mechanisms — a skill is long accumulation, a familiarity is something a motivated adult can go and get. Trying to model Chan with a pile of separate skills gets both halves wrong: it fails to explain why he's instantly credible at a sport he learned last month, *and* it charges every other character for distinctions they don't have.

**And crucially it isn't lone-genius stuff — his whole stunt team learned the same disciplines.** That matters for calibration, because it means rapid acquisition of a new physical vocabulary on a strong athletic base is **ordinary behaviour for trained professionals**, not a superhuman outlier to be modelled with a rare talent or a heroic point cost. So the familiarity mechanism has to be priced accordingly: cheap and quick enough that *an entire team* can pick one up for a project. If acquiring a familiarity feels like a character-defining investment, it's priced wrong.

Why this is the right default: a new attribute or skill is a **permanent column on every character sheet**, paid for by everyone in complexity whether or not they care. A quirk, an inclination, or a familiarity is **opt-in, cheap, and narrower than the thing it modifies** — and, being narrower, it can express distinctions the broader axis can't (specifically good at *climbing*, not at all agility).

The bound is the same one recorded in the Coordination note: don't collapse so far that one axis concentrates all the mechanical leverage, and don't backfill with a sprawl of faux-attributes (the GURPS failure). Collapse to the level where the *rule* lives, and let quirks, inclinations and familiarities carry the *exceptions*.

## Design note: power/finesse as a framework template (2026-08)

**The five-attribute shape is not only a mnemonic — it's a mould for new subsystems.** ST and CO are the *power* and *finesse* of the body; WP and IN the power and finesse of the mind. Any power framework can be built by naming **which attribute supplies the oomph and which supplies the control**, and it will feel consistent with everything else without further invention.

**Magic already has this shape**, which is worth noticing before building anything new: **Mana** gathers (how much you can raise and hold — the power side) and **Incantation** weaves (how precisely you shape it — the finesse side). The two-skill structure was arrived at for other reasons and turns out to be an instance of the template.

**Psionics — currently vestigial 1986 material — is the obvious next instance**: a *mental* power framework, **WP for oomph, IN for precision**. That's most of the design decided before a word is written, which is the point of having a template at all.

### The anti-pattern this is designed against

**A magic system whose only variable is intensity has no craft in it.** If the lever is amplitude — say the magic word *harder* — then there is nothing to be good at, no interesting choice at the table, and no way for a clever character to beat a stronger one. It is one of the more infuriating features of the Harry Potter books, and it is a trap any power system falls into by default, because amplitude is the easiest dial to write.

**The fix is to let precision substitute for power.** There should be room for a magical **fencer** or **knife-thrower** as well as for Tim the Enchanter: a caster who achieves by *placement* what another achieves by *volume*. Rather than throwing a fireball, ignite the powder in his pistol. The existing two-skill structure already permits this — a high-**Incantation**, low-**Mana** caster is exactly that character — so what's needed is mostly to **say so**, and to make sure the point economy doesn't quietly punish it.

**Precision magic is knowledge-gated where brute magic is power-gated**, and that is what keeps it honest. To ignite the powder you must know the powder is there and how it behaves — a **Field of Knowledge**, bought in years. So the fencer-mage pays too, in a different currency, and **IN** acquires a third job consistent with its other two: it drives **learning rate**, it accumulates **fields**, and it supplies **precision**. The IN build knows more and places better; the WP build simply has more to spend. Both are real characters.

> ⚠ **The balance risk, and it is the serious one.** Precision magic is potentially *far* more efficient — a trivial amount of energy producing a decisive outcome — and if it is priced by the energy involved it becomes strictly better than brute force, at which point the fencer isn't an alternative, it's the answer. The keystone applies exactly as written: **price the capability, not its costume.** Igniting a pistol's charge is priced by what it *achieves* — killing an armed man at range — not by the joules. Get this wrong and the anti-pattern simply inverts: instead of "say it harder", the game becomes "always find the clever tiny effect."

## Design note: Coordination — why DX + AG collapse, and where collapsing stops (2026-08)

*Written in response to community pushback on the merge. Notably there was little objection to EM → PC — which is itself diagnostic (see "leverage", below).*

**The standard this note is measured against.** ForeSight can never be an accurate simulation, and isn't trying to be. It can only **push probabilities in the right direction by plausible amounts** (see First principle). So the theory below — feedback loops, sensitivity vs criterion, the critique of forced-choice instruments — is doing exactly one job: deciding **which bucket** a phenomenon belongs in (Score, quirk, inclination, or Ease Factor) and roughly **how big** the nudge should be. It is justification, not machinery. Nothing here licenses a subsystem, a second roll, or a tracked variable; the deliverable from all of it is *one attribute fewer* and a table of three sentences a GM might say. If any of this argument ever starts generating mechanics, it has been misread.

**The premise: the deft-but-clumsy person is the exception, not the rule.** Coordination is strongly correlated with itself. People who are good with their hands are, overwhelmingly, also good with their feet. Attributes should model *the rule*; quirks model *the exception*. An attribute per exception is how you end up with a character sheet full of things almost nobody differs on.

**Both are the same faculty.** At a neurological level, agility and dexterity are both **sensorimotor feedback loops** — brain wiring plus practice. Whole-body balance and fine finger control differ in which muscles they recruit, not in what kind of capability they are. Splitting them models one faculty as two.

**An attribute measures that loop under good conditions.** Someone may have an excellent loop *and* an inner-ear problem: capable of being a superb dancer, but operating at a deficit whenever the vestibular trouble cuts in. They are not a low-Coordination character; they are a well-wired character with a **condition**. Nobody goes to dance practice while their inner ear is playing up, or practises lockpicking with the shakes from alcohol withdrawal — so what the attribute records is trained capability under the conditions in which it was trained.

That generalises into the governing rule:

> **Stable capability belongs in the Score. Situational variance belongs in the Ease Factor.**

An attribute that absorbs situational variance is a category error. Darkness, missing glasses, gloves, the shakes, an inner-ear flare — these are EF modifiers, not different Scores. This is also the answer to "why not split PC into individual senses?": being unable to see in the dark is a modifier, not an attribute. **1986 already made this call** — superb/inferior eyesight and hearing are entries on the Abilities & Limitations table, written as narrow BEF modifiers to named skills.

**The split let you buy characters who can't exist.** Under separate DX and AG you could build a great fencer with high AG and low DX — but fencing *is* footwork and point control together. At the resolution a character sheet works at, that distinction isn't real. That's a **falsehood implied by the game-system**, which is failure mode (a) in the 1986 ForeWord — the specific thing ForeSight was designed to avoid. Merging removes a way to buy an impossible character.

**Where the variation actually lives** — three homes, narrowing:

| Home | What it covers | Example |
|---|---|---|
| **Skill** | learned, specific competence — where "good at X" mostly belongs | Fencing, Lockpicking, Dance |
| **Quirk** | a small permanent fact about you; cheaper than an attribute point | nimble-fingered, graceful, superb eyesight |
| **Condition / situation** | an Ease Factor modifier, applied when it bites | inner ear playing up, the shakes, darkness |

Quirks run **both ways** — you can be notably worse as well as better — but a drawback yields at most a *minor* offset, never a point windfall: we reject the GURPS/HERO disadvantage economy outright (see "granularity goes down" above). The deft-hands/clumsy-body character is buildable and cheap; what they don't get is banked points, because farming points by being bad at things is exactly what the merge removed.

### Companion case: EM → PC, and why it's an *inclination*, not an ability

The usual framing — "they have trouble understanding emotion" — is a poor model to design to, and building an attribute on it bakes the poor model into the system. A better model, and the one this edition designs to: the difference is largely one of **confidence policy**, not perceptual capability. Someone accustomed to domains where evidence yields a definitive or near-definitive answer is correspondingly reluctant to *act* on a low-certainty read — especially where the stakes are high-value relationships and the inference can't be checked. The neurotypical default is closer to: live in the haze, take the likelier option, move on. That's a difference in **what you'll stake on a marginal read**, not in the quality of the read.

**Sherlock Holmes is the test case, and he breaks the EM attribute.** He reads people superbly *and* is socially disastrous. Under EM-as-an-attribute he is unbuildable — you'd need high EM and low EM at once. That's the same structural failure as the fencer above, from the other direction: the attribute **conflated two different things**, the perception of people and the willingness to act on uncertain perceptions of people.

**ForeSight already has both categories, and has since 1986:** *"while what a character can do is determined by his/her abilities, what he/she chooses to do is governed by his/her inclinations"* — inclinations recorded as Personality Traits. So the fix needs no new machinery, just the correct machinery:

- **Ability → PC.** How well you read people. Holmes: high. This is a roll.
- **Inclination → Personality Trait.** What you'll commit to on a marginal read. Holmes: won't stake a valuable relationship on a weak inference, but will cheerfully run it as a testable hypothesis.

This fits the resolution system unusually well, because **QR is already a confidence gradient**. The character gets the read their PC earns; the inclination governs what they *do* with a QR3 as against a QR1. No new subsystem, no attribute — and it models the actual phenomenon rather than a deficit that isn't there.

**Why we design to the model rather than to the literature's headline.** The finding that autistic people "read emotion worse" rests largely on **forced-choice instruments**: here is a photo or sketch, which emotion is it? Two problems compound.

First, the **key is the modal judgment, not ground truth** — the scorer has no independent access to what a posed subject felt. So the instrument measures *agreement with the consensus reading*, and reports it as accuracy.

Second, and more fatal for our purposes: **forced choice cannot separate sensitivity from criterion.** It collapses exactly the gradient that distinguishes them. A respondent with a high threshold is compelled to answer below it, and their answer then loses to a confident guesser — because a confident guesser is *optimised for precisely this task*, picking the likelier option and moving on. Under that instrument, "I saw something, possibly anger or disgust" scores zero, and "anger" scores one, whether or not the subject was angry.

The isomorph: a multiple-choice English Literature exam where the strongest students score *below* the middling ones. Deeper engagement with a text surfaces defensible alternative readings, and defensible alternatives are marked wrong. Performance on a keyed instrument can be **non-monotonic in actual ability** — which tells you about the instrument, not the students.

To be honest about the limit: none of this shows there is no difference. It shows the instrument **cannot license an *ability* penalty**, because it can't distinguish "perceived less" from "required more before committing" from "declined the forced binary." That is sufficient for a design decision.

Three rules follow, and they generalise past this case:

1. **Never derive a capability score from a forced-choice instrument.** If the measurement destroys the confidence gradient, it can't tell you where to put the number.
2. **Don't let the system assert a measurement artifact as a truth about people.** Handing autistic-coded characters an attribute penalty would do exactly that — the 1986 ForeWord's failure mode (a), pointed at people instead of physics.
3. **ForeSight's own resolution is the better instrument.** QR *is* a graded-confidence report: QR1 "you know", QR3 "you have a fair read", QR4 "you have an impression". Keep the read graded and let the inclination govern the report, and the system represents the phenomenon more faithfully than the questionnaire it would otherwise have copied.

**Refinement: it's two dials, not one.** The inclination decomposes into (1) an **evidence threshold** — how much certainty before something counts as actionable — and (2) a **tolerance for suspended judgment** — whether you can hold an unresolved "maybe" open. Their *interaction* produces the behaviour:

| Threshold | Suspension | The same marginal read is experienced as |
|---|---|---|
| Low (typical) | either | "I think they're angry." Resolve, act, move on. |
| High | tolerant | "Something around the eyes — anger or disgust; I can't tell which." Held open as a testable hypothesis. |
| High | intolerant | "That was noise, not data." Discarded — and *looks* from outside like not having noticed. |

That third row is the one the standard framing misreads. The micro-expression *was* seen. What differed was the disposal of a sub-threshold signal, and with no tolerance for holding it unresolved, discarding is the only move left.

This has a precise name outside gaming: **signal detection theory** distinguishes *sensitivity* (d′ — how well you can actually discriminate signal from noise) from *criterion* (β — where you set the bar for declaring "signal"). Sensitivity is the **ability**; criterion is the **inclination**. A high-criterion observer misses real signals but rarely false-alarms; a low-criterion observer catches more and false-alarms more — which is *adaptive* socially, where warmly misreading someone is usually cheap. The Big Five framing (preference for consistency / openness) and need-for-closure point at the same dials from the personality side. This is worth stating because it makes the split defensible on grounds the playtesting community will respect, rather than as taste.

**Mechanical consequence: nothing new is needed — the GM changes the *phrasing*, not the roll.** The character rolls PC and earns a QR as normal. The inclination determines how the result is *delivered* to the player, per the table above. Same score, same roll, same QR; three different sentences. That is a GM-facing guideline, not a subsystem — and it's the kind of thing the one-pagers should carry as an example rather than a rule.

Design consequence worth noting: this makes "empathy variation as a quirk" (item 6 above) more precise. Some of it is a **quirk** (genuinely sharper or duller perception of people — a PC modifier), but much of what people mean by low EM is an **inclination**, and putting it in the wrong bucket produces characters who can't read a room when the truth is they won't bet on the reading.

**Where collapsing stops.** Two failure modes bound it in opposite directions:

- **Too broad → GURPS.** Attributes so general they stop discriminating, then backfilled with a sprawl of special-case faux-attributes: the surgeon picks locks and does sleight of hand, the Nobel physicist is an expert scuba diver. The count of "attributes" becomes meaningless and the game gets *more* complex while looking simpler.
- **Too concentrated → leverage.** Merging two *mechanically leveraged* stats yields one double-leveraged stat that every character must max. This is the real reason not to keep collapsing: **CO already gates pre-emption plus everything DX and AG separately gated.** That's the ceiling — don't merge another leveraged axis into it. (Watch for CO becoming the must-max attribute during point-economy playtesting.)

*Diagnostic aside:* the muted reaction to EM → PC supports this reading. EM carried little mechanical leverage, so nobody optimised it and nobody mourns it. AG fed Speed, and Speed drove the 1986 combat action economy — so AG was **the** optimisation lever, and the attachment is to the lever, not to the description. That lever is already detached: modern Initiative is awareness- and position-driven rather than derived from a Speed stat.

**The test, stated fully.** Collapse two axes when *all three* hold: (1) they are the **same faculty**, not merely correlated; (2) their apparent differences are explained by **skill, quirk, or condition**; and (3) the merged axis doesn't **concentrate too much mechanical leverage**. Otherwise keep them apart — which is why **AP** *appeared* to stay (it correlates with nothing: you can be weak, stupid, clumsy and gorgeous) — **but see "Quirk families": independence is necessary and not sufficient, and AP fails the further test that an attribute be a scalar, observer-independent quantity** and why sub-capabilities like eyesight or left-hand coordination stay quirks.

## Direction — settings-as-configuration + the one-pager spine (2026-07-22)

Author brain-dump; **direction, not all finalized**. Numbers below marked *proposed* need a drafting/playtest pass and are grounded in **`legacy/foresight2004/ForeSight 2004 v48.pdf`** (with `Ch-i 2004 v2.pdf`, `Resolution_Table_v2.pdf`) — 2004 over 1986, per the source hierarchy.

### A. Settings as configuration

A **configuration page** lets the reader/GM pick a *setting* and have the rules, tables, and character sheet reshape to it. The setting is a level chosen on each of several **axes**:

- **Technology** — a tech level (finer-grained options later).
- **Magic** — none · rare-weak · rare · common-weak · common.
- **Ch'i / Mystic Disciplines** — none · rare · common · common + weaving.
- **Psionics** — none · rare · common-weak · common.
- **Divine Magic** — none · rare-weak · common-weak · common.

**Data-model implication (the load-bearing part):** this generalizes the flat genre `tags` we have now. Genre tags (`standard/ancient/modern/sf/fantasy`) answer *"does this fit the vibe?"*; the axes answer *"can this exist here?"* — a different question, so **keep them orthogonal**. Each entity gains a **capability requirement**: a threshold on the relevant axis (a fireball needs Magic ≥ some level; a laser needs Tech ≥ some level; a psi power needs Psionics ≥ rare). The rare/weak/common "strength" words are just ordinal levels on an axis, and a requirement is a threshold — which is what finally gives those strength words a principled home.

**The axis also sets the character-side baseline, and that is what decides the carrier.** An axis level says what an *ordinary person in this setting* has — and **access above or below that baseline is a perk, a quirk, or a flaw**, by exactly the rule that governs every other quirk: *a quirk is a deviation from the local default.* The setting supplies the default. The capability itself never changes carrier; its **distance from the baseline** does.

| Setting | Axis level | Baseline access | So having *more* is… | And having *less* is… |
|---|---|---|---|---|
| **Norstrilia** | Psionics: common | everyone is telepathic | ordinary skill, not a carrier | a **flaw** — you are the deaf one |
| **Earthsea** | Magic: rare | none | any access at all is a **quirk**; full access a **perk** | nothing — it's the default |
| **Modern realistic** | Magic: none | none | — | — |

This is the **same rule as the myopia case**: spectacles make short sight a quirk, their absence makes it a flaw, and the condition never changed. Here the setting dial does what the technology did. One rule, two applications — which is the test that it is a real rule.

**The expressive gain is partial access.** Today the entry point is a single Intrinsic factor — *Magical / Mystic / Psionic / Ch'i Talent* — and it is **binary**: you have the talent or you don't. A quirk family gives a ladder instead: **no access · a trickle · full**, with the baseline sitting wherever the axis puts it. A world where most people can light a candle and nobody can do more is now describable, and it wasn't.

> ⚠ **Don't let this become a tax.** In a high-magic setting, access is *free* — it's the baseline — and the interesting variation is **skill**, not access. Charging everyone a slot for the thing everyone has is the failure mode, and it's the same error as a flaw that doesn't bite.

**Rendering is context-dependent, not one switch:** in **rules prose**, an off subsystem shows a **placeholder** ("Magic is not available in this setting") — the reader should know the subsystem exists and is disabled, and can flip it on. In **tables and the character sheet**, unavailable content is **filtered out silently** — don't clutter with options you can't take.

**Book vs interactive** (the project's recurring tension): the config page is a *web* feature. The ePub/PDF is built for **one** setting (default: everything on). So the config page is the front-end of the **setting/campaign** model — a "setting" is a saved configuration; a GM's campaign book is generated for their setting. This is the concrete first step of the Firestore/campaign roadmap (base → GM/community → per-campaign), not a detour.

**Open:** exact level-sets per axis; whether a setting is a per-reader preference (localStorage, like today's tag toggles), a per-campaign fixed config, or both (likely: site default = all-on, reader may filter, campaign/book = fixed); how finely Tech subdivides.

### B. The one-pager spine (mechanical core)

Consolidate the mechanical core into five one-pagers, replacing today's sprawl (`the-one-rule` / `combat` / `damage` / `wounds-and-recovery` / `power-pools` / `quality-ratings` / `open-ended-resolution`). **Authoring rule for each: the core rule is ≤ 1 page; the examples and extra cases run longer but are there as *examples of applying the idea*, never ceremony or flowchart procedures.** (This is the thesis, made into a house style.)

1. **One Rule** — resolution: SC × EF, how EFs work, competence-at-a-glance, challenge-at-a-glance, QRs & yield, speed, opposed resolution. Examples: lockpicking, repair, hot-rodding, persuasion, pickpocketing, sneaking. Plus **random QR** (poison, environmental damage, or any time you just need a QR with no opposed roll).
2. **Initiative** — who goes first, who knows what when, pre-emption. Examples: combat, business machinations, legal battle, car chase.
3. **Damage** — **Drafted 2026-07-27** (`damage.md`; consolidated the old `damage.md` + `wounds-and-recovery.md`). **6 wound levels; 6 = dead**, level = −(level) to all activity, **4 = incapacitated, 5 = dying without intervention**. **Damage (wound levels) = Yield × DC × ½, rounded down; raw damage ≥ ¼ forces a stun check** (EN/WP → shrug / Shaken / Stunned). Armor Protection (subtract from DC; DC<0 harmless) with P-pierce / A-absorb; hit location (D10 or called-shot penalty); damage types M/I/B; Damage Scale; recovery + relapse (convalescence rolls, worst-level penalty, medical care); poison, disease/infection, environmental. CLAUDE.md's old "0→8" line corrected.
4. **Exhaustion** — **Drafted 2026-07-27** (`exhaustion.md`; consolidated `power-pools.md`). One framework for **fatigue / magic / divine favour**, parallel to wounds but shorter (0–5) and cleared by rest not rolls. Level = modifier to all *related* activity, **domain-weighted** (full to own domain, half to others, tracks stack) — **fatigue is the exception and hits everything**; **4 = incapacitated, 5 = collapsed and may die**. Caused by taxing effort — an EN/WP check: success is fine, marginal/failure costs a level, some efforts cost one automatically. Recovery: one level at a time, deepest first — **L1 breather; L2 real rest → L1; L3 a good night's sleep → L2**; past 3, checks or it converts to wounds. **Magic by default is just fatigue** (mana-poor/rich = a cost modifier), or its own Mana track if a setting wants it separate; gather-then-weave, gather QR meters the level, volunteer a level for +4. **Divine favour** is spent in the moment but gated by **Piety** — a *skill* driven by **deeds, not experience**, earned back by devotion, not sleep. (Extends decided-simplification #4 and #8.)
5. **Intense Action** — *§7a's "Simultaneous Action," refined and renamed.* **Drafted 2026-07-24** (`intense-action.md`); `combat.md` split into `initiative.md` + `intense-action.md`. Trying to do everything at once across three tiers — **primary / secondary / automatic-reflex** — and the modifier is how you spread attention: the ladder still reads **one thing 0, two −1/−2, three −2/−3/−4**. Added: **concentrate** (go all-in on one thing → a positive modifier, at a **penalty to your automatic/reflex** actions — the sniper's tunnel vision); a secondary can take **⅓–½ effectiveness** instead of −2 (movement); **promote** a reflex → secondary **+1**, primary **+2** (the sniper who makes *noticing* his primary is +2 to spot); and **a secondary cannot pre-empt** (ties to Initiative). **§7a reconciled:** the one-thing baseline stays **0** — concentrate is an *over-commit option* that trades reflex-attention for a bonus, so it *extends* the ladder rather than shifting its baseline.

## Open questions

- Exact overlap rule for duplicated skills from background factors.
- Exhaustion trigger list and death-spiral calibration (ForePlay's calibration: tired after sustained activity, short rest + EN check to recover, –2 per missed break, 4+ levels can kill; full rest clears three levels, short rest one; multiple exhaustion types share the rest budget).
- Fate of Ch'i: it is now the chosen basis for **Mystic Disciplines** (the HindSight mystic version is dumped).

## Structural principle: one-pager per concept

Every major rules concept gets **one page** (a "one-pager"). This is the forcing function for the whole edition. It's achievable precisely because EF/QR does the heavy lifting: each one-pager is essentially "the ease-factor modifiers that matter for X" + "what the QR yields for X" + a worked example. None of it needs memorization — it's common sense plus modifiers. If a concept can't fit on a page, it's either two concepts or it's over-designed.

Planned one-pagers (each its own concept):

- **Equipment** — root object + modifiers, with specialized variants: vehicles, weapons, armor, tools, and the minimal "other stuff." **Spacecraft are just vehicles** — the brilliant-but-useless 1e space-combat system is dumped entirely. Vehicle base types + modifiers should stay simple; **add an electrification tech stratum** (≈TL6) for vehicles (EVs, hybrids, electric propulsion).
  - **Equipment design method:** object = **basic object (noun) + modifications (adjectives)** — no "headword/lemma" jargon; modifiers front-load as spoken ("cut-down pistol," not "pistol + cut-down"). Divide into categories; find and eliminate duplicate basic objects; where a "second" object is really a variant, express it as adjective-on-noun (carbine = compact rifle; **cut-down** = the one adjective covering both sawn-off shotgun and snub-nose revolver). Then **alphabetize** within each category and give **absolutely minimal descriptions** — but descriptions that actually say what the thing *is* and *why you'd want one* (anti-pattern: D&D never told us what a 10′ pole was for). Tie "can this culture make it?" back to its Social/Legal TL (possess vs. originate).
- **The SVU** (sub-one-pager, drafted) — Standard Value Unit, from Jack Vance; = fair pay for an hour of unskilled labor ≈ price of a Big Mac meal (Big Mac Index), ≈ US$10 now; 100 cents to the svu. A value yardstick, not a currency, so one price list serves every setting.
- **Tech Levels** — single TL number is shorthand for several **threads of technology** (materials, power, information, transport, medicine, weapons, manufacturing) that, *for us*, advanced in rough lockstep — but needn't for alien or fantasy civilizations (e.g. magic substituting for one thread, or a culture that never invented firearms). 1986 anchors: TL5 ≈ 1980, TL4 ≈ 1900, TL3 ≈ 1500. Now finer-grained: **we are at TL6** (information/digital/electrification); fusion looks like ~TL6.5, modular nuclear / thorium ~TL6.25 (quarter-level grain available as a tool). Key corrections from 1985: **information tech progressed far faster than originally assumed** (itself a real-world example of threads decoupling), and **no FTL is presupposed** by the default scale.
- **NPCs** — nouns + modifiers (archetype + modifications; "instant NPC" in one move).
- **Combat** — situational awareness; acting vs. waiting; reaction & pre-emption; primary vs. secondary action when you act. *(Needs a design conversation before drafting — see below.)*
- **Damage** (the proven 2004 damage-class model).
- **Wounds & recovery; power-pool exhaustion & recovery** (one-pager — both are the same wound-level mechanism).
- **Pursuit** — just combat with extra vehicle-control actions (quick turn, sudden reverse, flat out, raise the stakes, force maneuver). The GM provides the opportunity and the range (no turn available where there's nowhere to turn). Typical goals: lose the pursuer, gain on the pursued, wrong-foot, or incapacitate the vehicle. Vehicle modifiers (accelerate/turn/redline) feed the maneuver EFs. Spacecraft included — they're just vehicles.
- **QR yield factors** — stealth, lockpicking, and the like: what a given QR buys you.
- **Opposed resolution** — tennis, gambling, chess, stock-market manipulation.
- **Travel & wilderness encounters.**
- **Interpersonal interaction** — persuasion, seduction, negotiation, interrogation.
- **Magic** (HindSight, simplified presentation: spells become nouns + modifiers). **Balance caution:** magic is *not* to be folded into one cheap skill. **RESOLVED — magic is two skills: `Mana` (the power pool / gather) + `Incantation` (the casting/weave).** The old four-skill set (Mana, Incantation, Ritual, Casting) collapses: **Ritual** (slow, prepared casting) and ultra-fast snap-casting become **time/EF trade-offs on Incantation**, not separate skills — slow & prepared buys a bonus, haste pays a penalty. This costs no realized balance: in actual play Casting was too expensive for anyone to buy and most Incantation users never bothered with Ritual, so the balance always lived in Mana + Incantation. Keep those two **expensive and Talent-gated**.

  **Fundamentals — Basic vs. Advanced (provisional, will do for now).** Magical knowledge is organised into *fundamentals*, each a field of knowledge split into two tiers that slot into the fields hierarchy: a **Basic** fundamental covers all effects up to **intensity (complexity) 1**; the **Advanced** fundamental covers everything beyond. Basic = shallow/cheap, Advanced = deep/expensive — the same broad-to-specific gating as ordinary fields, and the primary lever pacing magical power.

  **The 23 fundamentals (final set).** Abeyance, Air, Apportation, Cancellation, Communication, Compulsion, **Metamagic** *(was Expansion + Extension, briefly merged as "Dimension" — **its Basic tier is free to any magician**; see below)*, Divination, Earth, Emotion *(was Emotions)*, Essence *(was Instil + Tap — taking effects are one complexity level harder than the matching giving effect; giving is easier than taking)*, Fire, Form *(was Shaping)*, Image *(was Images)*, Sandestin, Scent *(was Odours & Tastes)*, Sense *(was Perception)*, Sound *(was Sounds)*, Summon, Time, Touch *(was Tactile Sensations)*, Water, Wood. Each has a **Basic** tier (effects to complexity 1) and an **Advanced** tier. Data: `docs/data/magic-fundamentals.json`.

  **Effect control modes (a property of each application).** How an effect behaves once cast:
  - **Controlled** — the *caster* owns the spell. A target or object receives the effect, but the caster sustains it, can switch it off, and it lapses if the subject leaves range. (Cast Fly on an object and you steer it by remote control.)
  - **Bestowed** — the *recipient* owns and controls the effect themselves; it persists independent of the caster and range, freeing the caster.
  - **Fixed** — set running to follow its course without steering; **Immediate** — resolves once, instantly.

  **Bestowal is gated, not a universal modifier.** A bestowed form is offered only per-application, at a designer-set intensity cost (sometimes +1 — e.g. Sense's heightened/replacement senses — often more, often not at all). It is emphatically NOT a blanket "+1 to bestow anything," because for many effects bestowal is badly unbalancing. The cautionary example is **fly-and-die**: if flight can be forced on or granted to someone cheaply, you send a victim straight up until the duration lapses and they fall to their death — so flight and its kin must carry a real game-balance cost. The lesson isn't "bestowal is bad," it's "**forcing/granting potent effects must be priced deliberately, per effect**."

  **Sandestins** are where bestowal earns its keep: you can **bestow effects onto a sandestin** and have *it* control them, freeing the caster to act or maintain other magic. A sandestin is a summoned, bound extra-planar entity; intelligent ones are effectively enslaved and typically malicious, so they exploit **bad or ambiguous commands** (the literal-genie hazard). Commanding them well is its own art.

  **Coercion must never be cheaper than consent (balance rule).** Any effect that moves or controls an *unwilling* subject must be either **resistable at touch range** or implemented as **a grant the recipient controls** — so abusing it can never be easier than its legitimate use. Worked case: the Apportation **Fly** effect (§3A5) can't be a cheap ranged "force-fly," or you get *fly-and-die* for less than the cost of bestowing flight. Weaponizing such effects should demand the elaborate, avoidable route — insert a sandestin into the target, bestow the effect on the sandestin, and command it — which is costly and counterable. This is the general expression of the bestowal-is-gated principle.

  **Conscious targets intrinsically resist direct magical effects (the keystone).** This is the single rule that keeps a generative magic system from collapsing into chaos. Any magical effect that *directly* impacts an **unwilling or unaware conscious** target meets that target's **intrinsic resistance** — an innate defense opposed to the effect (a Willpower-flavored opposed roll against the effect's intensity/QR). So a spell that removes all moisture, or all air, from a region will desiccate or suffocate the environment and objects, but living, conscious beings in it resist the direct lethal impact: you cannot trivially instakill a crowd with a general environmental effect. Notes:
  - It is **intrinsic and passive** — the target needn't be aware or able to act; even an unaware or sleeping victim resists. **Willing** recipients simply don't resist, so beneficial/bestowed effects land freely.
  - It governs **direct** magical impact on the target. *Indirect* consequences (use Earth to drop a real boulder; turn a roof invisible so sunlight falls) are mundane physics resolved by damage/combat, not by this resistance — those are reined in instead by the spell's own complexity gating and GM adjudication.
  - This is the magical face of opposed resolution, and the engine behind "coercion is never cheaper than consent": forcing an effect on the unwilling means beating their resistance, which raises its real cost.

  **Why magic is "grammatical" — and the care that demands.** ForeSight's magic is *generative*: general primitives (the fundamentals' applications) compose into effects, so players invent things no designer enumerated. That creativity is the point — a virtue, not a bug. But composability cuts both ways, and two influences mark the failure modes to design against:
  - *Rolemaster (careless).* Low-level **general** spells — e.g. "remove any or all rock and soil from such-and-such a volume" — let you drop enemies into spiked pits or carve a lethal block out of a ceiling for an instant kill, while the *explicit* combat spells (drop boulders for X damage) were gated to high level. The generality leaked straight past the gating: the cheap general primitive did the expensive combat spell's job, better.
  - *DragonQuest (better, still imperfect).* "Turn an object up to size X invisible" worked on characters with the expected combat handling (you lose invisibility when you attack, à la D&D), but applying it to **inanimate objects and NPCs** opened wonderful and dangerous uses — turn the roof above a vampire invisible and kill it with a shaft of sunlight. Clever, maybe; game-breaking, maybe.

  The lesson: a grammatical spell system must be built *with care*. Keep the generality — reward the clever — but **price and gate each primitive by intensity/complexity** (plus the Basic/Advanced split, coercion-pricing, and bestowal-gating) so that composing cheap primitives can never trivially beat the cost of the "proper" high-complexity effect. Where a clever composition still slips through, **transparency makes it the GM's call**, not a hidden landmine. This is the standing design test for every fundamental and metaspell.

  **Benchmark against the mundane (combat *and* social).** To judge whether a magical effect is balanced, compare it to what an equivalently-invested **mundane specialist** achieves — for combat, a really good **archer**; for social play, a master manipulator, spy, or orator. A competent magician costs **vastly more** than a good archer (the Talent gate, the steep Incantation/Mana costs, expensive fundamentals-as-fields), and magic **always carries risk** (gather failure, exhaustion, backfire, treacherous sandestins). So an effect that lets a magician kill one or two people in a combat turn is **not a problem** — a good archer does as much, and the magician paid far more and ran real risks for it. Two opposite errors to avoid: letting **cheap** magic outclass the mundane specialist (chaos), and **over-nerfing** magic out of fear until the hugely-expensive magician is worse than an archer (pointless). The target: *roughly competitive with — and allowed to modestly exceed —* the mundane benchmark, justified by cost and risk. Socially the same: a Compulsion or Divination effect is fine if it's in line with what a brilliant con artist or spymaster could manage for comparable investment.

  **But social effects need a bigger lens than combat ones — setting-level and economic impact.** Combat lethality is *locally bounded*: a dead foe is one dead foe, and the archer benchmark captures it. A **reliable** social or informational effect, by contrast, **compounds across the entire world**. A dependable **truth detector** (reliable lie-detection via Divination/Emotion) is not merely "as good as a brilliant interrogator" — it is **socially transformative**: it rewrites justice, contracts, diplomacy, espionage, and markets. The same is true of reliable healing, scrying, teleportation, or raising the dead. So judge a social/economic effect by **what the world becomes if it is reliably available**, not by its use in a single scene. This is exactly the transparency principle and the two questions ("why doesn't every court and bank simply employ one?") applied to magic: either the setting genuinely *is* transformed — and the rules and GM own that openly — or the effect must be **unreliable, rare, costly, or resistable** enough that it cannot quietly rewrite society. For world-shaping effects, **reliability and availability are the key dials**, far more than raw power.

  **Price the capability, not its costume.** The subtle trap: a *cheap manifestation* can smuggle in an *expensive capability*. "Make someone glow red when they tell a lie" sounds trivial — and making someone glow red **is** trivial (a low-complexity Light/Image effect). But its real content is **reliable lie detection**, the world-shaping capability above; the glow is just the costume. So always find the capability a composition actually delivers and price and gate **that** (here, a Divination-class effect), never the surface effect. And note the keystone already catches this: detecting an **unwilling** liar's lie is a *direct magical impact on a conscious mind*, so the liar **resists** — which is exactly why "glow when lying" can't quietly become a society-rewriting truth detector. When the visible part of a spell is cheap, that's a flag to look harder at what it really does.

  **The two questions any magic system must answer** (transparently — the answers *are* the setting's texture):
  1. **Why isn't everyone a magician?** → a real *barrier to entry*: rare innate Talent (gated background factor), punishing skill cost, danger, years of study.
  2. **If not everyone is, why don't the magicians run the world?** → a real *ceiling on payoff*: exhaustion that bites, effects powerful but slow / unreliable / costly next to a rifle, plus social, divine, or rival-mage checks on overreach.
  These are the two ends of one lever (barrier to entry + ceiling on payoff). The Mana + Incantation expense and the Mana exhaustion track are how the game answers them; the new chapter must keep answering both — and say plainly what world its answers imply.

  **Magic's costs are playtested, not arbitrary — that's *why* HindSight is the way it is.** The steep prices are empirical balance residue, not first-principles guesses (Incantation ~6–8 per level; the old Ritual was ~cost 20 but is now folded into Incantation as a time/EF trade-off). The new edition should **preserve these hard-won balance points** and modernize only the *presentation* — re-deriving magic costs from scratch would discard decades of table data.
- **Religion** (HindSight) — reframe **Piety as a power pool**: no collecting and spending "intervention points." Instead, asking for divine intervention **exhausts your favor** with the deity (a Piety exhaustion track), and you rebuild it not by resting but through **acts of piety and sacrifice**. Same exhaustion-track machinery as mana/fatigue (full to divine acts, half to other, stacks), but with a themed recovery method — devotion, not sleep. Big interventions may cost favor automatically; "push it" (volunteer exhaustion for a bonus) reads as desperate, demanding prayer.
- **Mystic Disciplines** (Ch'i basis). **Key balance constraint:** the Chi power-pool skill is a **force multiplier on the character's entire skill list**, not a self-contained toolbox like magic. That means it is only balanced if **everyone has it or no one does** — a character with Chi in a party without it is simply better at everything. So Chi is either a **universal layer** of a Chi-flavored setting (all characters have the pool skill) or it's absent; it must never be one player's optional purchase. (Contrast magic, which only benefits the caster and so can safely be limited to some characters.)

  Why the HindSight mystic version is the one being dumped: several of its disciplines were so good as to be **almost mandatory** (one let you recover a wound level just by concentrating). An always-taken ability isn't *automatically* broken — but it quietly **shapes the setting** (now everyone heals by thinking; that's a particular kind of world). The real failure is when a rule does that **invisibly**, handing the GM a world they didn't choose.

  This ties to a core design goal: **transparency.** ForeSight should not color the setting — *the setting viewed through ForeSight is just the setting.* So the heuristic isn't "nerf every must-have." It's: **if a rule has a setting-level effect, that effect must be explicit**, so the GM can decide whether they want that world. If they do, great — leave it in. If not, re-cost it, weaken it, or fold it into the universal baseline. The sin is the hidden consequence, not the strong ability.

## Background Factor model (elaborated)

Background factors work **like skills**: you add them **sequentially as an ordered list, and order matters** — they're a chronological life story, and later factors build on earlier ones.

**Categories & exclusivity.** Each factor has a category: **Species**, **Origin** (childhood/upbringing), **General** (adult life), **Unusual**, **Intrinsic**. Some categories are **mutually exclusive**: one Species (Elf *excludes* Dwarf), one Origin (Abandoned & Self-Sufficient *excludes* Trained from Childhood — you only had one childhood). The tool/rules enforce the exclusions.

**Cost.** Factors carry a point cost:
- **Free** — net-neutral, the pluses and minuses cancel (e.g. **Dwarf**, **Halfling**: racial trade-offs balance out).
- **Costed** — a strict advantage you pay for (e.g. **High Elf**).
- **Granting** — a real disadvantage that *gives* you points (hard origins).

**What a factor confers** — a mix of three things:
1. **Unrestricted points** — spend on anything (the old "General" CPs).
2. **Restricted points** — spendable only within a domain (the old "Education" CPs → fields & academic skills only). *College's points are restricted to skills + fields.*
3. **Specific skills/fields, directly conferred and swappable** — the factor hands you a themed starter set the player may reassign to thematically-appropriate alternatives. *College → Theory, Psychology, Accounting, Business. Apprentice → Repair, Electrical, Plumbing, Carpentry.* Take them as given or swap within the spirit of the factor.

So a factor = (category, exclusivity) + (cost) + (unrestricted pts) + (restricted pts, with domain) + (default specific skills/fields, swappable). This subsumes the playtest pack's flat "skill +N" grants as the special case where everything is pre-spent into specific skills.

## The 1995 edition, and what a found source is worth (2026-11-28)

A complete 77-page edition turned up during an archive search: **ForeSight Enhanced**, © 1986–95, FrameMaker on a Macintosh 840av, *"created especially for the internet"* — sitting between 1986 and 2004, and absent from the source hierarchy until now. It states its own editorial rule in §1.1, and it is the rule this project has been using: *"rules which were seldom used have been eliminated or replaced, while rules which found more-or-less frequent, problem-free use have been left as they were."*

**So it is the only source with both editing and play behind it** — exactly the combination the evidence standard below says 2004 lacks. The temptation is to promote it. That would be a mistake, and the reason is worth keeping:

**A found source is not a verdict, it is a vote.** 2004 *reverted* several of 1995's ideas — a separate QR die (D10 + SC/20), extra QR5/QR6 rungs, a UCDC table running to ST 15 → 8. Those are not lost wisdom; they are a designer trying something and a later designer, the same one, deciding against it. So what the find actually buys is **an agreement pattern**, which is more useful than another authority:

- **1995 with 1986 against 2004** — strong. The clearest case is the QR2 threshold at **SC/5**, which both shipped editions use and which 2026 has at SC/4. Two editions against one on a live calibration item. (Note the coupling: 1986's yields were 100/90/75/50 against 2026's 100/80/50/25, so the threshold and the yield cannot be adopted separately.)
- **1995 alone** — a tried-and-dropped idea. Informative about what was *attempted*, not about what works.
- **1995 agreeing with 2004** — settles an argument 1986 was losing anyway.

**And one thing it straightforwardly vindicates.** §9.6.1 already states *read one column, not four*, in 1995's own words: *"A QR1 is not necessarily both very fast and much more successful than expected… If time-taken is irrelevant then a good QR should give a good result."* That rule has table history, not just 2026 reasoning — which is the best possible provenance for a rule this edition leans on as hard as it does.

**Also worth mining:** 1995's **Damage Factor** — an additive ±n for things of human-ish robustness, a multiplier for things much larger or smaller (a horse is 0.5). That is a richer ancestor of 2026's Damage Scale, and the additive half is a ready-made model for what an **Endurance quirk** could confer, now that EN is a quirk family rather than an attribute. Full diff on board **#4409**.

## Worked case: a villain that fell out of the magic rules (2026-11-28)

The magic chapter's balance lenses say magic must be **generative** and designed
with care, and the house principles say **transparency — the setting seen through
the rules is just the setting**. Both have been stated as intentions. The archive
has now produced a case where they were *tested*, in 1982–83, and held.

**Ardasodom**, the Big Bad of the Fvaldamor campaign, was not written and then
given stats. Tonio: *"unlike traditional big bads they fell out of the DragonQuest
rules, and the ForeSight Magic system took those rules and adapted them."* Both
systems let a magician drain life force, and both impose **diminishing returns**.
That one property, followed honestly, produces the whole antagonist:

- Staying young costs **more victims every year**, without limit.
- So the only survivable arrangement is a **farm** that keeps growing.
- So the thing at the centre is not a dark lord in a tower but an **institution**
  — and its victims are a managed population, not a body count.

**The mechanic is still in the catalogue**, and still does it. Essence
**§22A12 Steal Years**: the invoker's physical age drops 2%, while targets age by
**(n+2)%** of the invoker's *true* age, where `n` is the percentage of their age
already removed. Holding a physical age of 40, and assuming a victim absorbs
about 50 years before reaching their maximum lifespan:

| invoker's true age | victim-years / yr | bodies / yr |
|--:|--:|--:|
| 50 | 14 | 0.3 |
| 100 | 78 | 1.6 |
| 200 | 205 | 4.1 |
| 400 | 460 | 9.2 |
| 800 | 970 | **19.4** |

**Demand never plateaus**, so there is no steady state to settle into. And the
sharpest part is at the *bottom* of the curve: at true age 50 the scheme costs
about one body every three years — cheap, and it genuinely works. **So the
recruitment pitch is not a lie.** A junior necromancer told he will rise has
decades of first-hand evidence that the magic delivers, and only meets the curve
once he is far enough up it to be complicit. The rule generates the villain *and*
the lie the villain needs to staff itself.

### The sharper version: the *moral trajectory* fell out of the rules too

The school began as **healers**. Tonio: *"at first they seemed like healers, but
eventually the temptation got too much — and that's why that school of magic was
exterminated in the end, and why the Domain left the Empire, and ultimately the
Empire fell (mostly a Good Thing)."*

**This part is ours, not history's — and that is the interesting bit.** In the
**original ForeSight magic rules, Tap and Instil were separate fundamentals**;
merging them into Essence is a 2026 change (Tonio: *"I think this is better"*).
So the 1982–83 setting was generated by the **diminishing-returns drain alone**,
and the merge has retrofitted a mechanical cause for the school's *moral* arc
that the rules did not previously supply. The pyramid is a rediscovery; the
tragedy is an improvement.

With the merge, Essence holds **Instil (giving)** and **Tap (taking)** in one
fundamental, and the two sides are the *same effects mirrored at the same
intensity* — §14B1 Lend Vigor ↔ §22B1 Drain Vigor (0 → 0); §14B5 Take Wound ↔
§22B2 Inflict Wound (1 → 1); §14B6 Take Disease ↔ §22B3 Inflict Disease (1 → 1)
— with §22A12 Steal Years further up the same tree. The only separation is the
fundamental's own rule that taking is one complexity level harder than giving: a
speed bump, not a wall.

**So you cannot train a healer in Essence without training someone one step from
a predator**, and the step gets easier the better they get. The arc is not a
story bolted onto a spell list; it is what that spell list does to the people who
learn it, given time and mortality.

It also makes the Dominion of the Hand's **total** ban on magic rational rather
than hysterical. They did not outlaw magic after being hurt by war-magic. They
outlawed it after watching **the healers** become the thing that farmed them — an
inductive argument from the worst available evidence, and the reason the
setting's most technologically advanced state is the one with no magic at all.

### And the decisive balance point: Essence is a poor weapon

Tonio: *"as a form of combat magic, Essence is almost useless. There are much
easier ways to hurt people."* Which is true on the numbers — Drain Vigor spends a
casting to impose a level of exhaustion, where a crossbow is `7 M 3P` and needs no
fundamental at all. Against the house benchmark of *a good archer*, Essence loses
badly.

**That is what makes the school safe to keep, and it is also why Ardasodom is
shaped the way it is.** A magic that were good at violence would have produced a
battlefield; a magic that is bad at violence but excellent at *slow extraction*
produces a **farm**. The danger is institutional rather than tactical — it needs
time, custody of bodies, and an organisation to manage them, which is precisely
the antagonist the setting got.

It is also a clean worked example of the balance lens *benchmark vs the mundane*:
an effect can be perfectly safe in a fight and still be the most dangerous thing
in the setting, because what matters is what becomes true if it is **reliable and
repeatable**, not what it does in a round of combat.

### The system reproduces a whole genre college by composition

Ardasodom's repertoire is *"roughly the **Entities** colleges in DragonQuest"* —
undead, demons, magicians who shed their bodies and become spectres. **ForeSight
has no necromancy fundamental**, and does not need one: the whole college falls
out of composition, with **Summon** and **Compulsion** doing the heavy lifting
and Essence supplying only the motive.

| | Capability | Built from |
|---|---|---|
| 1 | raise the dead | **Summon §20A4 Animate Dead** — a corpse animated *by summoning a trivial demon into it* |
| 2 | hold a captive population | **Compulsion** |
| 3 | demons and servitors | **Summon** + **Sandestin** |
| 4 | shed the body | **Sandestin §17A6 Mind Transfer** |
| 5 | stay alive | **Essence §22A12** |

Two things worth keeping from that. **§20A4 makes undead and demons one supply
chain** — the undead are possessed meat, not raised souls — which is a tidier
cosmology than most games manage and came free from composing two primitives.
And it is a direct test of the generative claim: *a named genre college from
another game was reconstructed out of our physics-like fundamentals without a
bespoke rule.* That is what "generative" is supposed to buy, demonstrated rather
than asserted.

*(Housekeeping: `§20A4` is one of the duplicate magic codes already flagged for
repair in CLAUDE.md.)*

### A self-limiting antagonist

*"They're not stupid enough to try and conquer the world, because they know that
if they suddenly loomed large as a threat they'd be annihilated."*

The economics enforce the strategy: their resource is a **managed human
population**, so a war would destroy the thing they live on. Conquest is not
merely risky for them, it is self-defeating — and that is why the world has not
dealt with them, since they never present a casus belli worth a coalition.

Worth noting as a design pattern in its own right, for the NPCs chapter: **a
villain limited by rational self-interest beats a villain on a countdown clock.**
The threat is permanent, it never resolves itself, and a campaign against it has
to start with the players deciding it matters before anybody else does — which is
a far better hook than a timer.

**Three things this is evidence for, beyond the anecdote:**

1. **Generative magic earns its keep.** A composable, honestly-costed effect
   produced a setting's antagonist, its economy, its social structure and its
   recruitment problem — none of which anyone had to invent. That is the strongest
   possible argument for pricing effects carefully rather than flavouring them.
2. **Diminishing returns are a worldbuilding instrument, not just a balance
   patch.** A linear drain gives you a vampire; a *diminishing* drain gives you a
   pyramid scheme, which is a far more interesting thing to put on a map.
   Likewise **pairing giving and taking inside one fundamental** is not just tidy
   taxonomy — it is what makes a school of healers a tragedy waiting to happen,
   and it cost nothing to arrange. **Keep Essence merged.** Splitting Tap and
   Instil back apart, as the original rules had them, would be cleaner on paper
   and would delete the only mechanism that explains the setting's central
   catastrophe.
3. **It is 40-year-old table evidence** for a principle this edition currently
   asserts on reasoning alone — and it came from a campaign run on someone else's
   rules, which makes it independent of ForeSight's own intentions.

*Source: `legacy/fvaldanon/setting-notes.md`, from the 1982–83 Fvaldamor maps.
The published §22A12 text already contains a 26:1 worked example; nobody had
connected it to a setting.*

## Decided: the inherent / trained dichotomy is not a distinction worth making (2026-11-28, Tonio)

*"A lot of the old rules were about the inherent / trained dichotomy, which just
made character creation more painful. It was a non-solution to a non-problem."*

Older ForeSight spent real machinery on separating what you were **born with**
from what you were **taught** — and the 2026 data still carried a trace of it in
the background-factor categories, where *Intrinsic* sat beside *General* as
though the difference changed anything downstream. It doesn't: **both produce a
number, and the number behaves identically at the table.** Nothing in the One
Rule asks where a Score came from.

**So it is not a rule, and it is not a step.** The categories survive only as
**grouping** — `<optgroup>` labels in a single hierarchical picker — rather than
as a choice the player has to make before they can see what is on offer. Having
to pick *Intrinsic* before Gifted becomes visible was a decision that cost time
and bought nothing.

**The general form, which is the part worth keeping.** A distinction earns its
place in chargen only if something *later* reads it. A taxonomy that the
resolution rules never consult is a filing system imposed on the player, and
"formula + level" already does the real work the dichotomy was reaching for: the
attributes are the talent, the level is the training, and the same number
captures both (see Scores). This is *friction must cost decisions, not
bookkeeping* applied to character creation rather than to play.

*(Related, same pass: a boring childhood stopped being a background factor, and
the free-versus-expensive upbringing split went with it. Both were bookkeeping
around a non-choice.)*

## The coverage claim, and where the ceiling is (2026-11-28, Tonio)

*"This magic system can do anything D&D can do including all the magic items and artifacts until you get to godlike stuff like wishes."*

**That is a falsifiable claim about the catalogue, and it should be tested rather than asserted** — see the validation note below. But the *shape* of it is the important part, because the ceiling is not where you would expect.

**The boundary is expressibility, not power.** The system is **generative**: effects compose from the 23 fundamentals, graded by intensity, scaled by Metamagic, held by Abeyance, bound into objects by Matrix Creation and made true by Permanence. Anything you can *write as a composition* is reachable, and — crucially — **priceable**, because the price falls out of the composition. That is the single property that makes the catalogue trustworthy.

So the big effects are in, and not grudgingly:

- **Raising the dead** — Essence. **Stasis** — Time with Abeyance. **Flight** — Form and Apportation, scaled. **Scrying, charm, invisibility, teleport, polymorph** — each a composition of fundamentals with a stated intensity.
- **Every item tier**, by control mode rather than by an item chapter: **bestowed abeyance** is a one-use wand, **Matrix Creation** a reusable staff, **Permanence** an artifact.

**A wish is not a stronger spell. It is not a spell.** *"Describe an outcome and have it happen"* has no composition, so it has no price, and admitting one effect whose cost cannot be derived would undo the property that makes every other cost mean something. D&D's own wish is the spell every edition spends a sidebar fencing in — its unboundedness is a known defect, not a feature to match. **(And the deeper reason is the world one, not this one — see *What "balance" means here*: a wish is incommensurable with every mundane force, so no world containing it can be written down.)**

> **The rule this gives a GM, and it is worth more than the claim:** when a player asks for a godlike effect, **name the composition or refuse.** If it can be written as fundamentals and intensities, price it and let them have it, however large. If it cannot, it is not magic — **it is a plot**, and plots are granted by the story, not bought with points. That is a clean, non-arbitrary place to draw the line, and it never requires the GM to argue about how powerful is too powerful.

### Decided: the casting-time ladder, and three casting skills become one (2026-11-29, Tonio)

**It was not documented.** `src/docs/magic.md` discussed rituals and snap-casting qualitatively and gave no numbers; worse, it still said *"magic runs on two skills"* with **Mana as one of them**, and `playtest-pack.md` still described a four-part subsystem of Mana, Incantation, Ritual and Casting. Both are now corrected. **Tonio's ladder:**

| Tempo | | EF |
|---|---|---|
| **Snap-cast** | a secondary action | **−2** |
| **Normal** | your primary action | **+0** |
| **Careful** | *(highest intensity constituent + number of other applications)* primary actions | **+2** |
| **Deliberate** | outside combat, unhurried | **+4** |
| **Ritual** | hours | **+6** |

**Off Incantation's BEF of 5, that is EF 3 to EF 11 — a quarter chance to a near certainty, on the same effect, at the same score.** Everything this document has claimed about the wizard (*preparation is his real stat*; *not Tim the Enchanter*; *the prepared haymaker*) is this table. It was the load-bearing mechanic and it existed only as prose.

**And it collapses three skills into one.** The old editions bought **Casting** for speed, **Incantation** for the standard act and **Ritual** for the long work: *"the original rules had three skills for casting, incantation, and ritual and we've collapsed that to one skill used different ways."* Three scores to track for one competence at three tempos — and the ladder carries the whole difference for free. **This is the same move as the five attributes and the single exhaustion track**: not features removed, features *relocated to where they were always implied*. Note too that a three-skill split made the tempos **mutually exclusive by purchase** — a Casting specialist was bad at ritual — which is precisely backwards, since any magician can obviously work fast or slow.

**Why the collapse is right, and this is table evidence rather than an argument** (Tonio, 2026-11-29): *"So Magic had mana as a point pool and three spell creation skills. It was insanely expensive and complex and no one invested in more than one of the creation skills."*

**Nobody ever bought more than one creation skill.** That is an observation of play, not a prediction — and by this project's own source hierarchy it outranks any amount of reasoning about what the split *ought* to have expressed. **A distinction every player collapses in practice is a distinction the design should make.** The three skills offered no expressiveness: they offered one real choice (*which kind of caster am I?*), charged for three, and then made the other two tempos permanently clumsy for whoever chose. The players had already issued this ruling; 2026 is only writing it down.

> **The general form, worth keeping for the unwritten chapters: when a split exists and nobody uses it as a split, that is a measurement.** Compare the EN/WP note — *"two attributes interchangeable at every point of use are one attribute wearing two labels"* — which was reasoned. This one is the same conclusion arrived at empirically, and it is the stronger of the two.

**And Mana finishes its journey in the same move.** *"Mana just becomes WP and a separate power pool from ordinary fatigue."* It was a **point pool** *and* a **skill**; it is now **neither** — the roll is **WP** (an attribute, BEF 7) and the only thing that persists is **a track separate from fatigue**. So the old magic subsystem's four purchases (Mana, Casting, Incantation, Ritual) are down to **one skill and one attribute you already had**, with the tempo ladder and the exhaustion tracks carrying everything the purchases used to.

#### The two-spell round, and what it costs to be good at it

**A magician who stands still in combat casts twice** — primary action plus secondary, the second at **−2**. And it is **self-limiting without a rule**: at EF 5 and EF 3, with the effect's own difficulty coming off those numbers, both spells are necessarily weak. Two small ones or one careful one becomes a real decision taken every round, which is exactly the texture a combat system wants.

> **The strong-mage exception is what proves the pricing.** *"If you put in enough points to be a 20+3 in incantation you could have been death on wheels with a bow."* A 20-plus Incantation does cast twice a round reliably — and **Incantation costs 6 a level against Archery's 2**, so those points would have bought three times the levels in a bow, past the level cap and with change left for attributes. **The terrifying battle-mage exists, costs triple, and is a character who gave up everything else to be it.**
>
> **This is also the final answer to the score-comparison error recorded below.** I had read Incantation 9 beside Archery 18 as a mispricing. It is an *exchange rate*: the archer is better at archery because the mage spent the money elsewhere, and a mage who spends like an archer is correspondingly frightening. The two numbers were never meant to match — they are what the same purse buys in two different shops.

> **Careful casting is the rung worth noticing**, because its cost is stated *in the effect's own structure*: highest intensity among its parts, plus one per other application. **The effect tells you how long it takes to do properly** — a simple one in a couple of actions, an intricate one long enough that you had better not be in a fight. That is a time cost derived from composition, exactly as the point costs are, and it needed no separate table.

**Team casting needs no special rule, which the 2004 source itself implies.** `fundamentals/resolution.html` files cooperative work under the *general* resolution case — one contributor's quality becomes the next one's ease factor, via the one chaining number `5 − QR` — so a conclave is an ordinary cooperative task. Add **External Link** for effects assembled from separately-cast pieces, each author rolling their own, and team casting is fully covered by machinery that already exists. *(Another instance of **write the structure, not the cast of the scene**: the general rule covers magicians without having been written for them.)*

#### The missing half, supplied: one derived difficulty, used twice (2026-11-29, Tonio)

*"There's no mana cost now there's power pool exhaustion and that's WP with a −(max intensity + number of other effects/2). And difficulty for casting is max intensity + number of other effects/2."*

> **Difficulty = highest intensity among the effect's applications + (number of other applications ÷ 2)**

**And that single number does both jobs:**

| | |
|---|---|
| **Casting** | Incantation at **EF 5 + tempo − Difficulty** |
| **Power pool** | WP (BEF 7) at **EF 7 − Difficulty**; fail and take a level of mana exhaustion |
| **Careful-cast time** | *highest intensity + number of other applications* primary actions — the same quantity **unhalved** |

**Three things this fixes at once.** The tempo ladder stops being half a mechanic, so a spell's actual chance is now computable from the rules. **The per-application "Mana Cost" disappears** — it was a number somebody would have had to assign 232 times, and it is now *derived from data already present* (intensity, and a count). And the casting and stamina costs stop being independently tunable, which removes a whole class of calibration error: **you cannot now make a spell easy to cast but exhausting, or vice versa, by accident.**

**The halving is the load-bearing detail.** Extra applications tire you at *half* the rate they complicate the casting — so **a broad effect is a test of skill and an intense one is a test of stamina**, which is a genuine distinction between two kinds of magician and it falls out of one division. *(A half-point is real; carry it, since the success chance is just Score × EF, and round the chance down. The EF ladder's rungs are a menu of common values, not a constraint on the arithmetic.)*

**Worked, for a magician with Incantation 9 and WP 9:**

- **A fire bolt** — one application, intensity 2, Difficulty **2**. Primary action EF 3 (**27%**); ritual EF 9 (**81%**). Power pool: WP at EF 5, so free **45%** of the time.
- **A warded gate** — Permanence (5) over three other applications, Difficulty **6.5**. As a primary action the ease factor is **negative — it cannot be attempted in a fight at all.** Ritual-cast, EF 4.5 (**40%**), and the power-pool roll is WP at EF 0.5, about **4%**.

> **That is the whole shape of magic in two lines, and it now comes out of the arithmetic rather than out of this document's prose.** Small effects are castable in combat and often free. **Great works can only be ritual-cast and always cost their maker.** Every claim made above about the wizard — preparation as his real stat, the prepared haymaker, not Tim the Enchanter — is now a consequence of two formulae rather than an intention described in paragraphs.

#### The earned modifiers, and 2004's optional rules were its best ones (2026-11-29, Tonio)

*"There's other sources of positive modifiers such as sympathy."*

**There are three, all recovered from `legacy/foresight2004/magic/flavour.html`, where they sat as optional rules.** They are core now.

- **The Law of Sympathy — +1 each, stacking.** *Opposition* (the effect is the antithesis of what it harms: a flame-mongoose against a cobra), *Contagion* (it incorporates part of its target: hair, nail clippings, blood shed earlier), *Similarity* (it does to a likeness what it will do to the target: pins in a figurine, a clay horse to summon a horse).
- **The Law of Aesthetic — +1** if the effect and its manner satisfy the GM's sense of what is properly magical. The **Strong** variant (−4 for the anachronistic to +2 for the delightful) stays optional; the source itself recommends it *"only for whimsical GMs with tolerant players"*.
- **The Law of Poetry — +1** for apt verse in a fitting metre, describing this effect and no other, with the casting long enough to recite it.

**So a prepared, well-described ritual earns up to +5 on top of the tempo's +6.** Which is both the answer to *how does a cabal of ordinary magicians finish a great work* and the reason the figure in the story is always surrounded by apparatus: **the apparatus is mechanically load-bearing.**

> **These are the same principle as the social skills' BEF of 3 — *price the good habit, never penalise its absence* — and 2004 states it explicitly** about Poetry: if the verse is not appropriate, *"no penalties should accrue (bar the lack of the EF bonus)"*. The 2004 text got right what the *"Interact or Die"* material got wrong by writing its equivalent as a −2, which this document already corrected once. **Nothing punishes the player who just says "I cast it"**; the bonuses exist to make describing your magic the most effective way to do magic.
>
> **And this is the countermove the friction test demands.** Long casting is *compressible* (a ritual is a check, not forty rolls) and *answerable* (choose your tempo) — but without these it fails the third condition, **rewarded**, and a tempo ladder with no earned bonuses is just a tax on being in a hurry. **Sympathy is what turns ritual casting from a delay into a scene.**

#### The feel is an emergent property of the incentives (2026-11-29, Tonio)

*"Imagine you want to create a permanent portal. You make the two ends identical doorways made from stone that was split in two and you carve symbols of travel and motion and connection on the two pieces and try to convince the GM that you should get sympathy, contagion, and poetry for +3. And again this caused Magic to feel like Magic as a side effect of incentives built into the rules."*

**This is the most important thing in the magic chapter and it is not a mechanic.** Note what the portal example actually is: a player, pursuing a mechanical advantage, inventing *one block of stone split in two* — which is the idea of a portal stated in stone, and is better than anything the rules could have written for them. **Nobody told them magic works by sympathy. They were offered +1 and worked it out.**

> **Most games produce flavour by fiat and keep their mechanics flavour-neutral.** A fireball does 8d6 however you describe it, so description is decoration and the atmosphere has to arrive as boxed text. **Here the mechanics have an opinion**, so the aesthetic is generated by play instead of supplied by the book — and it is generated *by the players*, which is why it sticks.
>
> **And the texture it generates is authentic by accident.** Sympathetic logic — contagion and similarity — is how magic was actually believed to work, across cultures and in the best fantasy literature. So a rule that pays for it produces magic resembling real magical practice **without the book ever asserting that magic works by sympathy.** Tonio's second example makes the literary half of this unmistakable: *Lyonesse*'s wizards telephone each other by putting **a mask resembling the person on a dummy** and speaking to it — a similarity claim on a Communication effect, which is to say *ordinary magical infrastructure built out of the same incentive*. **A player hunting +1 on a Communication effect will invent something very like it.** The rules incentivise the players to reinvent Vance.

**The transferable principle, and it generalises two this document already holds** (*friction needs a countermove that pays*; *price the good habit*):

> **A game's texture is whatever its bonuses buy.** You cannot get a chapter to *feel* like something by writing more atmospheric prose about it — the feel lives in the payoff structure, and players will do whatever is rewarded and describe it in the language the reward implies. **So if you want travel to feel like a journey, pay for the behaviours of travellers** — route-reading, provisioning, reading weather. **If you want faith to feel like faith, pay for the behaviours of the faithful.** The unwritten chapters (Interpersonal, Travel, Religion) should each be checked against this before they are drafted: *what behaviour does this chapter pay for, and is that the behaviour whose texture we wanted?*

**And it explains why the magic chapter is the best part of the system despite being the most complicated.** It is the only one that pays players for imagination, and it has been doing so since 1987 in rules marked *optional*.

**A larger observation, since it keeps recurring: 2004's optional rules contain several of its best ideas, and this edition has now promoted four of them.** The optional list includes *"Expansion rule gives all magicians basic Expansion"* and *"Extension rule gives all magicians basic Extension"* — **which is exactly the free-Basic-Metamagic decision made earlier today, arrived at independently and already present in the source as a suggestion.** *"Casting allows ultra-fast spell invocation"* is now the snap-cast tempo. Sympathy, Aesthetic and Poetry are core. **The pattern is that 2004 knew what its good ideas were and lacked the confidence to make them rules** — so `optional.html` should be read as a list of candidate core mechanics rather than as a grab-bag, and the remaining entries (Naturals, Minor Incantation, Flashy Magic's intensity formula, Cold Iron, Fire & Forget) deserve the same pass.

**Calibration note.** Whether ritual at **+6** is right now has an answer to be tested against, because the two halves are finally commensurable: ritual + a 20-plus score makes Difficulty ~11 effects reachable, which is about the ceiling the fundamentals offer (Permanence at 5 plus a dozen applications). **That looks deliberate rather than accidental, and it is the first calibration claim in magic that can be checked by arithmetic instead of by argument.**

### Decided: matrices and permanence cost character points, not an EP debt (2026-11-29, Tonio)

*"We should replace the EP costs mentioned in the rules with character points. 10 or 25 instead of 25 or 50 to remove the unshakeable exhaustion effects of creating matrices or permanent effects."*

**2004 charged for the two item-creation applications with a penalty you had to work off:**

> *"the magician will be extremely fatigued, suffering a −1 modifier to all activity; to recover, he/she must pay 50 EPs, and rest for at least one week"* (Matrix Creation) — and **100 EPs and a month** for Permanence.

**Now: Matrix Creation costs 10 character points, Permanence 25**, each plus the uninterrupted rest, and **the −1 is gone.** Spent whether or not the invocation succeeded — you cannot discover it failed without having done the work.

**Why the old version was wrong, and it is a mechanism worth being able to recognise.** It is a **debt with no ceiling**. The −1 applies to *all activity* and persists until the magician can pay, in a currency earned in play — so a character who makes a matrix and then has a bad run is penalised on everything, indefinitely, with the penalty itself making the earning harder. **A cost you might never finish paying is not a price, it is a trap**, and it is the kind that looks reasonable in the text because the number is finite. Compare the rule this project already follows: *friction must cost decisions, not duration or bookkeeping.* An EP debt is all three at once.

**Why character points are the right currency.** They are what the whole economy is already denominated in — attributes at 10, a field-year at 4, a background factor worth 60, experience awarded in fives. **So 10 points is about two sessions' awards and 25 is a third of a background factor**, which prices a wand as a real but reachable commitment and permanence as something you plan your character around. It also makes the cost *visible at the point of decision* rather than discovered afterwards as a condition.

> **And it keeps the item ladder's gradient honest.** A **bestowed abeyance** (a one-use wand) is free beyond its own casting; a **matrix** costs 10; **permanence** costs 25 — rising exactly as the thing becomes more permanent and less revocable. Together with the social gate on great works, that is the whole item economy: an individual can afford a wand or, with real sacrifice, an artifact; **a civilisation is what you need for a city ward**, because those take many such payments from many people.

**Two notes for the record.** The numbers in the source are **50 and 100 EP**, not the 25 and 50 Tonio recalled — so the new 10 and 25 are a *fifth* and a *quarter* of the originals rather than a halving, which is a deeper cut than it may have looked. And `desc_raw` in `magic-applications.json` still carries the 2004 wording verbatim; that field is the archival transcription and is deliberately left alone, so a grep for "EPs" will keep finding it there.

### The operators, where the generativity actually lives (2026-11-29, Tonio)

*"The really interesting stuff falls out of advanced metamagic, abeyance, sandestin, and the bestowal rule."*

**The 23 fundamentals are not 23 of a kind.** Most of them are **content**: Fire makes fire, Water water, Form shape. They answer *what happens*. Four things answer *when, how long, who decides, and who holds it* — and essentially all of the system's generativity is in those four:

| Operator | What it contributes |
|---|---|
| **Advanced Metamagic** | **scale and category** — reach, size, amplitude, duration; then Matrix Creation puts an effect in an object and Permanence makes it simply true |
| **Abeyance** | **time and assembly** — delay, trigger, hold indefinitely, and External Link's specify-and-snap-together |
| **Sandestin** | **agency** — and read in full it is an automation ladder: §17B2 takes **conditional clauses** (*if … then*, *do … until*), §17A3 gives it **three of the invoker's skills**, §17A4 **qualitative judgement of its surroundings**, §17A5 a **mind and skills equal to the invoker's**, §17A6 **mind transfer** |
| **The bestowal rule** | **delegation** — controlled, fixed, bestowed, immediate: who is holding the thing, and therefore whether it needs you at all |

**Put those four together and you are not casting spells, you are building machines.** An effect that persists (Permanence, Matrix Creation), fires on a condition (Abeyance, Conditional Sandestin), judges its circumstances (Judging Sandestin), acts with real skills (Skilled Sandestin), and is operated by someone who is not its creator (bestowal). That is wards that interrogate intruders, golems, self-maintaining infrastructure, guardians that have outlived their makers, and — **Mind Transfer plus Permanence plus a bestowed sandestin** — the deathless king. *(Which is, on inspection, most of how one would build Ardasodom; the setting's nastiest institution derives from the operators rather than from anything written specially for it. That is the world-facing test passing.)*

#### The artifact archetypes, derived (2026-11-29, Tonio)

*"So it gets you the sword that only works in the hands of a bloodline or stormbringer and Persiflex."*

**The famous artifacts are not special cases; they are compositions, and writing them out is the best available evidence for the coverage claim.**

**The sword that only works for a bloodline.** **Matrix Creation** puts the effect in the blade reusably; **Permanence** keeps it there for ages; **bestowal** makes it someone else's to operate — and the bestowal's *specification* says whose. A **Conditional Sandestin** (§17B2) suffices if the test is simple (*"if the bearer is of the line of X"*); a **Judging Sandestin** (§17A4) if the sword must weigh a claim rather than check a fact, which is the more interesting sword. Nothing here is written for swords. *(This is also the equipment-matching pilot's own example — board #3062 asks whether a tester can find **Anduríl** in the equipment data, and Anduríl is exactly this composition.)*

**Stormbringer.** **Greater Sandestin** (§17A5) gives the bound agent *"a mind and skills equal to those of the character who invoked it"*; Matrix Creation and Permanence put it in a blade forever. **And the horror is mechanical rather than flavour text.** Bestowal nominally makes the sword the wielder's to operate — but the thing operating it is as capable as the magician who made it, with its own clauses and its own judgement. **An agent of equal mind is not a tool, and the rules say so without needing a special case for cursed weapons.** *Who is wielding whom* becomes a live question the moment §17A5 is used, which is precisely the literary point. The design note: **the system's scariest artifact is not its most powerful one, it is the one whose agent is smart enough to disagree.**

**The mirror from Lyonesse.** *"Persiflex is the mirror from Lyonesse who from a certain angle completely controls the story."*

**Divination** supplies the content — it knows things; **Matrix Creation** and **Permanence** make it a mirror, forever; and a **Judging** or **Greater Sandestin** makes it a *mind* that decides what to tell you. That last step is the whole artifact: **an oracle without judgement is a reference book, and an oracle with judgement runs the plot**, because it answers truthfully and *selects* which truths serve its own clauses.

**And its famous constraints are operator rules, not authorial fiat.** The limited number of questions, the requirement that it be traded onward — those are the **sandestin's conditional clauses** and the **bestowal specification**. The thing that makes the artifact playable in the novel is the same machinery that makes it buildable here, which is about as strong a sign as one gets that the operators are carved at the right joints.

> **This is the limit case of a lens already in this document**: *judge a social effect by what the world becomes if the effect is reliable — a reliable truth detector is transformative.* The mirror is that sentence wearing a frame. **Note which of the three archetypes is the most powerful: not the sword that kills, nor the sword with a will, but the mirror that answers.** An artifact that operates on *decisions* dominates any artifact that operates on *bodies*, and it is also the one whose description sounds most modest — *"it tells the truth"* — which is exactly why **name the composition or refuse** has to be applied to the harmless-sounding requests too.
>
> **And it marks a distinction worth keeping clear.** An artifact that controls the story is legitimate; a GM who controls the story through an artifact is not. The difference is that Persiflex is **a character with an agenda, operating in the open under stated terms** — the players can work out what it wants, lie to it, refuse it, or pass it on. That is the transparency principle holding: *the setting seen through the rules is just the setting.* The failure would be an oracle whose agenda is the GM's plot and whose terms are never stated.

#### The sandestin's price is a bound mind, and it cuts both ways (2026-11-29, Tonio)

*"It's also critical to observe that the more powerful sandestins are conscious trapped entities engaging in malicious compliance. So they're swords that cut two ways. One might even assume Persiflex was created by a magician who hadn't fully considered what he or she had created."*

**The rules say this in the props, and our data had the line truncated.** Recovered from 2004 and now restored:

> *Props: based on intensity: 0 requires the brain of a bird; 1 requires the brain of a sheep or goat; 2 requires that of a dog, cat, or pig; 3 requires that of a monkey or ape; and **5 requires that of a man or woman**.*

**You build a mind out of a mind, and the better the servant the nearer it is to a person.** A Greater Sandestin — the one with *"a mind and skills equal to those of the character who invoked it"* — is made from a human brain. That is not subtext; it is a line item on the shopping list.

**So the autonomy ladder is also a hostility ladder**, rung for rung, and it is the same rungs:

| | capability | what resents you |
|---|---|---|
| §17B1 | a program that perceives only time | nothing — barely a mind |
| §17B2 | **conditional** clauses | something that will find the edge of your conditions |
| §17A3 | three of your skills (none IN-based — it *does*, it does not *think*) | a competent actor |
| §17A4 | **qualitative judgement of its surroundings** | an **interpreter** — and interpretation is where malice lives |
| §17A5 | a mind and skills **equal to yours** | an adversary of your own calibre, with a grievance |
| §17A6 | mind transfer | *you*, somewhere else |

> **This is the most elegant self-balancing mechanism in the system, and nobody had to write a rule for it.** Why does no magician field an army of Greater Sandestins? Not mana, not points, not a cap: **because each one is a conscious enemy of equal mind who knows exactly what was done to it.** The cost of a powerful servant is a powerful enemy, priced automatically, scaling with capability. *(Compare the balance keystone **coercion is never cheaper than consent** — which turns out to apply inside the magic system, to its own agents. A magician who binds minds has made a labour relations problem; one who can obtain willing service has not.)*

**Three consequences, and the first one is a whole skill.**

1. **The specification *is* the game.** Because a bound agent complies maliciously, **the precision of your prespecification is your only defence** — which turns External Link's bureaucratic-sounding clause (*"the behaviour of the completed effect must be determined in advance"*) into the central craft of a magical architect. **Lawyering is wizardry here**, and that is a genuinely good thing for players to be doing: it rewards exactly the care the system wants, and it fails in ways that are the player's own fault and therefore fair.
2. **It gives the GM a legitimate adversarial lever**, which is rare and valuable. The sandestin is an NPC with a grievance, operating under stated terms, and the player's protection is their own precision. The GM is not punishing and not fudging — **they are playing a character who is looking for the gap.** Same transparency test the mirror passes.
3. **Ancient artifacts are more dangerous than new ones, by construction.** *"Persiflex was created by a magician who hadn't fully considered what he or she had created"* — the terms were written by someone long dead who cannot be asked what they meant, bound to a mind that has had centuries to study them. **An artifact's danger grows with the gap between its maker's intent and its agent's reading of the text**, and that gap only widens. Which gives a setting its ruins for free, and its most frightening objects a reason to exist that is neither a curse nor a plot device.

**And it hands the setting an ethical dimension at no cost.** Binding conscious entities is slavery; a magical civilisation built on the operators is built on bound minds. That is available as horror (Ardasodom), as politics (who is an abolitionist?), or as the ordinary moral compromise of every comfortable institution — and none of it needed writing, because it falls out of a props list.

**A guard, since these three will be used as test probes** (board #3062 already uses Anduríl this way): **they are coverage TARGETS, not catalogue entries.** The job is to prove the composition can be written, never to ship someone else's artifact in `static/data/`. Tolkien's, Moorcock's and Vance's items stay in the Test Plan as things we must be *able* to build.

**This is the difference between a wizard and a magical civilisation**, and it is why the content fundamentals look so modest next to the claim that this system does everything D&D does. Fire at Advanced is a good flamethrower. **Fire plus the four operators is a foundry that runs itself, a beacon that has burned for four centuries, and a furnace that knows who is allowed to open it.**

**Four consequences, and they reorder work already planned:**

1. **The magic one-pager leads with the operators**, not with Fire. A reader who understands Abeyance, Metamagic, Sandestin and bestowal can derive the rest; a reader who has read all 23 content fundamentals and none of the four has learned almost nothing about what magic *is* here.
2. **Design and playtest attention belongs on the operators.** An error in Fire is local. An error in bestowal, or in Metamagic's intensity steps, propagates across all 23 at once — the same concentration-of-risk point as the cost curve, but about mechanics rather than prices.
3. **The world test must be run on operator *combinations*, not single applications.** Nothing frightening lives in one application; everything frightening lives in a pair. This supersedes the "pick ten applications" instruction in the Test Plan, which was aimed one level too low.
4. **The failure modes are therefore combinatorial, and cannot be enumerated.** Which settles a question that would otherwise come up: **there must be no list of banned combinations.** A list cannot cover a combinatorial space, and pretending otherwise is worse than admitting it — so the discipline has to be the **balance lenses applied to whatever a table actually builds**, which is exactly what they are for. The lenses are not a stopgap pending a list; they are the only instrument that fits the shape of the problem.

### Player-facing and world-facing applications are different things (2026-11-29, Tonio)

*"If you look at advanced abeyance it has two very specific capabilities almost no one needs. One of them is a tool for snapping together really powerful magical effects."*

Advanced Abeyance is **Master Abeyance** (§1A3 — delay indefinitely) and **External Link** (§1A4 — delay until another effect is incorporated). Both are, as Tonio says, things almost nobody needs. **And one of them is the most structurally important application in the catalogue.**

**External Link is the assembly mechanism**, and 2004 states its purpose outright: *"to allow a group of magicians to build complex effects, combining their knowledge and skills, or to allow a single magician to produce a difficult effect in stages."* Its mechanics are a soldering iron:

- The effect to be incorporated must be **prespecified**, and the completed behaviour **determined in advance**.
- On incorporation the link **seals** and the two become one effect, which starts immediately.
- **It can include itself** — so links chain, and a chain can be arbitrarily long.
- Duration **24h**.

**What that buys is not power but *scale*.** A single caster builds past their own per-casting ceiling by working in stages; a **conclave** pools fundamentals none of them has alone. The party wizard need not know all 23 — a college does. This is the application that makes magical *institutions* mechanically real, which is why it is the one to point the world test at.

> **The design category this names, and it generalises past magic: some content exists to make the SETTING coherent, not to be bought by a PC.** Judging External Link by *"would a player take this?"* is the same category error as comparing an Incantation score with an Archery score — right question, wrong subject. **A world-facing application is doing its job if a player never buys it and the world could not be described without it.** The great works are all here: the standing portal, the city ward, the deathless king, the artifact nobody alive could make. Remove External Link and those things become GM fiat; keep it and they have a price, a build time and a named list of participants.
>
> So the catalogue's **"almost no one needs this"** entries should not be audited for take-up. They should be audited for **whether the setting's furniture can be derived from them** — and that is a completely different test.

#### The unfinished great work is a first-class game object (2026-11-29, Tonio)

*"It states explicitly that the whole thing must be planned carefully in advance and each piece snaps into it. And it sits there until complete. So this even allows for thing gigantic ritual never quite completed."*

**An External Link that is never incorporated simply waits.** The whole effect is designed up front, each contribution snaps into its place, and until the last one arrives **nothing happens and nothing is lost.** That makes *the half-built ritual* a thing the rules produce rather than a thing a GM invents: the sealed chamber whose working needs one more component, the cathedral-scale effect three generations in and missing a fundamental nobody alive still studies, the apparatus that will function the moment someone brings it the right thing — **which is also an excellent reason for a party to be sent somewhere.**

> **This settles the composition question** (previously logged as open). External Link's own duration is 24h, so an *eternal* unfinished ritual requires it to be held by **Master Abeyance** — and because the intended outcome above is one the rules should produce, **the two compose, deliberately.** Master Abeyance is the scaffolding that keeps a link open across years; that is most of what "delay indefinitely" is *for*, and it explains why two applications almost nobody needs sit next to each other at the top of the same fundamental. They are a matched pair: one assembles, the other waits.

#### What actually gates world-altering magic: organisation (2026-11-29, Tonio)

*"Most of the world altering effects require both major organization and social standing and organization to build. A player can't just create that."*

**This is the mechanism that enforces world-commensurability, and it is social rather than magical.** A great work needs what a cathedral or a railway needs: capital, an institution, decades, specialists who will not be alive at the end, and **permission**. The gate on reshaping the world is not a rule forbidding it, nor a price in character points — it is that **you must be, or command, an organisation**.

Which is exactly the commensurability claim arriving at its mechanism. Magic blows up the world the way railways do — slowly, expensively, visibly, and only for those who can assemble the means. **The same forces that gate a railway gate a city ward**, and that is why a setting full of fundamentals still looks like a setting.

- **A player cannot just create that**, and the reason is not a prohibition. A lone PC, however talented, can reach the top of their *own* casting — and the great works are above any individual's ceiling by construction, which is what External Link exists to acknowledge.
- **But a player can get there**, and the route is the interesting one: by founding, inheriting, infiltrating or being adopted by an institution. **That is a campaign, not a purchase** — and it is a far better endgame than "my character is now level 20."

> **Cross-chapter consequence, and it reprioritises an unwritten chapter.** If standing and organisation are what gate world-altering magic, then **the Interpersonal rules are where magic's upper bound actually lives** (board #2990). They are not flavour beside the combat chapter; they are the governor on the most powerful system in the game. A magic one-pager written without them will quietly leave the ceiling undefined — which is an argument for drafting the two with one eye on each other.

#### Why it generalised: the brief was narrower than the answer (2026-11-29, Tonio)

*"This effect was created to allow for the what would you use a whole bunch of magicians to do something and ended up answering how do you build really complex magical effects no one magician could do."*

**External Link was written to answer a small question and turned out to answer a large one.** The brief was *what do you do with a lot of magicians?* — a reasonable thing to want, and the sort of question that usually produces a "group ritual" rule with a leader, a table of contributor bonuses, and a party-size modifier. What got written instead answers *how is any effect built that exceeds a single casting* — and the many-magicians case fell out as one instance of it.

**It generalised because the mechanism was framed around the structure of the problem rather than the identity of the participants.** "Specify the whole; let the pieces snap in" says nothing about who supplies a piece, so every supplier works for free:

| Who brings the pieces | What you get |
|---|---|
| several magicians at once | the conclave, the original brief |
| one magician in stages | an effect past their own per-casting ceiling |
| one magician across years | fundamentals they had not yet studied when they began |
| successive generations | the cathedral, the ancient artifact |
| nobody, yet | **the unfinished great work** |

A group-ritual rule would have delivered the first row and nothing else. Four of the five are *gifts*, and the fifth is one of the best adventure objects in the game.

> **The transferable lesson, and it is aimed squarely at the unwritten chapters:** **write the structure of the problem, not the cast of the scene.** A rule phrased in terms of participants ("when 3+ magicians cooperate…") can only ever cover the case that prompted it. A rule phrased in terms of what the effect *is* ("an effect may wait for a specified component") covers every arrangement of participants anyone will ever bring to it, including arrangements the author did not think of.
>
> So: not *a rule for group social influence*, but the structure of what a conversation does (which is why the four-dimensions model is right). Not *a caravan rule*, but what a journey's unit of resolution is. Not *a rule for divine intervention*, but what a favour owed looks like. **Each of those is the same move External Link made**, and this project has the inverse failure on record too — the inherent/trained dichotomy, *"a non solution to a non problem"*. One design framed around structure answered more than it was asked; one framed around a distinction answered less.

#### There is no conclave roll, and that was never undefined (2026-11-29, Tonio)

I logged *"how does a conclave's roll work?"* as the biggest undefined mechanic in magic. It is not undefined; **I was looking for a mechanic that should not exist.**

*"The creator of the incorporated effect makes the roll. It's clear from the rule. So the spell with the link creates that spell defining the spell that must be incorporated and the behavior of the completed effect. The next effect is then produced by whoever wants to do it."*

**A chain is a sequence of ordinary castings, each rolled by its own author.** Nothing combines. The architect lays an effect carrying the link, and in doing so specifies two things — **what must be incorporated**, and **what the completed whole will do**. Whoever then produces that next effect casts it as they would cast anything, at their own ease factor, for their own quality rating, paying their own mana. The specification does the coordinating; no new resolution rule is required, and asking "whose roll?" is answered by "each person's, for their own piece."

**Three consequences worth having written down, because they are what make institutional magic work:**

- **The architect's power is in the specification, not the casting.** Whoever lays the link determines the behaviour of the finished work even though others build it. That is authorship, and it is the right shape for a founder, a guild, or a long-dead designer whose plan is still being executed.
- **The architect need not be able to cast the pieces.** They need Abeyance and their own contribution; the fundamentals they lack are supplied by whoever brings those components. **This is precisely how a college exceeds any of its members** — and it means the great designer and the great caster are different roles, which is a good thing for a game to be able to express.
- **Anyone who satisfies the specification can complete the work.** Including the wrong people. A half-built great work is therefore not merely inert scenery awaiting its owners — it is a **loaded weapon that anybody with the right component and the right knowledge can fire**, which is a far better adventure object than a locked door.

### What "balance" means here, and it is not price parity (2026-11-29, Tonio)

*"The balance isn't in things like this fundamental is the same value as that. It's that magic doesn't blow up the world in a way that other things cannot."*

**This supersedes the framing in the section below, which was mine and was aimed at the wrong target.** I had treated balance as an internal property of the price list — is intensity 4 worth twice intensity 2, is Fire worth what Essence is worth. That is **bookkeeping**. It matters, and it is not what balance means.

**Balance is a property of the world, not of the catalogue.** The question is never *"is this effect correctly priced against that one?"* but **"does magic change what the world must look like, in a way that nothing else does?"**

**And the standard is commensurability, not weakness.** Plenty of mundane things blow up the world: gunpowder, the printing press, antibiotics, double-entry bookkeeping, a competent intelligence service, a railway. A setting absorbs those — it becomes a *different* setting, legibly, and play continues inside it. Magic is held to exactly that standard and no stricter one:

- A wizard who flies is a man with an aeroplane. The world has aeroplanes in it; it still works.
- A wizard who raises the dead is a hospital. Societies with hospitals are describable.
- A wizard who scries is a spy network, or a newspaper.
- **A wizard who wishes is nothing else at all** — and *that* is the real reason wishes are out. Earlier in this document I excluded them because they are unpriceable, which is true but secondary. The better reason: **a wish is incommensurable.** There is no mundane force it resembles, so there is no world you can write down in which it exists and ordinary life goes on. The exclusion is about the setting, not the arithmetic.

> **The practical test, which replaces "is it worth the points":** take the effect, assume it is **reliable and available**, and ask what the world then has to be. Then ask what the world has to be given rifles, given money, given literacy. **If magic's answer sits in the same register, the effect is fine however powerful it is.** If magic's answer is a world that cannot contain it, the effect is wrong — and no price fixes that, because the problem was never the price.

This is the *benchmark against the mundane* lens doing its real job. It was written down as a combat heuristic (judge an attack against a good archer) and a social one (a reliable truth detector is transformative), but those were instances. **The general form is this: magic must be world-commensurable, and the mundane is the yardstick because the mundane is what the setting already survived.**

**What this demotes.** The mechanisms and the cost-curve work below are **not the balance** — they are what keeps the system honest and playable *given* that the balance question is already answered. Mis-tune the intensity curve and you get a system where everyone casts at one intensity: annoying, visible, fixable in a line. Get the world question wrong and you get a setting that quietly stops making sense, which no amount of tuning repairs.

### How the structure supports it (2026-11-28)

**The mechanisms are independent of each other and all point the same way** — and what they are mostly doing, read in light of the above, is keeping magic's consequences *inside the register the world can absorb*:

| Mechanism | What it prevents |
|---|---|
| **Time is the currency** — the EF ladder converts preparation into probability | the wizard dominating combat; he is strong exactly where he has time |
| **Mana is carried exhaustion**, not a pool | a cost everyone forgets to subtract; the price is visible on the character |
| **Something must hold an abeyed effect** — controlled / fixed / bestowed | stockpiling, in three different ways at once |
| **Conscious targets intrinsically resist** direct effects when unwilling or unaware | "I charm the king" |
| **Coercion never cheaper than consent** | the social shortcut being the efficient one |
| **Bestowal gated per effect** | handing the party's power to whoever is holding the stick |
| **Benchmark against the mundane** — combat effects versus a good archer | magic quietly obsoleting the rest of the character sheet |
| **Price the capability, not its costume** | a discount for flavour text |
| **Generative pricing** — cost derives from composition | the mispriced spell, the classic failure of a hand-written list |
| **Intensity grading, Basic/Advanced, Magical Talent** | the deep end being reachable without the rare gift and the years |

> **And the one thing derived pricing changes about *where* the risk lives** — a matter of internal hygiene, not of balance in the sense above. A hand-written spell list can have 232 independently mispriced entries; this catalogue cannot, because each price falls out of its composition. But the errors it *can* have propagate: **get the intensity cost-curve wrong and all 232 applications are wrong together.** Derived pricing concentrates risk rather than removing it — fewer places to be wrong, each one load-bearing.
>
> **So the playtest priority is the curve, not the catalogue.** Testing applications one by one is close to useless; testing whether intensity 4 is really twice as dear as intensity 2 in play is everything. Recorded in the Test Plan.

**The honest caveat**, which is this document's standing rule applied to our own favourite system: the structural argument above is an argument, and **2004 was never playtested**. What table evidence exists is 1986's and 1995's, under older numbers. So "solid balance" is a well-founded expectation, not a measurement — and the mechanisms listed are what a playtest should try hardest to break.

**Validation.** The claim deserves the same treatment as the equipment-matching pilot (board #3062, *can testers pick Anduril and the Millennium Falcon out of the equipment data?*): take D&D's canonical spell and item lists and **build them from the fundamentals**, recording what resists. Anything that cannot be composed is either a gap in the 23, a missing application, or correctly outside the ceiling — and the three are easy to tell apart once you try to write the composition down.

## Not a calibration problem: comparing scores across skills is meaningless (2026-11-28, Tonio)

**The claim, which was mine and was wrong:** Incantation is double-penalised — a halved formula *and* a tripled cost — because William's Incantation scores **9** where Ezekiel's Archery scores **18**, so the party's wizard is worse at his one trick than its archer, having paid more. Therefore cut Incantation's cost from 6 to 4.

**Tonio:** *"The wizard's skills can be used at leisure and have massive impact. The archer's trick is hurting stuff. The wizard can for example confer flight for 40 minutes with 50/50 probability or create a stasis field or restore the dead to life."*

**Two errors, and the second is the instructive one.**

**First, I quoted the wrong operating point.** I reported "SC 9% at EF 1" as though EF 1 were how magic gets cast. It isn't. **Magic's normal operating rung is a ritual EF**, and the ladder is where the probability actually lives:

| Score 9 at | EF 1 | EF 2 | EF 5 | EF 6 | EF 10 |
|---|---|---|---|---|---|
| SC | 9% | 18% | **45%** | **54%** | 90% |

So the 50/50 flight-for-40-minutes is William *as built*. The system was working; the measurement wasn't.

**Second, and generally: a score is not a capability, so scores are not comparable across skills.** Archery's 18 buys *this arrow, now, into that orc, for some damage*. Incantation's 9 buys *flight, stasis, resurrection* — at a time of your choosing, with as much preparation as you care to spend. Setting those two numbers beside each other and calling the smaller one weaker is a category error, and it is an easy one to make because both are printed in the same column of the same table.

> **The test, when a cost looks wrong: compare SC × opportunity × consequence, never score against score.**
> - **Opportunity** — can you choose when to roll, and retry? A skill used at leisure climbs the EF ladder; a skill used under fire is stuck near EF 1–2. **For a leisure skill the score is a weak lever and the EF is the strong one**, which is exactly why a modest Incantation is survivable and a modest Melee is not.
> - **Consequence** — what does one success do? Hurting one thing is not the same purchase as changing what is true about the world for forty minutes.
>
> **Corollary: cost should track consequence, and may discount for time pressure.** Incantation's 6 against Melee's 2 is not a double-charge on top of the ½ formula; it is the price of the breadth, and the ½ formula is paid for separately by the 1.5 limit. **Incantation's cost stays at 6.**

### What the wizard is, stated positively (2026-11-28, Tonio)

*"The wizard can cast a spell outside of combat using extra preparation to offset difficulty. What the Wizard isn't is Tim the Enchanter."*

**Preparation is the wizard's real stat.** The EF ladder converts time into probability, so a caster's power is a function of how much time the situation grants them — and that single fact decides the class's whole shape:

- **Out of combat, with hours to spend, he is transformative.** Ritual EF, a 50/50 or better on effects that change what is true about the world: flight, stasis, the dead restored. Nothing else in the game does these things at any price.
- **In combat, at EF 1–2, he is nearly useless.** 9%, 18%. Casting under fire is meant to feel desperate, because it *is* desperate.

**He is not Tim the Enchanter** — no casual explosions on demand, no artillery that fires every round at no cost. The famous failure mode of fantasy RPGs is the wizard who out-damages the fighter *and* keeps the utility; ForeSight's answer is not a nerf bolted onto the damage, it is **the EF ladder making time the currency**. Take the time and you reshape the world; don't have the time and you are a man in a robe.

> **And this is the magic balance keystone being satisfied, not violated.** The benchmark for a combat effect is *a good archer* — magic is supposed to lose that comparison. So William's Incantation 9 beside Ezekiel's Archery 18 is not evidence of a mispriced skill; **it is the keystone holding.** The alarming number was the system working. Worth remembering the next time a comparison looks damning: check first whether it is a design goal wearing the costume of a bug.

#### The prepared haymaker, and why it costs him the fight

*"A wizard can do prep work to create say a horrific abeyed fireball and loose it when the fight starts or opportunity arises but then he's down to easy stuff."*

**This needs no new mechanic — it is what the existing rules already do**, and the derivation is worth writing out because it is the clearest demonstration that exhaustion-as-mana was the right call:

1. He builds the horrific effect **out of combat, at a ritual EF**, so he can actually land it.
2. Its **Mana Cost is an EF penalty on a WP roll** at EF 7 − Cost. A horrific effect has a high Cost, so that roll is at a terrible EF and he **almost certainly fails it** — a Cost 5 effect is WP at EF 2, which WP 9 survives 18% of the time. He takes **mana exhaustion levels**, and a big one takes several.
3. He **abeys** it (Abeyance §1B2, Basic, up to a day) and walks into the fight **already carrying that exhaustion**.
4. He looses it when the moment comes. **That shot is free** — it was paid for yesterday.
5. And everything else he casts that fight is at combat EF **minus his exhaustion**. Hence: **down to easy stuff.** Not by fiat, but because he is a tired man who already spent his power.

**The haymaker's price is paid in advance and carried into the fight.** That is a better shape than a spell-slot, because the cost is *visible on the character* the whole time — he is walking around diminished, and anyone who delays the fight by a day beats him.

**And abeyance itself is not free** (Tonio, 2026-11-28): *"You need mental effort to do it or you need to assign a sandestin to do it (think of it as a one use wand)."* **Something has to hold the effect**, and the framework's existing control modes say what:

| Mode | Who holds it | What it costs you |
|---|---|---|
| **Controlled** | you, by concentrating | ongoing **mental effort** — you are occupied while it waits, and you cannot be occupied many times over |
| **Fixed** | a set timer | nothing ongoing, but **no flexibility**: it fires when it fires, so you must *predict the moment* rather than wait for it |
| **Bestowed** | a **sandestin** assigned to the job | the sandestin — **this is a one-use wand**, and it is the cost of having one |

**This is the real answer to the stockpile problem, and it is better than the "held mana" rule I had inferred, which is withdrawn.** Each mode caps the arsenal by itself and for a different reason: *controlled* because attention does not divide, *fixed* because an effect on a timer is useless unless you guessed right, *bestowed* because every banked haymaker costs a bound sandestin. The week of preparation that worried me buys a week's worth of **sandestins**, which is a visible, expensive, negotiable thing in the world rather than a free consequence of resting.

> **Note the ladder this exposes.** A **bestowed abeyance is a one-use wand**; **Matrix Creation** (Advanced Metamagic, §11A8) puts an effect in an object *reusably*; **Permanence** (§11A9) makes it simply true. The game already has a complete item-creation progression and it is spelled out in control modes rather than in an item chapter — which is why the item rules, when they come, must be written *from* this and not beside it.

**The 1B1/1B2/1A3 descriptors already encode this**, so it is a reading of the data rather than an addition to it: **Simple Abeyance is *fixed, bestowed* only** — it cannot be concentrated, so the cheapest abeyance is the one you must aim in advance — while **Abeyance and Master Abeyance add *controlled***.

**Design consequence for the unwritten chapters.** Anything that lets a caster buy probability *without* spending time — a cheap EF bonus, a per-day free ritual, an item that pre-stores difficulty — is Tim the Enchanter arriving by the back door, and must be priced against that, not against its own flavour text.

**Why this is worth a section rather than a line.** The argument I made is the one a player will make at the table, in good faith, holding the character sheet — the wizard's headline number is half the archer's and cost three times as much per point. The answer is not "trust us", it is *look at which rung you cast from, and read what the application does*. That answer needs to be written down, because the sheet itself will keep making the opposite case.

## Decided: Metamagic, and its Basic half is free (2026-11-28, Tonio)

Expansion and Extension were fundamentals in 2004; this project merged them into one called **Dimension**. Both arrangements were wrong in the same way, and the fix is **Metamagic**: still one of the 23, but with **its Basic tier free to any magician** and its Advanced tier a single gated purchase.

**What was wrong.** Metamagic does nothing by itself — every application modifies an effect built from some *other* fundamental. A fundamental that is **useless alone and indispensable to everyone** is not a choice, it is a toll: every serious magician buys it, so it decides nothing and costs two years of bookkeeping to establish that nothing. And it prices the same capability twice, once in the effect and again in the effect reaching what you aimed it at. **Charging for "I want this to last" is charging for the costume, not the capability** — the inverse of the usual failure, and harder to see because the toll looks like content.

**Where the line falls, and why it was already drawn.** Basic is complexity ≤ 1, which here means **Reach, Minor Extension, Greater Reach, Lesser Extension, Link** — free, no study, part of knowing how to cast. Advanced is **Expansion, Amplification, Extension, Silent Link, Greater Extension, Master Extension, Matrix Creation, Permanence** — three years, Magical Talent required. **2004's own section codes split it in exactly the same place** (§10B1–B2 and §11B1–B3 against §10A3+ and §11A4+), so this is the existing Basic/Advanced rule applied rather than a new boundary invented for the occasion.

**Why the top half stays gated**, and this is the load-bearing half of the ruling: **above complexity 1 the applications stop scaling an effect and start changing its category.** Doubling a duration is more of the same thing. **Matrix Creation and Permanence turn a spell into an artifact** — a different kind of object in the world, which persists without a caster and can be carried, stolen, inherited and stockpiled. Run the benchmark-against-the-mundane lens: a ten-minute effect and a permanent one are not one effect at two sizes, they are a trick and a piece of infrastructure. **Amplification** belongs here for a different reason — it lets a magician bend any numerical constraint in their own favour, which is a general-purpose escape from the rest of the pricing.

**What the free half still costs.** Complexity, therefore **Mana** and therefore **EF**. Reach is free to *know* and never free to *use*. That is what keeps "free" from meaning "unlimited": the limit was always the power pool, not the tuition.

## Decided: the tool warns, it does not forbid (2026-11-28, Tonio)

*"In general we want to allow players / GMs to ignore rules to do what they want."*

**The character builder enforces the rules by telling you when you are outside
them, never by refusing.** Every constraint is a confirmation, not a wall: one
species and one origin, an advanced fundamental without the Talent, a field
taken twice — each now asks, says what the rule is, and does it anyway if you
say yes.

**Why this is not laxity.** A refusal is a claim that the rules anticipated
every table, and they did not. The GM who wants a half-elf, the player building
an NPC that is deliberately illegal, the group house-ruling the thing this
edition got wrong — a tool that blocks them is a tool they stop using, and then
the character sheet is kept somewhere else and the rules lose the argument by
default. A tool that *says* "this is outside the rules, proceed?" keeps the
rule visible at exactly the moment it matters and still loses gracefully.

**The practical test for any new constraint:** does violating it corrupt the
data, or merely break a rule? Corrupt the data — a field that does not exist, a
skill whose cost cannot be computed — and refuse, because the sheet would stop
meaning anything. Break a rule and you warn, because that is the GM's call and
not the software's.

*(Where overspending points already worked this way — the total simply turns
red and keeps counting — this makes the rest of the builder consistent with it.
Still outstanding: the skill level cap is enforced by a disabled button and by
`clampSkills()` actively reducing levels, which is the one place the tool still
overrules the user.)*

## Evidence standard: use is not testing (2026-08)

**The 1986 core was blind-tested and iterated over decades — sent out to testers who didn't know the intent, across dozens of full distributions.** That is measurement. It is a different kind of evidence from "published and then played by a lot of people", which generates volume but very little signal: there's no control, nothing is recorded, and players **silently house-rule around anything broken**, so the failure is patched at ten thousand tables and reported by none of them. A rule whose text and behaviour diverge can survive many editions on those terms, because editions are additive and nobody re-derives arithmetic that looks fine. (Tonio's example: GURPS's impaling damage rule doing the opposite of what it describes, across six-plus editions.)

**Blind is the load-bearing word.** A tester who knows what the designer intended corrects toward it unconsciously and reports success. That's a demonstration, not a test.

**Two kinds of evidence, and they must not be conflated.**

- **Behavioural evidence — what players actually did.** Decades of blind testing produced observations about *use*, not just outcomes: **nobody tracked fatigue correctly; everybody tracked wounds.** That is hard evidence about a mechanic, and it is exactly what the 2026 changes are built on. Collapsing pools into an exhaustion track shaped like the wound track isn't a guess — it's collapsing *toward the mechanic that demonstrably worked*, for a reason we can name.
- **Distributional evidence — whether the numbers come out right.** This is what a specific new value does across the range, and it's what the new work mostly lacks.

**A second qualifier — testers don't report genre conventions.** Blind testing measures what testers *noticed*, and a cost that every RPG of the era imposed is invisible rather than absent. 1986's chargen gotchas are the worked case: new players' sheets were routinely rebuilt in the first session or two and **nobody logged it as a defect**, because it was normal everywhere. So "decades of testing produced no complaint" is strong evidence about anything a tester would have *noticed*, and weak evidence about anything they'd have taken for granted. See "The behavioural evidence for this, from 1986".

**A necessary qualifier on 1986's numbers: some were *fitted*, not chosen.** The old yields were reverse-engineered to reproduce **James Bond 007's** damage tables — the system ForeSight's resolution engine descends from. So they carry playtest evidence that *the fitted values worked in play*, but their **shape was an inherited constraint**, not a design intention. The special rounding rules (round off on QR1–2, down on QR3–4) are the fingerprint of that fit: they exist to smooth a curve that wasn't ours, and they're why an Excellent hit could do the same damage as a Good one. The 2026 yields, by contrast, start from *what do we actually want to happen* — which is why they separate cleanly with plain round-down.

**Consequence for the source hierarchy:** "1986 has the evidence" holds for numbers that were *designed and then tested*. Where a 1986 number was **fitted to an external table**, the evidence says it was playable, not that it was right — and a visible artefact (a collapse, a special-case rounding rule, a discontinuity) is good grounds to suspect a fit rather than an intention. Check for the fingerprint before deferring.

**So the 2026 decisions are evidenced in direction and unevidenced in calibration.** The diagnosis (fatigue was ignored, wounds weren't) and the response (make the survivor the model) rest on real observation. The *numbers* — how many exhaustion levels, what each level costs, the QR-ladder yields — do not yet, and that's what still needs measuring. Note also that the tradesman/amateur anchor above is **1986 rules surviving into the present**: it's continuity evidence, not validation of anything new.

**The survival criterion, which is the generalisable prize here.** Fatigue and wounds were both in the tested system; only one was used. The difference:

> A mechanic survives contact with a real table when it is **cheap to track** *and* **only changes when the change matters**.

Wound level passes both — it's one number, and it moves only when something significant just happened, at which point everyone is paying attention anyway. Fatigue-as-a-pool failed both: constant small bookkeeping, and almost all of that bookkeeping changed nothing. **This is a test you can apply to a proposed subsystem before building it**, and it retroactively explains several other decisions in this document (no separate XP currency, familiarities as examples rather than tables, no disadvantage ledger). Anything requiring continuous tracking of a value that rarely alters an outcome will be quietly dropped by the table, and a rule that is quietly dropped is worse than no rule, because the text still claims it applies.

So the obligations that follow:
1. **Where 1986 and 2026 disagree on a *number*, 1986 has distributional evidence and we have a reasoned intention.** Log it as a calibration item rather than defaulting to the new value (already the rule in CLAUDE.md — this is why).
2. **Prefer anchors checkable against the world** over internal elegance — the tradesman/amateur pair above is worth more than any amount of reasoning about what "feels right", because it can be wrong.
3. **Playtest blind where we can**, and treat enthusiastic reports from people who've read this document as demonstrations, not data.
4. **Re-derive the distributions** when a mechanic changes, rather than assuming the text still describes the behaviour. That's the specific failure mode above, and we are not immune to it.

## Calibration anchor: the tradesman and the amateur (2026-08)

The most useful sanity check we have on the whole engine, because it's checkable against life rather than against taste.

**A competent, experienced tradesman has a skill Score of about 15** — which is a **7–8 attribute** plus levels. (Attributes run 3–16, most people sit at 7–8; 9 is *not* typical, contrary to an earlier draft of `creating-characters.md`.)

You call them about something you couldn't fix yourself:

| | Score | Ease Factor | SC | Outcome |
|---|--:|---|--:|---|
| **Tradesman** | 15 | BEF 5, **−1** problem beyond a layperson, **+1** professional tools = **5** | **75** | fixes it 3 times in 4 |
| **You** | 10 | BEF 5, **−1** problem, **−1** whatever was in the kitchen drawer = **3** | **30** | fixes it under a third of the time |
| **You, but handy** | 15 | BEF 5, **−1** problem, **−2** never done plumbing, **−1** bad tools = **1** | **15** | one time in seven |

And the QR bands do the rest of the work: at SC 75 the bare-success band (QR4) is 38–75, i.e. **half of the tradesman's successes are "barely a fix"** — the tap stops dripping but you know they'll be back. That matches life closely enough to be uncanny, and it wasn't tuned to; it falls out of Score × EF and the QR ladder.

**The third row is the granularity principle made mechanical.** You have *exactly the tradesman's Score* — 15, you're genuinely good at fixing things — and you succeed one seventh as often, because you've never done plumbing (−2) and you're working with the wrong tools (−1). That gap is not skill; it's **familiarity and equipment**. Which is precisely why plumbing doesn't need to be its own skill, and why surgery doesn't either: the broad skill says you're competent with your hands, and the familiarity (plus the Field, plus the kit) says whether you're competent *at this*. If we'd split the skills instead, the same character would be modelled as unskilled — which is false, and would also mean their general repair ability did nothing for them at all.

**What this anchor pins down, and what to check against it:**
- **Attribute scale** — a 7–8 typical person, not 9. If "typical" drifts upward, the tradesman becomes superhuman.
- **The value of tools** — the ±1 swing between professional and improvised kit is **two EF steps**, which is most of the gap between an expert and you. That's the right weight for equipment, and a bound on how much gear should ever be worth (see the Equipment grain note).
- **The QR ladder** — that half of marginal-SC successes land on QR4 is a *feature*, and it's the 2026 ladder doing it. Worth re-checking if the ladder is ever retuned (see the live 1986-vs-2026 disagreement below).

## Calibration notes (test these)

**The point economy has shrunk and must be re-tuned by play.** The streamlining cuts how much there is to buy:

- **5 attributes instead of 9** → ~56% as many attribute *sinks*; and, more importantly, **36 → 10 pairwise tradeoffs** for the player to weigh (`n(n−1)/2`), a 3.6× cut in the actual work of building a character.
- **Fewer skills (heavy folding) + cheaper skills** → the skill point-sink drops by **at least ~50%**.
- **No familiarities except LTFs and temporary non-familiarities** → the old **E (environment) and G (gravity) familiarity** point-sinks are gone entirely (a sink few players ever bothered with). LTFs (+1 specializations) are now the *only* familiarity you spend points on.
- **Many minor point-buys are now Quirks (or similar)** — handedness, ambidexterity, small edges, unique insights — so they're free/self-canceling color rather than purchases. Simpler, and one more sink removed.

Consequence: an equivalent character now costs far fewer points than in old ForeSight, so **point budgets and background-factor grant sizes must come down to match — or characters will come out overpowered.** This can't be derived on paper; it needs playtesting. Treat the playtest pack's grant magnitudes (and any CP totals) as provisional and watch character power at the table. Any recalibration ripples into background factors, advancement costs, and NPC builds, so re-test after each adjustment.

## Point economy (single currency — no XP)

**There is no separate experience system: everything is points.** The reason isn't only simplicity — long-running campaigns accrue *years of downtime*, which the table handled by simply granting players more **background factors** and points. So character creation and advancement are one mechanism: points come from background factors, downtime, and awards; you spend them the same way at session zero or session fifty. Respec is just re-spending.

Costs (provisional but specified):
- **Attributes:** **10 points per point** up to 12; **20 points per point** beyond 12. (Base archetype attributes — the 6–10 spread — are free.)
- **Skills:** **3× the skill's Cost to reach level 1**, then **Cost per level** to the limit ⟶ a skill at level *L* costs **Cost × (L + 2)**. *(E.g. Firearms, Cost 2, at level 3 = 2 × 5 = 10 points — so "Military Service grants Firearms 3" is a 10-point grant.)*
- **Fields of Knowledge:** **4 points per "year"** of study (depth in years).

**Fields form a hierarchy** (broad/basic → specific/advanced), and this is load-bearing — especially for magic. Roots are general and cheap (First Aid 1yr, Science 1yr, Lore 1yr, Mathematics 2yr); children narrow and deepen (First Aid → Medicine 3yr → Surgery 4yr; Science → Physics 3yr → Engineering 4yr). **Years = study depth = cost (×4 pts/yr):** First Aid = 4 pts, Medicine = 12, Surgery = 16. A deeper field **implies competence in its ancestors** for task purposes (a surgeon knows first aid); the years figure is the *total* for that level, not additive up the chain. You acquire general-toward-specific, and the GM gates whether a deep field makes sense. Fields feed the skills that use them (a surgeon = **Repair + Surgery**; a physicist = **Theory + Physics**), and the deeper the field, the more its skill can achieve in that domain.

**Why this matters for magic:** magical knowledge is the same kind of tree — broad fundamentals gate deep, expensive applications. That progression is a primary lever for pacing magic's power and answering its two questions (barrier to entry + ceiling on payoff): world-shaking effects sit deep behind costly, prerequisite knowledge. Data: `docs/data/fields.json` now encodes `parent` + `years` + `thread` + `tags`.

These are wired into the interactive character sheet (ForeSight Character Sheet.html), which tracks granted vs. spent vs. available and enforces the caps.

**Two conceptual reframes (capture now, implement later):**
- **An "experience" award = points gained + points to *reassign*, favoring the latter.** Growth should be mostly *evolution*, not accumulation: the larger part of any award lets a player reshuffle existing points (the skills you actually used sharpen, the neglected ones fade), with only a smaller part being net-new power. This keeps long campaigns from inflating characters into demigods while letting them genuinely develop.
- **Fallow points.** A character who's been out of play for a while has points go **fallow** — dormant, as skills rust and knowledge slips — until reawakened by use. The downtime mirror of the above; both follow naturally from the single-currency, reassign-friendly model.

## Design history: records moved from REVIEW.md (2026-10)

> These four sections were the *record* half of `REVIEW.md` — arguments that reached a decision, and principles that apply as we go. They moved here when the backlog moved to the virta board, because a card holds work and this document holds reasons. Nothing is retracted; where a decision has since overtaken an argument, the argument says so at the top and is kept, since knowing why a cut was resisted is worth as much as knowing it was made.

## Design history: planet generation (informs the ch.7 rewrite)
- **The published population loop is a survivor, not the original design.** Star-system generation originally produced an *iterative broad-strokes post-settlement history* for a planet; it proved **too tedious to actually resolve at the table**, and was streamlined down to the colonisation/population loop that shipped in [7.2] (walk the date forward in 25-year steps, roll against `(120 − 24×HI) × Density`, then settler type → initial PD → current population). Tonio, 2026-08.
- **Implication for the rewrite: bring it back — as code.** The constraint that killed it was **manual** resolution (a human grinding dice and bookkeeping), and that constraint is gone. Automated, an iterative history generator is cheap to run and produces exactly the texture a GM wants handed to them. This is a prime candidate for an interactive generator on the site, alongside the character builder.
- **The original anticipated this.** [7.0]'s designer's notes deliberately kept the system "dumb" — explicitly so a GM could *plug it into a computer without having to add any algorithms* — and note the whole thing, down to rough planetary maps, could be machine-generated. So automating it isn't a departure from the 1986 design; it's the thing it was shaped for and couldn't have in 1986.
- **What to keep from the pruning:** the *output* still has to be skimmable. Automate the grind, not the reading — a GM wants a paragraph of history and a few hooks, not a 40-line audit trail (though "show the working" behind a toggle is cheap and nice).

## Reading the 1986 source: derive, don't guess (2026-08)
- **The 1986 playtesters were maths / comp-sci / physics / economics people**, and the text was proofread on top of that. So the rules are **internally consistent** — which makes a mangled formula *recoverable by derivation* rather than a coin-flip. Use this when OCR wrecks a formula: reconstruct it, then check it against the physics/arithmetic and against the same formula where it appears elsewhere in the book.
  - Worked: `96√(s/a)` travel-time constant — falls out of 2√(1.5×10¹¹·s/5a).
  - Worked: "ten minutes (`SOO` seconds…)" → **600** — confirmed twice over by "ten minutes" and "200 turns of ground combat" × 3s.
  - Worked: misjump software recovery `(5+D5)/(TL−5)` minutes — **verified**, not a guess: the chapter says only **TL7+** ships can carry interstellar drives, so the denominator is always ≥2 (no singularity), recovery falls monotonically with TL (TL7 3–5 min → TL9 1.5–2.5 min), and `D5` is a defined ForeSight die (D10 halved, round up).
- Corollary: where a reconstruction *can't* be made consistent, that's a signal the reading is wrong — leave it verbatim and flag it rather than shipping a plausible-looking number.

## Fixed: awareness was a stat, and it should have been a contest (2026-10, Tonio)

**The bug.** The Initiative one-pager said *"Need a number for awareness? It's about ½ (Perception + Stealth)."* Tonio: *"that formula makes zero sense."* It doesn't, twice over: it averages an **attribute** with a **skill**, and it averages **your own** stealth into how well you notice **other people**. The second error is the instructive one — it treats awareness as a property you carry rather than an outcome you win.

**Tonio also half-remembered the real rule** — *"a table or rule which for general encounters compared each side's perception and stealth QRs (assume QR7 if a given side just isn't being stealthy) and produced an awareness level … and also encounter ranges based on terrain closure … Or maybe I'm imagining this."* Not imagining it. It is **ForeSight 1986 §3.10 Resolving Wilderness Encounters**, p.37, and it is more precise than the recollection: the QR7-for-not-trying detail is the only part that wasn't printed, and it follows from the procedure.

**The 1986 procedure, verbatim in structure.** Each side rolls Scan on the *best* SC in the group and Stealth on the *worst*, sums the two QRs (low is good), **−4** if attempting an ambush and **−2** if proceeding cautiously (half speed). Then compare sums: **4+ lower = surprise** (and an attempted ambush means the other side walked into it); **3 lower** = surprise at observation range *or* the initiative at contact range; **2 lower** = choose the range *or* take the initiative and leave the range to them; **otherwise** range is random (25% contact / 75% observation). Non-hostile parties read *"startled"* for *"surprised"*.

**What 2026 keeps, and the two changes.**
1. **Scan is gone as a skill** (2026 has Search `(IN+PC)/2` and Stealth `(CO+PC)/2`), and 1986 already told us how to collapse it: §2.2's Stealth note makes active searching *easier* than passive noticing. So the Scan/Search split becomes an **ease factor**, not a skill — which is decided-simplification #11 applied to a pair nobody had noticed was a pair.
2. **The margin maps onto the page's existing five-step spectrum** (Surprised → Startled → Alert → Ready → Lying in wait) instead of introducing new states. Lying in wait is the −4 *input*; Surprised and Startled are the 4+ and 3 *outputs*; 2 is Ready-vs-Alert; 0–1 is both Alert. The spectrum was already right; it just had nothing feeding it.

**Why an opposed roll rather than a derived number, in this repo's terms.** A stat for awareness fails the friction test on *answerable*: there is no countermove, because you cannot do anything about a number on your sheet. A contest has three — move cautiously, prepare a position, pick your ground — and the third is what makes the terrain grid below pay for itself.

**The gap found while transcribing, left as a gap.** 1986's range table runs 0,1,2,3,4,5,8+. But the Terrain Value Chart's reachable values are 0,1,2,3,4,5,6,8 — so **TV 6 (uneven heavy vegetation: ordinary forest on a slope) was undefined in the printed table**, and TV 7 never occurs at all. Per "derive, don't guess" above: not invented, folded into the bottom row, and stated in the Designer's Note on the page.

## Decided: the terrain grid survives; the familiarity-per-square tax does not (2026-10, Tonio)

**Tonio:** *"ForeSight's terrain matrix was a very useful construct for handling things like overland speed in vehicles and encounter distance. Where it became cumbersome was requiring characters to have familiarities in every grid square. The latter should be gone but the grid remains useful."* And then: *"And of course it also was key to planet generation."*

**The grid.** Contour (flat / uneven / broken) × feature (barren / light / medium / heavy vegetation / marsh / ice) → a **Terrain Value** 0–8, with settled ground extending the features rather than replacing them (suburban 0, 1 with real cover; urban 0, 2 built-up). Broken marsh is blocked. Two questions, one number.

**It has three consumers, which is the whole argument for keeping it.** Overland speed and pursuit (Cruise/Max ÷ TV/2, Pur/Man − TV, Redline + TV/2 — the last per the Oct 1987 errata); encounter distance (§3.10's table above); and **planet generation** — §7.1[ii] rolls a contour for every land sub-zone (1–3 flat, 4–8 uneven, 9–10 broken) and §7.1[iii] rolls its feature off a *temperature band × contour* table. One table learned once, read at the planetary scale and at the tactical one.

**This is the strongest argument yet for the design-for-effect province stage** (see `World Generation.md`). The worldgen terrain stage was going to need an output vocabulary invented for it; it doesn't. **Its output vocabulary is the terrain grid**, which means a generated world arrives already carrying the numbers travel, pursuit and encounters consume — no adapter, no second taxonomy. And §7.1[iii]'s modifiers are already **graph-aware**: −2 if no water province shares a side (continental interior, drier), +1 if *only* water provinces share a side (island, wetter), plus planetary hydrographics. The province adjacency graph was feeding the vegetation table in 1986.

**What's dropped, and under which existing decision.** 1986 expected characters to hold a **familiarity per grid square**, so a useful 3×6 matrix became a bookkeeping tax on the character sheet. That goes under **decided simplification #5** — the same decision that deleted the gravity/environment/temperature familiarity tables. Terrain familiarity is now a flagship *example* of long-term familiarity ("knows this jungle"), never a subsystem. Note the shape of the fault, because it recurs: the matrix was never the problem; **requiring a character-sheet entry per cell** was. A construct that indexes the *world* is cheap; the same construct indexing the *characters* multiplies.

**Open.** §7.1[iii]'s Terrain Features table is OCR-scrambled (roll ranges survive, column assignment doesn't) and carries a **VH** (very heavy vegetation) column the Terrain Value Chart lacks. Reconstruct it from the PDF before the worldgen terrain stage consumes it; "derive, don't guess" applies — and note that VH folding to TV 8+ is consistent with the range table's own bottom row.

## Proposed: "modifiers + noun" wants to be its own one-pager (2026-10, Tonio)

**Two parts.** First, a phrasing fix now applied: the Equipment page led with **"Object = noun + adjectives"**, which is backwards from how anyone speaks. Tonio: *"could be better phrased as Object = adjectives ('modifiers') + noun."* It now reads **Object = modifiers + noun**, in the order you say it — *left to right it's a specification; right to left it's a catalog entry, and nobody talks in catalog entries.*

**Second, the larger claim: it isn't an equipment rule at all.** Tonio: *"From Hulking Thug to Light Target Pistol… one rule for quickly describing things that are directly represented in game rules."* The pattern already runs through equipment, vehicles, NPCs/monsters and background factors, and each page currently re-teaches it locally. That's the exact signature of a missing one-pager under "one-pager per concept" — and the concept here is not *objects*, it is **naming as specification**: a phrase at the table that is simultaneously English and a stat block.

**Why it's worth a page rather than a cross-reference.** It is the book's main answer to catalog bloat (a carbine is a *light rifle*; a destrier is a *warhorse*; *cut-down* yields both the sawn-off shotgun and the snub-nose revolver), and it is the only mechanism that makes GM improvisation cost nothing — *"Hulking Thug"* is a complete NPC because both words are rules. Page owes: the grammar (modifier stacking, which modifiers conflict, when a modifier should have been a new noun instead), the shared modifier vocabulary across categories, and the one hard limit — a modifier must have a **defined game effect**, or it's colour and belongs in the description.

**Filed, not written** — a new one-pager changes the book's spine, so it waits on Tonio's call on placement (Core, next to [Scores], vs. opening the back half ahead of Equipment).

## Decided: a melee weapon's DC is a modifier to UCDC, and weapons differ by parry/nP/price rather than by damage (2026-11, Tonio)

**The call.** *"Weapons like Mace should be UCDC + a modifier. But yes a Mace should be lower damage than a sword but more penetrating (so e.g. 5M 2P). Bear in mind that a weapon that is fundamentally a lump wielded with muscle and leverage is going to be pretty similar to any other. I'd suggest a sword is better for parrying than a mace and also typically more expensive."*

**Structure.** A ranged weapon keeps an **absolute** DC — a 9mm does what a 9mm does whoever squeezes the trigger. A melee weapon lists a **modifier to the wielder's Unarmed Combat Damage Class**: `Melee DC = UCDC + n`. This restores 1986 §4 again (*"A modifier (of the form ±n) is added to the user's Unarmed Combat Damage Class to give its DC"*), and it brings the 1986 UCDC table back with it — ST 1–5 → 0, 6–8 → 1, 9–12 → 2, 13–14 → 3, 15–16 → 4, 17–18 → 5, and `ST ÷ 2 − 4` from 12 up. That also closes one of the missing-content holes (board #4267): the paper sheet printed an "Unarmed DC" blank with no formula anywhere to fill it from.

**Calibration.** The anchors survive the change intact: the 1986 table puts a very strong person (ST 15–16) at UCDC 4, which *is* the published DC-4 anchor, and an ordinary person at 2, which is what the Fist entry already said they land. Melee modifiers were set so a UCDC-2 wielder reproduces the numbers Tonio gave — sword `+4 M` → DC 6, mace `+3 M 2P` → DC 5 with 2P.

**The narrow band is the point.** Modifiers run **+0 (fist) to +5 (greatsword)**, which is a tighter spread than the old absolute DCs (4–8) and means Strength is now roughly half of what a melee blow delivers. A table that separated a mace from a sword by *damage* would be claiming a mace hits a different **amount** rather than hitting **differently**. So the differentiation moved onto the axes that were already there or nearly there:

| | nP | Parry | Price |
|:--|:--:|:--:|:--:|
| Quarterstaff `+2 M` | — | **+2** | 5 |
| Sword `+4 M` | — | **+1** | 60 |
| Spear `+4 M 2P` | 2 | +1 | 20 |
| Axe `+4 M 1P` | 1 | **−1** | 30 |
| Mace / Club `+3 M 2P` | 2 | 0 | 25 |
| Knife `+1 M 1P` | 1 | 0 | 5 |

**Parry is a new field**, distinct from the attack **PM**. The axe's −1 was already asserted in its own description ("harder to recover for a parry than a sword") with no number behind it. Staff at +2 is the deliberate oddity — cheapest real weapon, worst damage, best defence — and it is why a monk with a stick is a real build rather than a flavour choice.

### Refinement the same day: the sword is the benchmark, and everything else wins exactly one column

*"In general the sword represents the best melee weapon technology could provide for about 2000 years. So it should be as good or better than other melee weapons except for specific use cases (e.g. reach in the case of a pike or halberd etc, penetration in the case of a military pick or warhammer, cheaper in the case of a mace or club). Some weapons seem to have been more intended for shock value / chaos (e.g. flail). I recall one book on swords suggesting the reason they're so common is that people tried them and then put them on display."*

This is a **dominance rule**, which is a much stronger constraint than "narrow band", and the first pass failed it: the Spear came out at `+4 M 2P` with a `+1` parry for a third of the price, which dominates the sword on three axes at once, and the Axe matched the sword's DC *and* carried 1P. Corrected so that no melee weapon beats the sword outright and each one wins a single named column:

| | wins | pays |
|:--|:--|:--|
| Spear `+3 M 2P` parry 0, Reach, 20 | reach (and nP, since a point is most of what it is) | a point of DC, and the parry |
| Axe `+4 M` parry −1, 30 | price at a sword's force | the only parry penalty in the list |
| Mace / Club `+3 M 1P` parry 0, 15 | price, flatly | softness, and the parry |
| Quarterstaff `+2 M` parry +2, 5 | the best parry in the game, for nothing | the worst damage of any real weapon |
| Greatsword `+5 M` parry +1, Reach, 120 | a point of DC and reach | both hands (so no shield) and 2× price |
| **Sword `+4 M` parry +1, 60** | **— the baseline** | **—** |

Penetration moved off the Axe in the process: **nP is the military pick's and warhammer's niche**, so those are built as *a mace traded down a point of DC for 2–3P*. Likewise a **pike** is a *long* spear and a **halberd** a *bladed* one — adjectives on the existing nouns, per the "modifiers + noun" doctrine (#3550), not new rows. The **flail** is the interesting case because its real output isn't damage at all: it is priced as *an attack the defender parries at a penalty*, which is how "shock value / chaos" becomes a number without inventing a mechanic.

The display anecdote is recorded on the Weapons page as a designer's note, with the answer that it doesn't undercut the rule: what people chose to hang on a wall for two millennia is a fair proxy for what they thought was best, and the list now makes every alternative earn its row by beating the sword **somewhere specific** rather than generally.

**Open calibration conflict, flagged not resolved.** The 1986 UCDC table is built around a distribution where **9–12 is the middle** of the human range, but 2026's Creating Characters says *"most people sit around 7 or 8; a 10 is the person everyone agrees is remarkable."* Taken together, most 2026 people have UCDC 1, not 2, and every melee DC above drops by one for the ordinary wielder. This is exactly the case CLAUDE.md's source-hierarchy caveat describes — an untested 2026 intention meeting 1986's table — so it is a calibration item for the playtest, not something to quietly pick. The pages currently print the 1986 table as-is.

## Decided: one chaining number, `5 − QR`, and **PM** goes back to meaning only an object's Performance Modifier (2026-11, Tonio)

**The call.** *"4265 should probably be resolved as 5-QR."* The system had two numbers for carrying a result forward — `PM = 4 − QR` (Quality Ratings, The One Rule) and `Build = +(5 − QR)` (The One Rule, Opposed Resolution, Fire Combat, Melee Combat) — and *a forged document you later present* was printed as the worked example under **both**, worth +3 on one page and +4 on the other. Quality Ratings even noticed, and punted to a "see note" that did not exist.

**It deletes a term rather than changing a number.** `PM` was already taken: `equipment.md` defines **PM = Performance Modifier**, the ease-factor bonus for using an object as intended, *"Some objects carry several labeled PMs (a melee weapon has Attack, Parry, Damage)"* — which is also 1986's usage (§4: *"PM: Performance Modifier: used as a modifier whenever the weapon is used (properly) in a Fire action"*) and, as of today, exactly where the new **Parry** field lives. So the resolution isn't "PM is now 5 − QR", it is:

- **There is one chaining number: `5 − QR`.** QR1 +4, QR2 +3, QR3 +2, QR4 +1, QR7 −2, QR10 −5. Named **Carry** where it is a thing handed on, **Build** where it is momentum, **the blocking table** where melee makes it a lookup — all the same arithmetic.
- **A made object keeps its `5 − QR` as its PM**, which is the field objects already have. The chain produces a number; the object stores it.
- **PM no longer means anything derived from a QR.** One name, one meaning.

**Why +1 at QR4 rather than +0 is the better end of the argument.** The old PM gave a marginal success *nothing*, which says a job that came in late and rough leaves the next person no better off than no job at all — and that is false, both at a table and in life. Build's own text had this right all along: *"Even a marginal success (QR4) leaves the next person a little something to stand on."* It also keeps the stated reason the scale is numbered 1-2-3-4-7-10, which exists to make `5 − QR` come out right.

**Third time this week the fix was to delete a mechanism rather than reconcile two.** A type letter standing in for penetration; a severity modifier standing in for the wound track; now a second chaining number standing in for the first. *A system with one resolution rule should be suspicious of any mechanic that re-implements something it already has.*

**Precedent, and it points the same way.** Aim was briefly put on `4 − QR` to match PM, and that was reversed with the general lesson **"when a modifier is mis-framed, fix the baseline, not the modifier"** — the aimed-attack skills took BEF 4 instead. Today's call finishes that job from the other end.

## Decided: Pain Resistance gets no severity rule of its own (2026-11, Tonio)

**The call.** *"The rule for PR is simply that it gets modified by your wound level (and exhaustion et al) like anything else."*

**What this replaces.** The analysis of the undefined result bands (#4264) had exposed a real hole — at BEF 7 a competent character almost never *fails* an attribute check, and the QR mix within a success is nearly Score-invariant, so there was nowhere for toughness to live — and the proposed fix was a bespoke modifier: Pain Resistance at −1 EF per wound level **the hit inflicted**. That was redundant, and the reason is the order of operations: **damage is applied before the roll**, so the hit that just landed is already in your wound level, and the universal −(level) penalty produces the entire escalation curve by itself.

**And the universal rule is strictly better than the bespoke one**, because it remembers the *other* hits too. The bespoke version read only the current blow; the real rule reads cumulative injury and the exhaustion tracks at the same time. A WP 10 character takes a 2-level hit (EF 5, SC 50), then another (now Incapacitated 4, EF 3, SC 30), and if he is also three deep in fatigue he is rolling SC 5 — which is what being shot twice while exhausted ought to feel like, and nothing had to be written to make it happen.

**General principle worth stating once:** *a system with one resolution rule should be suspicious of any mechanic that re-implements a penalty it already has.* Both of this week's near-misses were that shape — a type letter standing in for penetration, and a severity modifier standing in for the wound track.

### And the bands, settled the same evening

Named once in Quality Ratings so three rules can cite them instead of each re-describing good/ordinary/poor: **solid QR1–3 · marginal QR4 · poor QR7 · bad QR10**. Pain Resistance reads them as shrug / **Shaken** / **Stunned** / unconscious; getting exhausted as fine / +1 / +1 / worse; the gather roll as free / costs a level / doesn't come / fizzle-and-a-level. All three have the same shape — you got it, you got it at a price, you didn't, you made it worse.

The arithmetic makes **Stunned the most likely outcome of any real hit on an ordinary person (WP 7–8)** and a far rarer one for a PC at WP 10+ (1% on a no-wound hit at WP 15). I had flagged that as possibly too brutal. Tonio's correction: *"Consider that a stun hit is quite something. It's not enough to cause cumulative damage but consider the impact of say being 'hit in the funny bone' or taking a gut punch."* — so the severity is the point, not an overshoot. A gut punch does fold an average person, and the asymmetry between the mook and the PC is why one competent gunman beats five thugs.

**Then the floor itself got a definition, which is the better half of the idea.** *"If a blow wouldn't stun an ordinary person, it's no effect at all in this framing."* So the ¼-level line is not a rounding artefact — it is **the threshold of a blow that registers**, calibrated at exactly the hit that would stun an ordinary person, and **below it there is no wound, no roll and nothing owed in narration**. The damage scale has two thresholds and no third: *registers*, and *leaves a mark*.

**And the calibration checks out against hit points**, which is worth recording because most playtesters will arrive carrying them. *"A mid level D&D character might have 30hp. A wound level is 6 points of damage. So a 'stun' in these terms might be 1-3 points of damage. A stab wound. (People regularly survive tens or dozens of stab wounds.)"* At 6 points to the level the whole 0–6 track comes to ≈36 — the same person — and the sub-wound band prices out at 1–3, which is **a stab wound**: the most common serious injury there is, not a scratch the rules are being coy about. The claim ForeSight is making is that **a stab's real cost was never the hit points**; it was the next few seconds, which is precisely what a stun check takes. Run it the other way and the anchors hold — a 9mm at QR3 is ≈12 points, a 7.62 centre-mass at QR1 is ≈30, the entire mid-level character in one round from one round. The difference between having an hp pool and not having one isn't the size of the numbers: it is **a 1-point hit that can cost you the fight** and a 30-point hit that doesn't need a second one.

That also retro-justifies the ¼ number, which had been arbitrary, and it hands armour a job the rules had never quite stated. A QR4 does `0.25 × DC × ½`, which reaches ¼ at **DC 2**, so any real weapon clears the floor unaided — meaning the no-effect band is produced almost entirely by **Protection eating DC**. A gambeson's `M1` against an ordinary person's `+0 M` fist is the canonical case: the punch lands and nothing about it registers. Armour's payoff is not surviving the blow; it is the blow never arriving.

## Decided: a bare attribute rolls at BEF 7 (2026-11, Tonio)

**The call.** `SC = Score × EF`, and for a bare attribute roll the EF had never been printed — so Pain Resistance, exhaustion, convalescence, stun recovery, poison and disease all had no Success Chance at all. **Attributes are BEF 7.** Skills stay at 5, the aimed-attack skills at 4.

**Why higher than a skill, rather than the same.** A skill's BEF prices *a standard application of a craft* — the lock a locksmith meets on a Tuesday. An attribute check is not that kind of thing: it is the body or the mind doing what it does all day, with no training in between, and the base case has to be that an ordinary person usually copes. So the two numbers are measuring different quantities and there was never a reason for them to match.

**It calibrates well against the printed human range.** Attributes run 3–16, most people sit at 7 or 8, and a 10 is the person everyone agrees is remarkable (see Creating Characters). BEF 7 therefore puts an ordinary Pain Resistance or exhaustion check at **SC 49–56** — near a coin-flip, which is the right shape for "getting shot rattles most people" — and the remarkable WP 10 at **70**. BEF 5 would have given the ordinary person 35–40, which reads as a game where average humans crumple.

**Rejected alternative, from an earlier edition: doubling the attribute instead.** *"One edition of ForeSight gave attributes 'scores' of double their value so that an Attribute of 13 became 26 -> 20+2 and BEFs of 5, which sharpened the one highly effective gunman beats five framing. But on the whole I didn't like the ubermensch vibe it created."* (Not 1986 — its PCS guidance, *"a PCS of 10 is not particularly good; PCS-15 is okay; PCS-20 is pretty good; and PCS-25 or better represents expertise"*, is today's Score scale unchanged.)

The instinct was right, and the arithmetic says so more strongly than the vibe does. Doubling feeds attributes into the **surplus-over-20** rule, and that rule converts Score into **ease factor** — which is not more success, it is **immunity to penalties**:

| attr | doubled: Score × EF = SC | …after a −3 EF | today: SC | …after a −3 EF |
|---:|---:|---:|---:|---:|
| 7 | 14 × 5 = 70 | 28 | 49 | 28 |
| 10 | 20 × 5 = 100 | 40 | 70 | 40 |
| 13 | 20+2 × 7 = 140 | 80 | 91 | 52 |
| 16 | 20+4 × 9 = 180 | **120** | 112 | 64 |

Below an attribute of 12 the two schemes are *identical* in penalty absorption, because no surplus has accrued yet. Above it they diverge violently: the doubled 16 absorbs a −3 for wounds and exhaustion and is **still automatic**, where today's is at 64 and in real trouble. That is the ubermensch arriving as arithmetic rather than as a decision — the gifted lose the ability to struggle, which fails the house rule that **every path needs its own friction**.

**And the sharpening it was built for was an illusion.** Doubling lifts the *ordinary* person too — an attribute of 7 goes from SC 49 to 70, which cuts their chance of being stunned by a registering hit from **45% to 27%**. So it widened the expert/mook gap by *removing the expert from the game*, where single values at BEF 7 widen it by *leaving the mook fragile*: **45% stunned against 1%**. The one-gunman-beats-five effect is therefore **stronger** under the scheme that doesn't double, and it lives in the QR band distribution rather than in penalty immunity — which is the right place for it, because the expert still has something to lose.

**The consequence that matters more than the number.** At an attribute of **15** the product is already past 100, so for the gifted the pass/fail axis of an attribute check all but vanishes and only the **QR** still varies: SC 105 still splits into QR1 at ≤10, QR2 at ≤26, QR3 at ≤52, QR4 above. This makes the open question on the **QR result bands** (board #4264) load-bearing rather than cosmetic — with BEF 7, the bands *are* the stun mechanic, the exhaustion mechanic and the gather mechanic. They cannot stay undefined.

## Decided: the damage-type letters are physics, and penetration is a separate axis (2026-11, Tonio)

**The call.** `M` is **melee** — slow, heavy, high-momentum: blades, clubs, fists, arrows, bolts. `I` is **impact** — fast-moving projectiles: bullets, fragments, micro-rockets. `B` is **beam**. `S` (stun) reads the target's `I` protection. *"A mace should be 6M. I is for fast moving projectiles like bullets. If you're arguing it should be more penetrating that's what the nP suffix is for."*

**What was wrong.** The 2026 equipment tables had drifted to reading `M` as *cutting* and `I` as *crushing*, with `B` picking up *burning/ballistic*. That produced three incompatible readings across three places a GM looks mid-fight: `damage.md` said M melee / I bullets / B lasers, `weapons.md` said mechanical-cutting / impact-crushing / burning-ballistic, and the data followed `weapons.md` — so every firearm was tagged `B`, a mace was `I`, and a Ballistic Vest's `B3` meant *beam* protection on one page and *bullet* protection on the next. Mail's `M3 I1` was two numbers spent on one idea (edges vs blows), which is also why riot gear came out backwards: `I4 M2`, i.e. rated chiefly against the bullets it is worst at.

**Why this version is right, beyond being decidable.** It is the original. 1986 §4: *"If suffixed by a 'B' then the target is protected by the Beam ratings … if the suffix is an 'I', or an 'S' use the Impact ratings; and if there is no suffix, use the Melee ratings"* — three armour columns, Melee / Impact / Beam, and stun folded into Impact. The cutting/crushing reading was a 2026 regression, not a 2004 intention, so there is no edition conflict to adjudicate.

**What it costs, and the countermove.** Cut-versus-crush stops being expressible as a *type*. Mail no longer turns a sword better than a mace. That distinction moves onto the two axes that already existed: **DC** (how much force arrives) and **nP** (whether the weapon defeats armour rather than overwhelming it) — so a war pick is a modest DC with a fat `nP`, and a maul is a fat DC with none. This is the right trade because a type letter is a *lookup* the GM pays for on every hit, while DC and nP are numbers already on the weapon's line.

**Consequence, settled the same day.** With the mace at `6 M` it was arithmetically identical to the Sword, which prompted the next decision below: melee weapons became UCDC modifiers and the mace went to `+3 M 2P` against the sword's `+4 M`, with the sword taking the parry bonus and the higher price.

**Also settled by the same stroke:** `nP` always carries a number (a bare `P` had no value to subtract), and a type an armour has **no number for is no protection at all**, which is what makes a gambeson useless against a rifle without a rule saying so.

## Decided: Protection comes off the DC, Absorb comes off the damage (2026-11, Tonio)

**The call.** *"nP reduces the number value of armor protection, A absorbs actual damage (A is VERY strong protection)."* And, precisely: *"A turns 2 wound levels into 1, 1 into a PR check, and a PR check to nothing."*

So the order of operations is settled end to end:

> **Protection for the type, less the weapon's `nP`, comes off the DC → `Yield × DC × ½` → the result steps down `A` notches.**

And the ladder it steps down is the one the quarter-level floor had already built, with its extra rung below a wound: *… 3 levels → 2 levels → 1 level → **a stun check only** → **nothing at all***.

**What was wrong.** Absorb had three live definitions and no two agreed. `damage.md` made it a **flag** worth a flat *one point of damage*; `armor.md` made it a **variable** that soaked *piercing attacks specifically*; `armor.json` carried **1–5** with no unit and no trigger. The Ballistic Vest's own description — *"Absorbs (A); doesn't stop penetrators (P)"* — contradicted `armor.md` outright, which had A as precisely the answer to P. And the unit was load-bearing rather than cosmetic: since `damage = Yield × DC × ½`, a point of DC is worth at most half a wound level and a point of *damage* is a whole one, so the same `absorb: 5` meant two things a factor of two or more apart.

**Why this version is right.** It gives Absorb a job no other number does. Protection is a *DC of defence*, and the formula multiplies what survives it by the Yield — so **Protection is diluted by a good roll**, which is why a brilliant hit against heavy Protection still does something. Absorb is subtracted from the *result*, so the roll cannot touch it, and neither can `nP`. The two defences therefore have two different counters, which is what makes the arms race a real one: **Protection is beaten by penetration; Absorb is beaten only by the size of the blow.** A sword on mail is a stun check, a military pick on the same mail draws blood — and nothing tricks a hard shell, a sniper round simply gets through Combat Armour where a 7.62 does not.

**What it does to the game, stated plainly.** Since a QR4 does a quarter of the damage and **half of all successes are QR4**, any Absorb at all voids a marginal hit. That is the headline, and it is a better description of armour than the old one: *armour's job is not to shrink your wounds, it is to decide which blows happened.* Which is also why Absorb is the mark of a **rigid** shell — padding and leather *turn* a blow, plate and rifle plates *refuse part of it*.

**Consequence: the `absorb` column had to be recalibrated, and was.** The old 1–5 values were set when A meant a flag worth one point, so reading them as notches made plate invulnerable to every melee weapon in the book at every QR — a bug produced by reinterpreting old numbers, not by the new rule. The column is now **soft armour 0, rigid armour 1+**: Padded 0, Leather 0, Mail 1, Plate 2, Ballistic Vest 1, Tactical 2, Riot Gear 2, Combat 3, Powered 4. What that buys, at QR1 / QR3 / QR4 (`—` = nothing, `PR` = a stun check and no wound):

| | Mail `M3 A1` | Plate `M4 I1 A2` | Vest `M2 I3 A1` | Tactical `M3 I4 A2` | Combat `M4 I4 B5 A3` |
|:--|:--:|:--:|:--:|:--:|:--:|
| Sword, ST 15 | 1 / PR / — | PR / — / — | 2 / PR / — | PR / — / — | — / — / — |
| War pick, ST 15 `+3 M 3P` | 2 / PR / — | 1 / — / — | 2 / PR / — | 1 / — / — | PR / — / — |
| 9mm `8 I` | 3 / 1 / PR | 1 / — / — | 1 / PR / — | PR / — / — | — / — / — |
| 7.62 `11 I` | 4 / 1 / PR | 3 / PR / — | 3 / 1 / PR | 1 / — / — | PR / — / — |
| Sniper `12 I 3P` | 5 / 2 / PR | 4 / 1 / — | 5 / 2 / PR | 3 / PR / — | 2 / — / — |

Each row reads the way the thing is supposed to: plate is not killed with a sword but is killed with a crossbow or a pick, the vest is the difference between a wound and a funeral against a pistol and nothing much against a rifle, tactical plates do for a 7.62 what the vest does for a 9mm, and the pick — which beats Protection and not Absorb — is worth carrying exactly where armour is thick rather than rigid.

**Plate being sword-proof is the answer, not a side effect (2026-11-27, Tonio).** An earlier draft of this section filed Plate's `A2` as a number to distrust, on the grounds that a near-invulnerable knight might play badly. That was the house blind spot doing its usual work — *"every game does it this way" is a bug report, not a defence* — and the correction is worth recording with its evidence. In the AC model a swing is full damage or nothing, so a man in plate facing a crowd dies by **attrition**: roll often enough and the small chance gets through, at full value, repeatedly. History is the other way round. Spanish companies in plate and mail fought enormous forces armed with stone and obsidian, killed on the scale of hundreds, and took **negligible** casualties — not by dodging, but because steel was not penetrable by what was being swung at it. The ladder reproduces that exactly: the swarm's blows fall off its bottom rung and **nothing happens**, however many land. It is also the same asymmetry the whole game exists to produce — one highly effective person against five ordinary ones — arriving through equipment rather than Score.

And it is not invulnerability, because those companies *did* lose men: to exhaustion, to being unhorsed and cut off, to missiles finding gaps, to being dragged down and taken alive. Every one of those is already a rule — the exhaustion track (and a suit's weight is part of a long mêlée's magnitude), the called shot at an up-front EF penalty for a gap the armour doesn't cover, the clinch, and the right tool (penetration beats Protection, a big DC beats Absorb). So the design claim is the strong one: **armour's job is to remove damage as the axis of the fight**, and the fight is then won on the other axes. Armour that merely took the edge off each blow would be a tax on the attacker's arithmetic; armour that makes the blows irrelevant forces a *change of question*, which is what friction is supposed to cost. Written up for players in [Armor](/armor/) → "How you beat a man in armor". **Riot Gear's `A2` is the same claim with a modern badge** and stands for the same reason — a full shell really is very nearly immune to batons and thrown bottles, which is why police wear it.

**What to actually watch at the table (board #4299).** Not `A`. Whether those countermoves are *reachable* — if a GM running a swarm against a plated PC can't readily find exhaustion, the gap shot and the clinch on the page, the fight stalls where it ought to turn, and the lever is those rules' visibility, not the absorb column.

## Decided: armour is bought in four currencies, and a helmet has a hole in it (2026-11, Tonio)

**The call.** *"Note that armor pieces have downsides like weight, negative modifiers for perception and coordination-related tasks. Helmets typically have a probability of not protecting (the open face, the eye slot, uncovered neck)."* And: *"Plate armor is heavy and cumbersome and expensive — by the 18th century a lot of plate armor only protected the chest front, or even just the neck and upper chest. Everything is a tradeoff."*

This is the counterweight the previous two decisions needed. Absorb makes good armour genuinely able to make blows not have happened; this prices that, and the price is paid in **four separate currencies**, not one:

| Currency | What it costs |
|---|---|
| **Coverage** | the hit-location roll finds whatever the armour isn't over |
| **Weight** | the suit is part of the magnitude of every exhaustion check made in it |
| **Penalty** | −CO is finesse; **−PC is awareness**, which is somebody else's ambush |
| **Price** | and a Technology Level that can make *and repair* it |

**The helmet's Gap.** A helmet you can see and breathe in has a hole in it, so a helmet carries **Gn**: on a head hit, roll D10, and on **n or less the helmet was not there** — only the skull's natural 1. Open-faced `G5`, visored `G2`, sealed `G0`. This is cheap at the table (one D10, on the 10% of hits that land on the head, only against a helmeted target) and it uses an idiom the hit-location table already had.

**And it is the random twin of the called shot**, which is why it adds a probability without adding a subsystem: paying the up-front ease-factor penalty to aim for the eye slot **buys** the gap instead of hoping for it, and then you don't roll — the success already is the called hit, per *never penalize the same choice twice*. One rule, two prices: hope, or pay.

**Coverage got data, because history is the argument.** Nobody in the eighteenth century decided to be worse protected. They decided that twenty kilos to cover the places you are unlikely to be shot was a bad deal, and bought the three hits in ten that matter most for a third of the money and none of the penalty. So the table gained **Breastplate / Cuirass** (`M4 I1 A2`, chest only, 7 kg, no penalty, 400) with *three-quarter* and *gorget* as its adjectives, and a **Helmet** row (`M3 A1 G5`, 2 kg, −1 PC, 100) — which is also the best value in the book, because the head is the worst place to be hit and nobody is born with a skull worth `M4`. Full plate's own description now owns its cost and points at the cuirass as where it ends up.

**The hoplite, and what the hit-location roll is actually paying for (2026-11-27, Tonio).** *"If you look at the hit location rules this is around the observation that Greek soldiers often fought with plate greaves, bracers, a helmet, and a large shield. The last provided very good passive and active protection against trunk hits."* This is the case that justifies the die. Greek line infantry armoured **everything but the trunk** in metal and handed the trunk — the five-in-ten target, and the expensive one to cover in bronze — to a shield, which protects passively *and* parries *and* can be pointed at whichever threat is worst. Nothing else in the equipment list does two jobs.

Priced out in our own numbers: Helmet (`M3 A1 G5`, 2 kg, 100) + Greaves & Bracers (`M4 I1 A2 G4`, 3 kg, 200) + large Shield (`M4 I1 A2 G4` over the trunk, `+1` Parry, 7 kg, 80) = **12 kg and 380**, against full plate's 20 kg, 1500 and a point of Coordination, for most of the protection. **Full plate is the best answer; the hoplite kit is the right answer** — and the difference between those two sentences is money, which is the four-currency model doing exactly what it is for.

Three things this added to the rules:
- **Greaves & Bracers** are now a row. The limbs are four hits in ten, rigid plate on them is nearly weightless and a tenth of a suit's price, and it is the best protection-per-coin on the table — which is why every ancient army that could afford metal at all put it there first.
- **The Shield got real passive ratings** (`M4 I1 A2 G4` over the trunk) instead of being a parry bonus wearing the Protection column's clothes, plus a `parry` field of its own. And it covers **as positioned**, so it is worth nothing against an attacker its bearer isn't facing — which makes flanking a shielded opponent remove half his defence in one move, and gives the melee page's manoeuvre rules something concrete to buy.
- **`Gap` generalised from helmets to any partial piece.** It was always the same idea — greaves are not thighs, bracers are not shoulders, a shield is only where you point it — so the rule now reads "on a hit to a location it covers, roll D10; on `n` or less the piece wasn't in the way." The helmet is just its loudest case.

**And this is the honest answer to "is hit location worth a die roll?"** Without it, coverage cannot be priced, and every historical choice above collapses into a single armour number that can express none of them.

**The empirical check: armour's hundred-year gap (2026-11-27, Tonio).** The strongest evidence that these are the right four currencies is that they **predict armour's disappearance and its return**, which no simpler model does. Armour was not superseded; it was absent for roughly a century, c. 1780–1900, because firearms beat anything a person could wear and still march. The American Civil War fielded no uniform helmet; the Crimea managed a few truncated cuirasses. Then the First World War met **shell fragments** — not bullets: far more numerous, far lower energy, and stopped by a steel hat — and the helmet came back within two years of the shock, followed by soft armour and plate carriers as materials allowed. We are still in that recovery.

Three consequences for this game, all of them cheap:
- **The table's TL4 hole is a statement, not an omission.** Plate is TL3 and the ballistic vest TL5; a GM running 1863 should read the gap as the answer. Said so on the Armor page.
- **The helmet's return is an `I` story, which our own damage types already tell.** A steel field helmet (TL 4¼, `M3 I2 A1 G4`) does not stop a 7.62 and does cut fragment wounds roughly in half — exactly what the ratings produce, with no special case. That the type letters predict *which piece of armour comes back first* is a good sign they are carved along the real joint.
- **Armour's presence in a setting is computable**, not a genre convention. Ask what the local weapons, materials and money make worth carrying, and the four currencies answer it. [Technology Levels](/technology-levels/) now uses armour as its worked example of a thread that goes **backwards**, which is that page's own thesis — threads, not ladders — finally given a case where the direction reverses.

**Why this matters beyond realism.** It turns "wear the best armour you can afford" into an actual decision — the thing the melee page already complains D&D lost, where position is abstracted away and the rational play is to encase yourself and stand still. Protection you can only buy by trading away awareness, stamina, dexterity and coverage is a choice; protection you buy with money alone is a shopping list. And it hands the GM four levers against an armoured opponent that aren't damage, which is exactly where the previous decision said the fight has to be won.

## Decided: AP becomes a family of quirks (2026-08, Tonio)

> **Applied 2026-08.** AP is gone from the attribute block; the replacement formulas landed (`Charm (IN+PC)/2`, `Confidence IN`, `Perform (IN+PC)/2`, all with BEF cut 5 → 3). The convergence this section worried about *did* happen and was accepted deliberately: Charm and Perform share a formula and are separated by what they move — Charm moves how people feel, Confidence moves what they will do. The Appearance quirk family that has to carry the specificity is **not yet written** (board #2904).
**A linear 3–16 attribute is the wrong shape for looks.** "Attractive" isn't one axis — it's *striking*, *imposing*, *trustworthy-faced*, *forgettable*, *distinctive*, *scarred*, each helping and hurting different things. And the effect is audience-dependent: it matters whether this crowd is oriented toward you at all. A quirk family says "imposing — better at intimidation, worse at blending in"; a single number can't.

This is the **second prong** of the attribute test in action (see below): the Design Document defends AP on *independence* grounds — looks correlate with nothing else — and that defence still holds. But independence is necessary and **not sufficient**; AP also has to discriminate between characters *and* apply uniformly enough to be a scale. It fails the second. **Supersedes the AP paragraph in the Coordination note**, which should be updated to say why independence alone didn't save it.

**⚠ Consequence — three formulas lose their driver, and they may converge.** AP currently drives:

| Skill | Formula | covers |
|---|---|---|
| Charm | `(AP+PC)/2` | likeability, persuasion, seduction, leadership |
| Confidence | `(AP+IN)/2` | composure, bluffing, lying, intimidation |
| Perform | `(PC+AP)/2` | music, acting, oratory |

If AP is simply dropped, the obvious replacements make all three some blend of **PC and IN** — i.e. **three social skills with identical formulas**, differentiated only by level. That may be acceptable (they are genuinely different skills), but it's worth choosing deliberately rather than arriving at it. Options: single-attribute formulas (Charm = PC, Confidence = IN, Perform = PC), or deliberately different blends, with the AP-family quirks supplying the situational modifier on top.
- ~~Decide the three replacement formulas~~ — done; and attributes went further, to **5**: ST CO IN PC WP.

## Resolved: did EN and AP earn their columns? (2026-08, Brett Evill + Tonio)

> **Resolved 2026-08: no — and the argument below is why, including the parts that cut against the cut.** Attributes are now **five** (ST CO IN PC WP): EN's rolls went to **WP**, its physiological robustness to **ST**, and both EN and AP became **quirk families**. Kept in full because the reasoning is load-bearing in three places. (1) The **two kinds of attribute load** — formula vs direct — is a permanent correction to how we measure an attribute's weight, and it is what makes `Melee = (ST+CO)/2` fine as written. (2) The **visibility hypothesis** is the best idea here and it *survives* the decision: players optimise what the build screen shows them, so an attribute that only pays off in play looks worthless at design time. That is a presentation finding, it generalises past attributes to quirks and derived effects, and the builder task it implies is still open. (3) Brett's specific objection — *an attribute that drives no skills gets ignored* — is **still unanswered for WP**, which drives zero skill formulas by design. Decided items below are struck; the live ones were filed to the board.
**The critique:** character designs don't tend to differ in EN and WP, and an attribute that drives no skills gets ignored by players. Proposal: reduce EN and AP to **quirks giving situational modifiers** — AP because attraction is audience-dependent anyway, EN because it's really just an EF modifier on avoiding exhaustion.

**Measured load** (skills.json, 20 skills; core = damage/exhaustion/scores/initiative):

| Attr | Skills driven | Core refs |
|---|--:|--:|
| PC | **14** | — |
| CO | 13 | — |
| IN | 6 | — |
| AP | 3 | 1 |
| ST | 2 | — |
| WP | **0** | 9 |
| EN | **0** | 10 |

*(Updated after the 2026-08 rebalance below. Originally: CO 14, IN 4, WP 1.)*

**Three findings the numbers force:**
1. **EN drives zero skills** — the critique is empirically correct.
2. **But WP drives exactly one.** EN and WP have the *same profile*: no skill load, carried entirely by core-rules load. This is **not** a close call between them — on this evidence they stand or fall together, and "drives no skills so players ignore it" condemns both or neither.
3. **AP is the opposite shape** (3 skills, 1 core ref) — genuinely skill-driven, and its effect really is situational (does this audience care?). It's the strongest quirk candidate of the three.

**⚠ Correction: skill-formula count is a poor proxy for attribute load.** The table above measures *formula load* only, and that distorts every case. **ST** shows 2 skills but also drives **unarmed damage, melee damage and carrying capacity** — its real weight is far above its footprint (which is why Melee at `(ST+CO)/2` is fine as-is: ST is paid twice, once in the Score and again in the damage). **EN and WP** show 0 but gate exhaustion checks, Pain Resistance and willpower rolls. **CO and PC** look dominant partly because formula load is *all* they have.

So there are two kinds of load: **formula load** (appears in a skill Score) and **direct load** (drives damage, capacity, resistance). The critique measures only the first.

**A better hypothesis for why players ignore EN — visibility, not worthlessness.** Formula load is **visible at character-design time**: buy a point of CO and numbers move on the sheet in front of you. Direct load is invisible until play — you don't see EN's value until the night you're still standing. Players optimise what the build screen shows them. If that's the mechanism, the remedy isn't amputation, it's **surfacing derived effects in the builder** — show ST's unarmed damage and carry capacity, EN's exhaustion threshold, WP's resistance, right beside the attribute as you buy it. That's a presentation fix for a problem currently being diagnosed as a rules fix.
- **Test this before deciding:** would a build screen that displays direct load change how testers allocate? Cheap to try, and it discriminates between "EN is worthless" and "EN is invisible".

**The framework gap this exposes.** The Coordination note tests *independence* — is this a separate capability, or a deviation from a correlated default? EN passes that easily (endurance athletes aren't strong; see the worked case). But independence is **necessary and not sufficient**: an attribute must also **discriminate between characters in play**. A capability can be genuinely independent *and* still be better modelled as a quirk, if nearly every character sits at the default. That's the same reasoning that folded Acrobatics — and it needs adding to the test.

**⚠ But check the cause before amputating.** CO and PC drive **14 of 20 skills each**; CO also gates pre-emption. If designs don't differentiate on EN, the likelier cause is that two attributes soak up almost all mechanical relevance and everything else is rounding error. The remedy might be **rebalancing what drives what** (does Melee really key off CO rather than ST+CO? should endurance gate anything a player wants to be *good* at?) rather than deleting attributes that are doing real work in the exhaustion system.
- ~~**First rebalance applied (2026-08, Tonio)**~~ — **Confidence** `(AP+WP)/2` → **`(AP+IN)/2`**, and **Heavy Weapons** `(CO+PC)/2` → **`(IN+PC)/2`** (ranging and observation, not fine motor control). WP is now **deliberately out of every skill formula**, remaining as a *situational modifier* — arguably with stronger effects than it had as a formula term. Net: CO 14→13, IN 4→6, WP 1→0.
- **Consequence to note:** EN and WP now both drive **zero** skills, which is exactly the pair Brett observed designs don't differ on — but now *by design*. They're a distinct category: **core-resolution attributes** (exhaustion checks, Pain Resistance, willpower rolls) that never appear in a skill Score. Whether that category should exist at all, or collapse to quirks, is the live question.
- Also note **Melee is already `(ST+CO)/2`**, so brute-force-vs-elegant already works; ST's problem isn't missing from formulae, it's that it never appears *without* CO.
- **Decide in this order:** (a) is the CO/PC concentration itself the bug? (b) if EN goes, does WP go with it — and if not, why not, given identical profiles? (c) AP as a situational quirk is separable from both and could go first.

### Applied 2026-08/09: the attribute cut, and the combat-tempo changes

> The change log of the session that cut nine attributes to five and reworked combat tempo — kept because each entry records *what the fix was a fix for*, which the rules pages themselves cannot say. The reasoning behind these decisions is written up properly in the sections above (*The five*, *Coordination*, *Story comes from friction*, *the thesis*); this is the audit trail, not the argument. Items still open were filed to the board.

- ~~**AP/EN removal**~~ **DONE 2026-08 — attributes are now five: ST CO IN PC WP** (Tonio: *"ST and CO are power and finesse of body, WP and IN power and finesse of mind, PC the feedback loop"*). EN's rolls → **WP**; poison/disease → **ST**; both supply quirk families. Applied to `character-rules.ts` (ATTRS, ARCH), `background-factors.json` (7 factors had their EN/AP grants converted to named quirks in `confers`), `creating-characters.md`, `character-sheet-paper.md`, `damage.md`, `exhaustion.md`, `gm-cheat-sheet.md`, `CLAUDE.md`. Skills needed no change — **EN already drove zero formulas.**
  - ~~`playtest-pack.md`~~ done — five attributes, archetypes re-based to **40 points across five (each 6–10, avg 8)**, kept in sync with `ARCH` in `character-rules.ts`. Natural Athlete and Artistic now grant 2 points + a quirk. **The 40 is a re-derivation of the old 50-across-seven, not a calibration** — verify in playtest.
  - **The named quirks now referenced by background factors don't exist yet** — Hardy, Plain, Conditioned, Hardened, Weathered, Deep Reserves, Well-turned-out, Striking. Write them with the families.
  - **Why five and not six** (Tonio, 2026-08): the load reduction is **geometric, not linear**. Sinks go 9→5 (−44%), but *pairwise tradeoffs* — what a player actually weighs — go **36→10** via `n(n−1)/2`, a **3.6× cut**. Each removed axis takes a whole row and column of the comparison matrix. Corollary: with five axes each gets far more attention, so a non-discriminating attribute is conspicuous rather than merely inert.
  - ~~**Beats divisor was a gotcha**~~ **FIXED 2026-08** (Tonio spotted it). `Score ÷ 5` primary / `÷ 10` secondary, round up, is a **breakpoint rule in formula's clothing** — Firearms 20 gives 4 beats and 21 gives 5, so the player who's read closely buys the 21st point. Replaced with **repetitions on the existing attention ladder**: every beat past the first is −1 (−2 secondary), doing exactly one thing is +1, and there is no cap. Deleted the divisor, the rounding, **and** the "attribute counts double" patch that existed only to prop the divisor up. Low-skill characters can now burn a magazine and hit nothing — self-limiting by outcome instead of by rule.
  - ~~**Aim and movement were free actions**~~ **FIXED 2026-08** (Tonio). **Aim** is now a fire action that points the weapon: same roll, same modifiers, **advantage = `5 − QR`** (+4 at QR1 down to −2 at QR7), **QR10 ends that line of action for the round**. Recoil is an aim taken under recoil, so rate of fire self-regulates physically. **Movement** is a Coordination task: ground sets the EF, **QR7 loses balance, QR10 puts you down**; decline to roll and you simply move slowly at GM discretion.
  - **Why it matters** (Tonio): *a complete klutz could combat-move in melee exactly as well as an acrobat in the original rules*, and backing off and tripping over something — a staple of action cinema and of real fights — **never happened at anybody's table in any system**. Same blind spot as the chargen gotchas: **universal conventions don't get reported**. Two instances found; hunt for more deliberately.
  - **General move worth reusing:** replace a free/automatic action with an ordinary roll whose **QR produces the next state**. No new subsystem, and it gives **QR10** a consistent job everywhere — *no further action of this kind this round* — which is what removed the need for a cap on beats.
  - ~~**Aim ate by the ladder**~~ **FIXED 2026-08** (Tonio). First version made aim an ordinary repeated task, so 3 aims + a shot was 4 beats at −3 and the aimed shot came out **worse than a snap shot**. Fixed by (1) **the bead ratchets** — bead = `5 − QR` of your *last* aim, applying to your *next beat including the next aim*, so good beads compound; and (2) **the ladder counts outcomes, not rolls** — beats poured into one shot are concentration, beats spent on more shots are division. *Patience is free; greed is not.*
  - **Self-capping:** ceiling is +4 and at +4 another aim can only hold or lose it (QR4 → +1), so over-aiming stops paying without a rule forbidding it. **Bead lasts one beat** — replaces the old sticky flat +3 with an activity that can be interrupted, and gives recoil and target movement an honest home as penalties on the aim you must keep making.
  - ~~Check `5 − QR` against `PM = 4 − QR`~~ — **settled on `4 − QR`** (Tonio). Ceiling is **+3**, which is exactly the old flat *taking a bead* bonus: the historical number becomes the **best you can earn** rather than the default you're handed, and a QR4 aim now gains **nothing**.
  - ~~Build/aim divergence~~ **RESOLVED** (Tonio) — **keep `5 − QR` everywhere** and move the baseline instead: **Firearms / Archery / Heavy Weapons BEF 5 → 4** (applied to `skills.json`; `the-one-rule.md` worked example updated). A rough bead (+1) reproduces the old numbers, a good one beats them. **General lesson: when a modifier is mis-framed, fix the baseline, not the modifier** — moving the modifier breaks consistency with every other use of the same idea.
  - **Check the other BEFs against the same test** — does this BEF describe the careless attempt or the careful one? Melee and Athletics are still 5 and haven't been audited. *(Athletics is the awkward one: it absorbed **throwing**, so a thrown weapon is an aimed attack living in a skill that also covers climbing and swimming. Either it needs a −1 for thrown attacks specifically, or throwing wants separating out.)*
  - **Principle recorded:** *price the good habit, not the omission* — a bonus is claimed by the person who benefits, a penalty must be imposed by the GM and is silent and permanent when forgotten. Bound: situational facts the world imposes (range, darkness, cover) stay penalties.
  - ~~**Melee reach modifiers**~~ **SIMPLIFIED 2026-08** (Tonio) — three modifiers for Reach/Normal/Close become **one weapon property**: its preferred range. **+1 at your weapon's own range, −1 one band off, −3 two bands off** — even steps of two. `weapons.json` melee `range` remapped `touch/reach/long reach` → **`Close`/`Normal`/`Reach`** (the data already had the distinction).
  - **The real win (Tonio): it makes footwork work *without miniatures*.** ForeSight melee always made footwork load-bearing, but knowing who's where has meant a hexgrid. Three named bands replace measurement with **one shared word per engagement** (not a position per combatant), which is trackable in conversation — so *"I have a 2h sword and he has a dagger"* is a **qualitative** reason to move with nothing on the table. Most systems force a false choice between position-doesn't-matter and buy-the-battlemat; this is the third option.
  - **Why it's more than a simplification:** both fighters share a range and rarely want the same one, so **only one can be happy at a time** — melee becomes a running argument about distance. Changing range is a **combat move**: a beat plus a Coordination roll, opposed when resisted. That gives the new footwork rule a *purpose* (range control is the commonest reason to move in a fight) and makes closing on a spearman a real, failable thing. Also: *a knife is terrifying in a lift and a joke in a courtyard, with no special rule about lifts or courtyards.*
  - **CO becomes decisive in melee, emergently** (Tonio): same kit, better Coordination → **strike then give ground**. Your blow lands in-band (+1), his counter comes off-band (−1), and reclaiming means pursuing — a contest he's worse at that drops him if he loses badly. **The fencer** — *not* an emergent accident (Tonio): it's an original ForeSight gedanken case, **proven in play under 1986**. The 2026 claim is **cost**, not novelty: 1986 needed **Speed + Initiative + Melee Weapons** finessed in concert; 2026 gets it from reach bands + footwork + the ladder, all of which exist for other reasons, and with no Speed stat at all (CO absorbed it).
  - **Thesis (Tonio): *story comes from friction*.** Frictionless design makes the world scenery (Skyrim — you can't even struggle uphill), and the systems compared here are the *less* abstract ones; GURPS and D&D go further. **But the counter-evidence is real:** a 90s CRPG modelled fatigue and weather slowing you down and was *not very popular*. **But the same friction works or fails by *medium*** (Tonio's refinement): fatigue-and-weather slowdown sank that CRPG, yet it is the **load-bearing heart of *The Left Hand of Darkness*** (the Gobrin Ice crossing is nothing but friction and is the best thing in the book). **The variable is compression** — can the medium deliver the ordeal's *meaning* without making you undergo its *duration*? CRPG: poor (a slowed character is a slowed player → tedium). Novel: total. **Tabletop: excellent, but only if the rules permit it** — forty rolls for a forced march is the CRPG failure reproduced with dice.
  - **Requirement: the unit of resolution must scale to the narrative unit.** A week of hard travel = a check or three with real decisions (push on or camp, ration or eat, keep the sledge or abandon it), and *no* rolls for the hours between. Audit **Travel** against this when it's drafted.
  - **Third condition (Tonio): friction needs a *countermove that pays*.** An uphill penalty in Skyrim would only improve it **if efficient route-finding were rewarded** — otherwise it's a tax that nothing you know changes. With it, terrain stops being an obstacle and becomes **information**. **Re-diagnoses the 90s CRPG more kindly:** fatigue and weather weren't the mistake, fatigue and weather *with no rewarded answer* were — and modern survival games prove it by building hits on exactly that friction plus route planning, packing and timing.
  - **Full test — all three load-bearing: compressible · answerable · rewarded.** Fail compressible → **tedium**; fail answerable or rewarded → **a tax**. Every piece of friction added this session passes: wounds bite (answer: position/disengage), movement can fail (answer: choose ground, drive him onto bad footing), beads are lost (answer: spend beats, pick your moment), reach hurts (answer: control distance), exhaustion accrues (answer: pace and choose when to push). **Apply this test to any proposed new friction.**
  - **This is the honest reason for the chosen mechanisms:** exhaustion as a short level track checked *when you push* (not a pool drained hourly), **elastic turn length**, pursuit at a longer tempo. Each is a compression device; the survival criterion catches the ones that aren't. Also the transparency principle from the other side: if climate matters in your world, climate must be able to **reach the dice**, or it's set dressing.
  - **Closing the circle (Tonio): the "3h combat" problem is solved *four* ways, not one** — and it's a **time-budget** problem, since a fight that eats a session crowds out what the game is for. (1) fights are **short** (no pool; decisive-or-ineffectual exchanges); (2) fights are **worth avoiding** (a light wound bites and doesn't top up); (3) fights **end before they finish** (readable state → surrender, break, run); (4) **avoidance is playable and rewarded** (awareness, Initiative, waiting on a trigger, position, ambush, talking). Four independent mechanisms don't leak the way one clever rule does.
  - **The closing move (Tonio): friction *is* story, and story is the reward** — so friction isn't a cost offset by some separate reward, it's **the mechanism that produces the reward**. Therefore **non-combat paths must carry their own friction, stakes and risk**, or they're **exits, not alternatives**: a sneak that can't fail or a negotiation that can't go wrong trades a bad three hours for a hollow ten minutes.
  - **⚠ Deepest cause of the 3h combat: *players go where the system has teeth*.** If combat is the only subsystem that can genuinely go wrong, tables fight because it's the only place the game answers back. Most systems implement combat to three decimals and leave persuasion/travel/intrigue as a GM shrug. **The fights are long partly because they're the only thing that's really there.**
  - **Design brief for every unwritten chapter** (Interpersonal, Travel, Religion, NPCs, Advancement): they need combat's **consequence**, not its page count. A social scene that can leave you exposed; a journey that can strand you exhausted in the wrong place; a bargain that binds. Each must pass **compressible · answerable · rewarded**. Get this right and the game stops needing to *discourage* fighting.
  - **(4) is what makes (1)–(3) honest** and is the one usually omitted: making combat unattractive without providing something better to do is frustration, not design. It's the friction test applied to combat itself — **combat is friction; the rewarded countermove is not fighting.**
  - **Combat tempo — behavioural evidence** (Tonio): ForeSight fights run **a few minutes of play, 30 at the outside**; D&D fights can eat a session. Structural, not pacing — and **the mechanism is *consequential wounds*, not lethality** (Tonio's correction; "lethal" overstates it). A wound is **−(level) to everything**, so damage feeds back into the thing that prevents damage and the fight **tips**; stun/shaken/exhaustion stack on the same character and it tips faster. The QR spread compounds it — half of all successes are QR4, so exchanges are decisive or ineffectual, rarely incremental.
  - **The under-appreciated gain: the fight has a *readable state*.** Because damage degrades, both sides can see who's losing **while it's happening**. An HP character fights at full effectiveness at 1 HP — no feedback, no tipping, no signal, and only the GM knows the score. This is why ForeSight fights look *hopeless* for the losing side rather than merely being short.
  - **Which makes the right outcomes available:** a side that can see it's losing will **surrender, break, flee or beg**. The live decision is *"is this still worth it"*, made mid-fight with real information by both sides — so **mercy, prisoners and running away are mechanically supported**, not GM fiat.
  - **Therefore the decisive phase is *before contact*** — awareness, initiative, waiting, footing, distance, who's ready. Combat is a mode you pass through, not the main loop; *if a fight eats a session, the game is about fighting whatever its text claims.*
  - **State the lethality contract in the rules, don't let tables discover it.** Fast and decisive means lethal, and lethal changes play: characters avoid fights, negotiate, ambush, run, bring overwhelming force. Correct for the target fiction, and explicitly **not** the D&D bargain where combat is the entertainment and death is rare.
  - **Same odds, different outcome spectrum** (Tonio): a combat-optimised ForeSight character may have **equal or better probability of prevailing** than a HERO/RuneQuest one — but the HERO/BRP build wins *without a scratch*, while the ForeSight build stands a fair chance of ending up **significantly wounded**. Structural cause: **ForeSight has a populated middle and the comparison systems mostly don't** (Tonio): **HERO** — passive defence is *"doesn't get hit"*, a basic character survives a 9mm to the head, being hurt just means HP need topping up; **by intent practically unkillable and un-slow-downable**. **RuneQuest/BRP** — passive *defence* + active *dodge* and *parry*, then armour subtracting; so a critical to the head kills you and everything else is *"'tis but a scratch"* — effectively **bimodal**. **ForeSight** — most outcomes are *a light wound, and a light wound is a huge bummer*.
  - **The bimodality is *forced*, not a flaw:** stack enough layers whose job is to produce **zero** damage and the mass piles at zero, after which the only way to make combat frightening is a **one-shot critical tail**. *Nothing, nothing, nothing, dead.*
  - **Design rule: prefer graded mitigation to binary mitigation.** ForeSight's defence is an opposed QR that **eats part** of the blow, armour **absorbs** while weapons **pierce**, and damage lands as **levels that penalise immediately** — no layer has "and then nothing happens" as its normal output.
  - **⚠ Calibration constraint — level 1 must already hurt.** A light wound and one exhaustion level must each be a genuine bummer. If either drifts to *"tis but a scratch"* the middle collapses, taking readable state, graduated GM feedback, and surrender/flight with it. **Check first whenever damage or exhaustion numbers move.**
  - **The real prize is a GM feedback channel with intermediate values.** Where you're fine until you're dead, the GM's only instrument for *that was a bad decision* is **killing the character** — terminal, unrecoverable, socially fraught, and it teaches nothing. *"That was dumb, you died"* vs ***"that was dumb, you're medium wounded now"***: the second is a lesson, the first is an ending. And the wound keeps working, since it's −(level) on whatever happens next.
  - **It also keeps the GM honest without making them an antagonist.** With only a terminal instrument, a GM signalling *that was a mistake* must **fudge** (dishonest, hollows out every future roll) or **execute** (adversarial, feels personal). Graduated consequences let them just apply the rules. **Mechanics that force the GM to choose between lying and punishing are badly designed mechanics.**
  - **Relative net success is the real quantity** (Tonio): SC 100 is certainty of the *roll*, not the *outcome* — melee is opposed and consequences are mitigated (defence, location, armour). So *adversity favours the expert* bites hardest on the **ratio of net successes**: a penalty on both comes out of the novice's chance of succeeding at all and merely out of the expert's surplus.
  - **Design exemplar: *Unforgiven*.** Munny wins on **stacked small advantages** — shoots the armed man first, picks the moment, has the weather and the dark, is calm — not on being fast. The film's own thesis (Beauchamp's education; *he took his time*). **A game with one "Fast Draw" stat cannot produce that scene**; many small EF modifiers attached to decisions produce it by default: high probability of the expected result, no certainty.
  - **Why decompose tasks into rolled steps: narrative legibility, not fidelity.** The real justification for aim-as-a-roll and movement-as-a-roll. You didn't *just miss* — you never settled your bead, didn't see him in time, went over on wet cobbles. Same probability, no extra bookkeeping, because each step was already a decision. **Bound:** decompose only genuine decisions, or it's a die roll in a costume.
  - **Treat the fencer as a regression test.** It has behavioural evidence behind it, so any recalibration of `+1/−1/−3` or the ladder slope must still produce a viable strike-and-withdraw fighter. If it doesn't, that's a regression, not taste.
  - **Deep-skill variant works via the *over-20* rule** (Tonio's correction — Scores cap at 20 for the multiplication, so "Melee 25 → SC 125" was wrong). **Melee 25 is 20+1, and that spare +1 EF cancels the −1 for standing off-band outright** — a 20+1 fighter fights a band out and is no worse off than an ordinary expert standing in his. Below 20 the multiplication bites: the loss comes off surplus for a big Score (Melee 20 off-band = SC 80) and off the chance of connecting for a small one (Melee 10: 60 → 40). **Adverse conditions favour the expert** — rarely modelled, because most systems use additive modifiers. [ ] Say so explicitly in the rules text so GMs use it deliberately.
  - **Guard against the loop:** withdrawal/pursuit must be **one opposed Coordination roll**, not a unilateral declaration — otherwise hit-and-withdraw wins every exchange for free. Equal QRs hold the distance; both spend a beat. Verify in playtest that a CO edge buys *the good end of exchanges* rather than immunity.
  - **Symmetric fights move too** (Tonio) — two sword-and-shield men both want *Normal*, so reach alone gives them nothing to contest, and **most systems have no answer here at all**: melee movement is inert without a special-case feat. ForeSight already had it — **giving ground is a defence**. Yielding blunts the attack *and* takes you off your band, so the defender trades +1 for defensive advantage and the attacker spends a beat closing back. *Press, yield, close, yield.* Two independently written rules, nothing added.
  - **Calibrate the new slope.** Real nerf at the top: 5 beats was free at Score 25, now −4, which at *+1 EF ≈ your Score* is huge. Test (a) whether −1/beat is the right slope, and (b) whether **repeating one task should be cheaper than splitting between two** — firing twice is intuitively easier than firing while moving, and the merged ladder prices them identically. Prefer a gentler single slope over a second ladder.
  - **Behavioural evidence, 1986** (Tonio, 2026-08): chargen gotchas meant **new players' sheets were routinely rebuilt in the first session or two**. Nobody complained *because it was par for the course for RPGs of the era* — the cost was **invisible, not absent**. Two consequences: (a) **absence of complaint isn't evidence of absence** where the problem is genre-normal — added as a second qualifier to the evidence standard; (b) the corner-case fun was real but **regressively distributed**, accruing to the system-literate and paid for by newcomers.
  - **Design rule that falls out: put the depth where a mistake is cheap.** A bad decision in play costs a roll; in construction it costs the campaign. Construction forgiving and legible; **play** is where the system may be deep (EF ladder, reading a combat, finding the precise magical effect).
  - **Make rebuilding a stated right, not a GM favour** — it was universal in practice, i.e. the table was applying a social remedy to a mechanical fault. Say in `creating-characters.md` that a character may be freely rebuilt until the player is happy; the web sheet already makes it free.
  - **No mandatory purchases** (Tonio, 2026-08: *"you don't need to fine-tune a bunch of random other skills without which you're actually useless"*). **If a build is non-functional without X, X isn't a choice — it's a tax.** Make it free, fold it into the skill that implies it, or make it an attribute roll. Already applied piecemeal: Pain Resistance/Stamina aren't skills, Search and Initiative are in the free package, surgery folded into Repair. **Same rule as the power-pool access guard.** Audit the skill list against it once the list settles.
  - **Leverage watch:** CO gates pre-emption + all former DX/AG; WP now gates every exhaustion check, Pain Resistance and convalescence. WP's load is defensive (durability, not capability), which should contain it — verify in playtesting.

- **~~AP is not yet removed from the attribute list.~~** It drives nothing now, but deleting it before the quirk family exists would leave looks modelled by *nothing at all*. Sequence: write the AP quirk family, then drop AP from `ATTRS`/`ARCH`/`creating-characters.md`/the sheet — attributes become **6**.

## Source inventory

| Source | Use |
|---|---|
| ForeSight 2004 v48 (169pp, clean text) | Primary base text and organization |
| ForeSight 1986 (124pp, OCR) | Tone, dropped material, tournament one-pager; equipment tables to update |
| ForePlay 2015 (43pp) | Initiative/action model (awareness/trigger/pre-emption) — its resolution and damage mechanics are a blind alley. Also content raw material: Pasts/Perks/Flaws/Quirks tables, NPC archetypes, compact equipment stat-block presentation |
| HindSight 1988 | Magic and religion systems to bring forward; races; equipment tables to update; 1e errata |
| 2004 magic HTML notes | Spells + metaspells framework; design intent |
| Ch'i 2004 draft | Alternative magic/mystic instantiation |
| Character Templates / Sketches / Sheet PDFs | Basis for new fast-creation templates |
| Simiolus | Adventure; example-of-play material |

## Process

Draft chapter-by-chapter in markdown in this folder. Update this document as decisions land. Proposed running order: Introduction & the One Rule → Characters (templates, background factors, attributes, skills, fields, familiarities, talents & quirks) → Resolution → Wounds, Exhaustion & Mortality → Combat → Equipment & Modifications → Magic & Religion → GM material (instant NPCs, NPCs as objects).

## Delivery, hosting & persistence (architecture roadmap)

The whole project is designed to be **data + static site now, backend later — never bespoke infrastructure.**

- **Hosting:** the tosijs-ui **doc-system** lets the entire rules site be served directly from the GitHub repo (`/docs`), giving fully optimized, SEO-friendly, web-1.0-fallback pages *and* full SPA interactivity (client nav, search, live tables) essentially for free. Source markdown (+ `/*# … */` comments) is extracted to a single `docs.json`; pages pre-render and hydrate via an IIFE bundle. **Parents/sections** (`parent`, `order`, `pin` metadata) gather and order the one-pagers thematically.
- **Single source of truth:** skills / background-factors / fields / magic all live as JSON in `docs/data/`, consumed by both the rules pages (via a `<foresight-table>` wrapper over `<tosi-table>`) and the character sheet. Tables are sortable / searchable / show-hide / tag-filtered for free.
- **Persistence (planned):** a *componentized Firestore backend* (Tonio's, to be extracted) deploying general-purpose endpoints over Firestore collections with **fine-grained, TypeScript-driven security** (schema enforcement, field/record-level rules). This enables: a player **saving characters securely online**, and a **GM hosting a campaign with a customized ruleset**.
- **Design implications to honor now:**
  - **A campaign = base ruleset + overrides.** Keep the JSON data layer *mergeable/overridable* per campaign (tweak costs, tags, availability; add/remove skills; gate magic) rather than hardcoded — the tag system already points this way.
  - **A character is a persistable record.** Keep the sheet's exported character JSON clean and self-contained so it maps directly to a secured Firestore document (player-owned, GM-readable at campaign scope) when the backend lands.

### Live entity collections & multi-view rendering (later, design for it now)

- **All major entity collections become Firestore-backed** (not just static JSON). Then the **author's fixes propagate automatically** to everyone, and **GMs add their own custom content**. The data model becomes a three-layer merge: **author base (live) → GM / community custom content → per-campaign overrides.** *Design consequence now:* abstract data-loading behind a **source** that is a static JSON file today and a Firestore collection later, so nothing downstream changes when they're swapped.
- **`foresight-table` is really an *entity-view* component** — one data source, multiple presentations: a sortable **list/table**, a set of **rendered cards**, and a **single-record detail / atlas page**. E.g. a fundamental's applications viewed as a list *or* as cards; future entities like **planets** viewed as a summary list *or* a detailed atlas page. Driven by a per-collection presentation config. *Our data already supports both views:* e.g. `magic-applications.json` carries summary fields (name, intensity, code) for the list and a rich Markdown body for the card. Keep every entity JSON shaped with both a **summary projection** and a **full detail body**.

## Direction: ForeSight becomes an app, and the app is the web app (2026-12-06, Tonio)

*Sequence and go/no-go spikes: **`PLAN.md`**. This section is the why.*

*"Let's turn this into an iOS / Android native app where the free tier gets you
access to everything including storing your characters etc on your device."*

**The deliverable grows a third output.** One source has had to produce a live
site and a book; it now also produces **iOS, iPadOS and Android apps** through
[`tosijs-native`](https://native.tosijs.net/), with the cloud layer on
[`service-compris`](https://service-compris.tosijs.net/). The structural point
is that **tosijs-native does not ask for a second codebase** — the web app *is*
the app, running in the platform's own web view behind a thin Swift or Kotlin
shell — so this is a new *target*, not a port, and the long-standing rule that
`src/` is the single source survives intact.

**Tiers.** Free gets everything, stored on the device: the whole book, the
character engine, play mode, no account. **$10/yr** is the GM / serious-player
account: you may invite others into a campaign, and they load and store their
characters and your customised rules **from your account**, so a table needs
exactly one subscription. A paid invitee instead gets **copies in their own
account**. The design goal is stated plainly — *"this lets a GM share
characters and rules etc with no friction"* — and the mechanism follows from
it: the person with the most to organise pays, and nobody else has to.

### Why this is cheap for us and not for most games

Three things were already true, each for its own reasons, and together they
make the app mostly assembly rather than construction:

1. **The rules are pure functions.** `character-rules.ts` and now
   `resolution.ts` have no DOM, no imports and no I/O, so they run unchanged in
   a web view, a unit check, or a future server.
2. **`character-store.ts` was always a seam.** Fifty-seven lines, async at the
   boundary with a local implementation behind it, written against the day the
   backing store changed. That day is this one.
3. **The data layer is JSON with an overlay model already decided** — base
   (author) → GM/community custom → per-campaign overrides. Customisation is
   therefore **an overlay resolved at read time, never a fork**: a GM who
   changes one weapon's DC must not inherit a frozen copy of the other 231
   entries, or every later author fix stops reaching their table.

### What the app adds that paper cannot: play mode

A **view mode distinct from the editor**, where touching an attribute or skill
opens a resolution attempt: the net ease factor off its BEF, a modifier you
dial in, the success chance with its four QR thresholds shown, and then — if
you want it — a tap that rolls. **Dice are seeded and auditable**, and a field
for a roll made with real dice sits beside the generated one, because *"players
can choose to roll dice in the real world if they like"*. That last clause is
the whole design brief for the feature: **the app serves a table, it does not
replace one.** An app that insists on rolling for you has quietly decided that
the physical dice were the problem, and they never were.

*Designer's Note: the honest reason this is worth doing is that the character
engine is already the most-used thing on the site, and a character sheet's
natural habitat is a table — where nobody has a laptop open and everybody has a
phone. The book wants to be read; the sheet wants to be held. They have
different shapes and have been sharing one for too long.*

## An interface is whatever it makes easy (2026-12-08, Tonio)

*"You can ask players to make a roll and the result is automatically sent to
everyone immediately. We haven't even begun to consider that I can send a task
to a player with modifiers etc."*

This is the software corollary of **a game's texture is whatever its bonuses
buy**, and it arrived the same way — not as a principle, but as a feature that
turned out to carry one.

**The task-push form has three fields and the third is a rule.** A GM sets who
rolls, what the modifiers are, and **what is at stake**. That third field is
not an affordance; it is [Quality Ratings](/quality-ratings/) speaking:
*"A QR1 is fast **or** fabulous — never both. Decide before the roll what was
at stake, quantify **that**, and let the rest be narration."* The book has
asked GMs to do this since 1986 and has had no way to do anything but ask. A
form that will not send until the column is named does not ask. And the
companion rule — *never penalize the same choice twice* — falls out of the same
shape, because the modifier is entered once, up front, by the person setting
the task, and there is nowhere to charge for it a second time.

**So: an interface is whatever it makes easy.** Prose can state a discipline;
only the path of least resistance can instil one. A rule that depends on
everyone remembering it at the table is a rule with a leak, and software is the
first medium this game has had that can close it without nagging.

The guard is the same as the one on the bonuses, and it matters more here
because software is coercive in a way a book is not: **make the right habit the
easy path, never the forced one.** A form that refuses to send until the GM has
filled in six fields has stopped teaching and started obstructing, and a GM in
a hurry will route around it — probably by not using the app. One required
field that the rules already require is a lesson; three more are a tax.

### The corollary for dice

The same logic says why **verifiable rolls must be default and invisible**.
Commit-reveal (`PLAN.md`) makes a relayed roll impossible to fake, which is
worth having — but presented as a *feature*, it is an accusation, and it tells
every table that the system expects them to cheat. Presented as nothing at all,
it is simply what the dice are: honest by construction, the way a physical die
is honest only by assumption. **The best version of this is the one no player
ever notices**, which is also the version that makes play-by-post with
strangers possible.

*Designer's Note: the reason to be careful here is that this is the first time
the game can make anyone do anything. A book persuades; an app enforces. Every
rule we are tempted to enforce in software should first be asked the question
the bonuses already answer — would a player arrive at this by themselves if we
made it the easy thing? If yes, make it easy and stop. If no, the rule may be
wrong, and the app will have made it permanent.*

## The one architectural rule: rules → render, never render → rules (2026-12-08, Tonio)

*"We can have a tabletop representation on the website everyone can see or put
it on a large screen TV… we have realtime rooms, we can add WebRTC peer to
peer pretty easily, we have a 3D engine with VR support."*

Everything in that sentence is a **display**, and the whole question of whether
this game grows a healthy second medium or a parasitic one turns on a single
invariant:

> **The room's log is the truth. Every display is a pure function of it.**

A virtual tabletop is a **canvas you edit**, and the canvas holds the truth — a
token is *there* because somebody dragged it there, and the rules are a plugin
that reads the canvas. A display is a **view you render**, and the truth lives
in the rules. The difference is not the dimension, the prettiness or the budget.
**It is which way the arrow points**, and it decides everything downstream.

`tosijs-floorplan` already has the correct shape and should be the model: *"an
agent-surface map (plain records) as a floorplan SVG — the affordance grammar
as a pure, dependency-free function. No DOM, no framework."* State in, picture
out, **no state of its own.** Hold to that and the phone sheet, the TV in the
corner, a 3D scene and anything after are **one function with several
renderers**, none of which can drift from the rules or from each other — the
same discipline that keeps `character-rules.ts` and `resolution.ts` pure, for
the same reason, one layer up.

**The test for any new surface is one question: if this disagrees with the log,
which one is wrong?** The day the answer is "the log", we have built a virtual
tabletop with a rules plugin, and the rules have become decoration in their own
game.

### Why this is also the MMO answer

*"This could become a realtime MMO where the GMs let the world sim do the
housekeeping while they just nudge plot and character — the kind of thing
EverQuest GMs would occasionally do with enormous effort in a hamfisted way."*

The diagnosis of why those events were rare and clumsy is exact, and it is not
about effort: **that engine could not resolve anything its designers had not
pre-built.** A GM could puppet a mob and spawn an item, because puppeting and
spawning were the only verbs. Everything else required a programmer.

**ForeSight is the opposite by construction, and that is the actual asset.** The
One Rule prices any action whatever from a score and an ease factor; the magic
chapter is a compositional language with an explicit rule for the unpriceable —
*name the composition or refuse*. A world sim's hard problem is resolving
actions nobody anticipated, and this is one of the few systems that was already
built to do that, forty years before anyone needed it to.

So the MMO is **a compass, not a destination**. If the rules stay pure and every
display stays a function of the log, then "more agents, acting" is a change of
*scale* and not of *kind* — and the day we cannot imagine doing it, the
invariant has been broken somewhere and the job is to find out where. Treating
it as a roadmap item instead would be the surest way never to get there, because
it is tens of person-years and an operation that never ends, and the thing most
likely to kill it is starting it.

*Designer's Note: there is a reason to write this down now rather than when a
3D scene exists. The moment there is something pretty on a screen, the
gravity of the project changes — effort flows to the pretty thing, because
progress there is visible and progress in the rules is not. The invariant is
not a technical preference; it is the thing that will still be arguing for the
rules when nobody feels like arguing for them.*

## Players cheat to win; GMs cheat to keep players alive (2026-12-08, Tonio)

*"Rolls can take place on the server and be logged. So a player who rolls
excessively is recorded. In practice players cheat to win, GMs cheat to keep
players alive."*

Three rulings are packed into that, and the third is the one that shapes the
software.

**1. The record, not the proof.** An earlier design here used commit-reveal so
that a relayed roll could be proved honest. It worked, and it answered the
wrong question. **Nobody types "87" when they rolled 12** — faking a number is
rare, awkward and socially expensive. People **roll again**, which is easy and
deniable. A cryptographic proof that *this* roll was honest says nothing
whatever about the four before it. **A count does.** So the roll happens on the
server and is logged, and the mechanism is arithmetic rather than cryptography.

**2. "Recorded", not "prevented".** The verb is the ruling. This is
**the tool warns, it does not forbid** arriving somewhere new: the character
builder confirms an overspend and then lets you overspend; the dice log counts
and then lets you roll. **Cheating at a table is a social problem with a social
fix, and the only thing software needs to contribute is to stop hiding it.**
Which also settles how the count is surfaced — **to the GM, looked up, never
announced.** A live *"Bob has rolled 4 times"* banner is an accusation machine
that would poison a friendly table in a single evening.

**3. The asymmetry, which is the real design.** A player's fudge is
**extractive**: it takes from the table's shared fiction for one person's
benefit, and everyone else is poorer for it without having been asked. A GM's
fudge is **custodial**: the softened blow exists to protect the story and the
people playing it. It is printed advice in the GM section of nearly every RPG
ever published, and at most tables it is **part of the craft, not a defect of
it**.

> **A system that prevented GM fudging would be worse than one that prevented
> neither.** It would remove the oldest safety valve the hobby has, in the name
> of a purity nobody asked for.

So the build is deliberately asymmetric: player rolls go through the server and
are counted; **GM rolls are simply not in that system** — private, uncounted,
unlogged. Not *fudging support*, which would be worse than useless, because an
app that announced *"the GM overrode this roll"* would destroy the very thing
it was trying to permit. **An absence.** The app does not record what it has no
business recording.

The cost is taken with open eyes: the calibration log is then player-side only,
which is a genuine loss of evidence for a project that has been short of
evidence since 1986. It is still the right trade. **Data bought by making a GM
feel watched at their own table would poison the source it came from**, and an
opt-in "log mine too" for a deliberate playtest closes the gap without touching
the default.

*Designer's Note: the general lesson is that an honest rule about cheating has
to start from what people actually do rather than from what the threat model
says they could. The threat model says "a client could report a result it
didn't earn", and it is correct, and almost nobody does it. The table says
"someone rolled four times and took the best, and the GM quietly turned a
killing blow into a bad wound", and both of those happen constantly — and only
one of them is a problem. Software that cannot tell those two apart will either
permit everything or break the game, and it will break it on the GM's side,
because the GM is the one it is easiest to instrument.*

## The rules are the physics of a simulation (2026-12-08, Tonio)

*"My goal really isn't VTT. I don't even like real TT RPGs. D&D with
miniatures is just an even slower way to play a bad game. I want interactive
simulations and my stack already does all that."*

**This resets what the book is for.** It has been written as a rulebook with a
companion app; it is better understood as **the specification of a
simulation's physics**, which happens to be readable by humans and playable at
a table. That is not a change of content — everything decided here stands —
but it changes which properties are load-bearing, and the one it promotes is
the one this edition has spent its whole life on: **generativity**.

**The two halves are the same shape.** `tosijs-3d`'s Biped Playground lacks,
by its author's own account, *"combat, interaction and NPCs"* — it has bodies
and no behaviour. ForeSight has behaviour and no bodies: the One Rule prices
any action from a score and an ease factor, and the magic chapter is a
compositional language with an explicit rule for what cannot be priced
(*name the composition or refuse*). **A simulation's hard problem is resolving
actions nobody pre-authored, and that is the problem this system was built to
solve** — forty years before anything needed it to.

It also explains, retroactively, why the EverQuest comparison bit so hard. Its
GM events were rare and ham-fisted because **that engine could not resolve
anything its designers had not pre-built**: a GM could puppet a mob or spawn an
item, because those were the only verbs. The verb problem is the whole problem,
and a generative rules system is a solution to it.

### What the tabletop phase is actually for

Not to make a virtual tabletop — we are not making one, and the owner would be
a poor judge of it. It earns its place by producing two things the simulation
cannot get anywhere else:

1. **Calibrated numbers.** These rules have never been playtested; `CLAUDE.md`
   has said so since the sources were catalogued. **A simulation running on
   uncalibrated numbers will feel wrong and nobody will be able to say why** —
   which is a far worse failure than a rulebook with a bad table in it, because
   there is no GM in the loop to quietly correct it. The server-side roll log
   is the only honest route to those numbers, and it needs humans playing.
2. **GM tools.** *"GMs nudge plot and character while the world sim does the
   housekeeping"* requires GM tools that have never really existed. The
   tabletop features are exactly those tools, prototyped against humans while
   they are cheap: **task-push is the nudge primitive, NPC voice with acting
   direction is puppeting, and the shared display is the sim's view.**

So the tabletop work is not a detour and not a hedge. It is where the physics
gets measured and the GM's hands get designed, at a hundredth of the cost of
doing either inside a 3D world.

### The art-budget objection was wrong, and admitting it matters

An earlier draft of `PLAN.md` argued the step into simulation was *"a content
pipeline, an art budget and an ongoing operation, not more code"*, and used it
to file the whole direction under "later, with suspicion". **For characters
that is now false**: a reference image, a mesh service, an auto-rerig, a prop
and an animation come to roughly five minutes of attention and €0.69, at about
ten thousand triangles — a genuinely game-ready budget.

What survives is narrower and should be said plainly rather than quietly
dropped: **environments, props and scenes are unmeasured** (the demonstration
is characters and one sword, and environments usually out-cost characters in
art), and **the commercial terms of the generating services are unexamined**,
which is fine for a demo and not fine for a product with a price on it.

*Designer's Note: the useful lesson is about how cost arguments age. "That
would need an art budget" was true for thirty years, load-bearing in a hundred
design decisions, and stopped being true faster than anyone updated. A plan
should name which of its constraints are **measurements** and which are
**memories**, because the memories are the ones that quietly decide what never
gets attempted. The one in this document that is still only a memory is the
cost of a room.*

## The app externalises state; it does not adjudicate (2026-12-08)

Three decisions taken separately this week turn out to be one decision, and
naming it is worth more than any of them, because it is the rule that will
settle the arguments nobody has had yet.

- **The roll log** records what was rolled. It does not stop anyone rolling
  again. *(The tool warns, it does not forbid.)*
- **The shared display** shows what the table has established. It decides
  nothing, and nothing is true because it is on the screen. *(Rules → render,
  never render → rules.)*
- **GM rolls are absent from both.** The one authority at the table that was
  always meant to be discretionary stays discretionary. *(Players cheat to
  win; GMs cheat to keep players alive.)*

> **The app's whole contribution is to make shared state explicit without
> taking authority away from anyone.**

It is the answer to *"no one being quite sure what's happening"* (owner,
2026-12-08), which is the honest failure mode of theatre-of-mind: the
authoritative state lives in one person's head and reaches everyone else
lossily, through narration, at the speed of speech. The other option a table
has — a physical layout in miniatures and terrain — is accurate and *"a huge
pain to marshal"*. **A screen rendered from the log is the first option's
clarity without the second option's furniture**, and it buys that with no
transfer of authority at all.

**And this is also the test for every feature that will be proposed later.**
When something new is suggested, ask which of the two it does. *Externalising
state* — showing a position, a condition, a count, a history — is nearly always
right. *Adjudicating* — deciding a result, enforcing a rule, blocking an
action, overriding a person — is nearly always wrong, and wrong in a way that
is hard to reverse once a table has come to rely on it. The exception that
proves it is the server-side die roll, which adjudicates exactly one thing,
the one thing with no human judgement in it at all.

*Designer's Note: the reason to write this down before a 3D world exists is
that a simulation is adjudication by nature — it must decide where things are
and what happened. The moment there is a world, the pressure will be to let it
decide more, because that is what worlds do. The principle that has to survive
the transition is that the simulation adjudicates **physics** and never
**consequence**: it can say the arrow arrived and what the dice said; the
person running the game says what it meant. Lose that and we have rebuilt
EverQuest, where the only verbs were the ones a programmer wrote down.*
