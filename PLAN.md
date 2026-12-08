# ForeSight — app plan

*The sequence of work for the apps and the cloud layer. The **why** stays in
`Design Document.md` ("ForeSight becomes an app, and the app is the web app");
the **work** stays on the board (#4859 and children #4860–#4865, upstream
#4866–#4867). This file is the order, and the reasons for the order.*

**Status: 2026-12-06. None of the app exists.** What exists is the engine it
will run on, which is most of the hard part: `src/resolution.ts` (the One Rule
— SC, the QR table, Yield, `5 − QR`, seeded auditable dice; 152 lines, pure)
and `src/character-rules.ts` (the point economy; 376 lines, pure), both in
`bun run check` at 82 cases, behind `src/character-store.ts`, a 57-line async
seam written years early against exactly this day.

**And the live table is more buildable than it looks.** The platform's
**realtime game rooms** (tosijs-platform D26, 2026-11-15) are built, deployed
and verified: one client interface (`join`, `send`, `subscribe`, `leave`), two
backends, guests supported, per-member rate limits and room budgets. They were
brought forward for a different game, and they are exactly what a table needs.

## The governing order: three tiers of dependency, not two

An earlier draft of this plan said "local is free, cloud is paid" and treated
everything social as one blocked lump. That was wrong, and the correction is
the most useful thing in this file. There are **three** tiers, and the middle
one — **the live table** — is where most of the value is and was missing
entirely:

| | needs | blocked by |
|---|---|---|
| **1. Solo** — the book, the sheet, play mode, customisation | nothing. No network, no account, no server. | nothing |
| **2. The live table** — shared rolls, the GM pushing a task to a player, play-by-post | a **room**: join, send, subscribe, leave | **nothing.** D26 checks permissions **once, at join**, so a room needs no per-campaign role model |
| **3. Durable campaigns** — characters and customised rules stored in the GM's account, invites, copies for paid players | per-resource grants in service-compris | **#4862**, the one real blocker |

**The blocker only ever blocked tier 3.** Membership of a *room* is checked at
the join endpoint and enforced by the backend thereafter; it never needs the
sentence "Ada is GM of campaign X and a player in campaign Y" written into a
role vocabulary. So the feature that makes this an app worth having instead of
a book with a dice roller is **not waiting on anybody**.

Three consequences, and they decide the shape of everything below:

- **A complete, useful app ships before a line of account code** — the whole
  book, the character engine, play mode, customisation, on a phone, offline.
- **The live table can follow immediately after**, rather than last.
- **Only tier 3 is irreversible.** Everything before it can be shipped and
  walked away from; a durable store with other people's campaigns in it cannot.

## What is actually new work

Worth being precise, because the list is shorter than the ambition suggests:

| | |
|---|---|
| **The app shell** | **Configuration, not code.** tosijs-native runs the existing web app in the platform's own web view. One `tosijs-native.config.ts`, one build command. |
| **The book in the app** | **Already built.** The site is the app; 70 static pages and the ePub come out of every build today. |
| **Local storage** | **Already built.** `localStorage` in a web view persists, behind a seam that already exists. |
| **Play mode** | **New, and the only substantial new UI in the plan.** |
| **The room client** | **Mostly new**, but against a built and deployed interface. D26 lists "where the room client lives" as open; we may be its first serious consumer. |
| **Verifiable dice** | **New, and about fifteen lines** — see below. Nearly free because the generator is already seeded. |
| **Customisation overlays** | **New, and the riskiest data decision here.** |
| **Accounts, campaigns, invites** | **New, and the only blocked part.** |

## Dice are the case, not the consolation prize

The earlier draft of this plan treated the dice as the *weak* half — *"the
sheet was fine on paper and only the dice wanted automating"* was written as a
**failure** mode. That has it backwards. **The dice are the pain**, and the
sheet is the part paper does adequately:

- **D100 needs two d10s per player**, distinguishable, with an agreed tens die.
  Everyone needs a pair. They roll off tables, under sofas, into drinks.
- **Remote and play-by-post tables have no shared dice at all**, and no amount
  of goodwill makes "I rolled 34" verifiable.
- **The QR system reads one roll four ways**, so the roll is not the end of the
  work — somebody still divides the SC by 10, 4 and 2. That is arithmetic at
  the table, every single time, and it is exactly what a phone is for.

### Shared rolls, and why app dice can be *more* trustworthy than real ones

D26 is relay-only and names its own cost: *"a client can report a result it
didn't earn."* For an action game that is a minor exploit. **For us the
relayed value IS the outcome**, so it has to be answered — and it can be, in
about fifteen lines, because the generator is already seeded:

1. On joining, each player's device commits a hash of its own secret seed to
   the room. Nobody else learns the seed.
2. A roll is `hash(player_seed ‖ task_id)` reduced to 1–100, where `task_id`
   is issued by the room at the moment the task is sent.
3. **Neither side can cheat.** The player cannot precompute, because `task_id`
   did not exist until the GM sent the task. The GM cannot predict, because the
   seed is secret. The player cannot re-roll, because the task id is fixed and
   the result is broadcast.
4. On reveal, **anyone can replay the entire session** and check every roll.

This is better than physical dice, which can be loaded, fumbled, mis-read, or
simply misreported with a straight face. It should be **default and invisible**
— nobody at a friendly table should ever have to think about it — and it
should never be presented as a feature for catching your friends. It is what
makes play-by-post with strangers possible, and it is what settles an argument
without anyone having to be called a liar.

*(`attempt()` already takes a roll rather than making one, so the engine needs
no change: local solo play draws from the seeded generator, a room draws from
the hash chain, and the rules code cannot tell the difference.)*

## The GM pushes a task — and the interface teaches the rule

*"I can send a task to a player with modifiers etc."* The GM composes a
resolution request — who, which skill or attribute, what modifiers, **and what
is at stake** — and it arrives on the player's phone. They resolve it, or roll
real dice and type the number in, and the result goes to everyone at once.

The third field is the interesting one. `quality-ratings.md` already insists on
it: *"A QR1 is fast **or** fabulous — never both. Decide before the roll what
was at stake, quantify **that**, and let the rest be narration."* And *"never
penalize the same choice twice"* — the modifier is entered once, up front, by
the person setting the task.

**So a task-push form that asks for the column before it will send is the
rules' own discipline, made into an interface.** The book has been asking GMs
to do this since 1986 and relying on them to remember. A form does not rely on
anyone remembering. This is the software corollary of *a game's texture is
whatever its bonuses buy*: **an interface is whatever it makes easy**, and the
right habit should be the path of least resistance rather than a reminder in a
manual.

Two things fall out of task-push for almost nothing:

- **Play-by-post.** A task, a notification, and a result that can arrive hours
  later is PBP — a whole mode of play that virtual tabletops serve badly, and
  one that suits a game whose unit of resolution is already elastic.
- **The attempt log**, below, writes itself, because every roll now has a
  declared skill, modifier and stake attached to it.

## The part nobody has mentioned yet: the app is a playtest instrument

This repo's deepest recurring problem is on the record in `CLAUDE.md`: *2004
has editorial quality but **zero table evidence** — it was never playtested.
1986 shipped and got played.* Every calibration item in `REVIEW.md` is waiting
on numbers nobody has, and the 1995 edition is treated as more authoritative
than the 2004 draft for precisely this reason — it had play behind it.

**An app with a seeded generator and an attempt log can produce that evidence
for the first time since 1986.** Not opinions about whether a rule feels right:
the actual distribution of rolls, modifiers, ease factors and QRs across real
sessions. Board #4409's open question — whether the QR2 threshold belongs at
SC/5 (1986 and 1995) or SC/4 (2026) — is answerable from a few thousand logged
attempts, and is currently unanswerable by argument. The seed makes any run
reproducible, so a disputed session can be replayed rather than relitigated.

Conditions, which are not negotiable and should be built in from the start:
**opt-in**, **aggregate**, **nothing identifying** (no character names, no
campaign names, no account), and **the app must be fully functional with it
off**. A rules instrument that spies is not a rules instrument, and the whole
point of the local-first free tier is that it needs nothing from us.

## Spikes — each answers one go/no-go question

1. **Does the sheet want to be on the phone too?** Play mode at a real table,
   in a phone browser, before any native work. Note the narrowed question: the
   *dice* case does not need a spike, because the pain is already known and
   remote play has no answer at all. What is genuinely uncertain is whether the
   **character sheet** is better on a phone than on paper — and a *no* there
   costs us nothing, because it just means the app leads with the table and the
   dice while paper keeps the sheet.
2. **StoreKit, one sandbox subscription and one restore**, through
   tosijs-native's `products` with our own product id. tosijs-native's own
   spike already settled Swift-vs-Tauri and exercised the purchase path with no
   person; this one answers *can the entitlement be read offline, and what does
   it do the day it expires*. Go/no-go for the pricing model as designed.
3. **One per-campaign grant in service-compris.** Can a capability token say
   "player in campaign X" without a manifest per campaign? Go/no-go for step
   6's data model. A *no* does not stop the app; it changes how campaigns are
   modelled, which is why it must be answered before step 6 and not during it.
4. **Does a character survive a reinstall** on tosijs-native's cloud saves? If
   yes, the free tier's "it's on your device" is honest without any sync code
   of ours. If no, say so plainly in the app rather than losing someone's
   character to a new phone.
5. **One room, five phones, one evening.** A GM opens a room, four players
   join as guests, tasks go out and results come back. Go/no-go for the live
   table, and it also answers the question tosijs-platform wants answered:
   **a ForeSight table is the cheapest tenant rooms will ever have.** D26 sizes
   an action game at 160 writes a second for eight players; a ForeSight table
   is perhaps twenty *a minute*, three orders of magnitude under it. If the
   rooms host is uncertain about scale, we are the measurement that costs
   nothing to take.

## Sequence

1. **The engine.** **Done** (8b4ea0f). Resolution and the point economy, pure,
   both exercised by `bun run check`.
2. **Play mode, web only** (#4860). A view mode distinct from the editor;
   touching an attribute or skill gives the net ease factor off its BEF, a
   modifier to dial, and the success chance with its four QR thresholds shown;
   touching the chance rolls seeded dice and reports roll, QR, band, yield and
   the `5 − QR` carry; and a field beside it for dice thrown on the table.
   Verifiable from a phone against the dev site. **Then spike 1.**
3. **One engine directory** (#4865). A barrel export so the app build and the
   site build resolve the same files. Cheap, and done *before* a second
   consumer exists rather than after it has drifted — drift being the exact
   failure we keep finding in the prose.
4. **The iOS shell** (#4859). `tosijs-native.config.ts`, `doctor`,
   `build --target ios`, onto a device, then TestFlight. No account, no
   network. **Decide here** whether the app carries the whole book or links to
   it. Verifiable: a character created, levelled and played on a plane.
5. **The live table** (#4985, #4986, #4987). The room client, verifiable
   dice, task-push, and results broadcast to everyone. Gated on spike 5, not
   on #4862. This is the step that makes it an app rather than a book with a
   dice roller, and it is deliberately placed **before** durable storage,
   because a session is ephemeral and needs nothing kept.
6. **Customisation overlays, local only** (#4863). A GM builds a setting on
   their own device: add, hide and patch entries in any collection, resolved at
   **read time** over `static/data/*.json`, never a fork. Deliberately before
   the cloud, because this is the riskiest data decision in the plan and
   syncing a wrong one makes it permanent for other people.
7. **Accounts, campaigns, invites** (#4862, #4864). Gated on spike 3. The lapse
   decision below must be made *before* this ships, not after someone's table
   discovers it.
8. **Android** (#4861). When #4866 lands upstream; by sideload before then.
9. **Later: tactical maps and AR boards.** `tosijs-gametiles` and
   `tosijs-floorplan` already exist in the ecosystem — read them before writing
   anything here.

## Decisions owed by the owner, not by code

| Decision | Why it cannot wait for the code |
|---|---|
| **Does the subscription gate HOSTING?** | Rooms have exactly one host, so "the paid account is the one that can open a room" is a single enforceable check at the join endpoint — much cleaner than policing who may invite whom, and it lands the cost on the person with the most to organise. It also makes the app spread: four players must install it to join, and some of them run games. |
| **What happens when a paying GM lapses** | A free player's campaign data lives in the GM's account, so this cliff is pointed at the people who did not pay. Recommendation: a player always keeps an exportable copy of **their own character**, unconditionally. |
| **Does the app carry the book, or link to it?** | Decides the bundle, the icon budget and whether the ePub matters on a phone. |
| **Telemetry opt-in wording** | It is the difference between a playtest instrument and surveillance, and it has to be written before the first build that could collect anything. |
| **Does Android wait for Play, or ship by sideload?** | Changes what can be announced, and the billing path differs per store. |

## Scope

**Not** a second codebase — if a feature needs one, it is the wrong feature.
**Not** a headless browser (the PDF is still a print button). **Not** Steam,
Windows or the Mac App Store. **Not** a rewrite of the character editor: play
mode is additive, and the editor earns its complexity. **Not** a replacement
for physical dice — a roll typed in from real dice is a first-class result,
not a fallback.

**And emphatically not a virtual tabletop.** Roll20 and Foundry are enormous,
and competing with them on maps, tokens and lighting would be a decade of work
to arrive second. What those tools do badly is **be the rules** — they are
canvases that happen to host a system. This app should be the resolution layer
and nothing else: it knows the One Rule, the QR columns and the point economy,
and it should stay the best thing in the world at precisely that. Step 9's maps
and AR are the VTT direction and should be met with suspicion, not enthusiasm.

## What would make this not worth doing

Written down now, while it is cheap to believe:

- **Spike 1 fails** — the paper sheet is genuinely better. This is no longer
  fatal, only narrowing: the app leads with the table, the shared rolls and the
  task-push, and paper keeps the sheet. Worth knowing early all the same.
- **Spike 5 fails** — rooms turn out to be unreliable or expensive for our
  shape. Unlikely on the numbers (we are three orders of magnitude under the
  load D26 sizes for), but it is the one dependency we do not control, and the
  live table is now the centre of the plan rather than an extra.
- **The money is not the point and should not be made the point.** $10/yr at
  Apple's 15% is about $8.50, so a few hundred subscribers is a rounding error.
  Judge this plan on whether it makes the *game* better and the GM's evening
  easier. If revenue ever has to matter, that is a different plan with a
  different price, and pretending otherwise now would distort every decision in
  step 6.
- **Step 6 is the only irreversible one.** A cloud layer carries a bill and a
  support burden forever, for the smallest group of users, and cannot be
  abandoned once a table depends on it. Everything before it can be shipped and
  walked away from; that one cannot. Treat its go/no-go accordingly.
