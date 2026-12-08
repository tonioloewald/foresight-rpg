# ForeSight — plan

*The sequence of work. The **why** stays in `Design Document.md`; the **work**
stays on the board (#4859 and children). This file is the order, and the
reasons for the order.*

## What this is actually for (2026-12-08)

**The goal is interactive simulation, not a virtual tabletop** — owner,
2026-12-08: *"My goal really isn't VTT. I don't even like real TT RPGs. D&D
with miniatures is just an even slower way to play a bad game. I want
interactive simulations and my stack already does all that."*

Earlier drafts of this file had the purpose backwards. They read as *serve
tabletops, with 3D as a suspicious far rung*, and purpose decides what gets
optimised — so that framing would have had us polishing play-by-post while the
actual target went unserved. Corrected, the arc is:

> **ForeSight's rules are the physics of a simulation.** The book is the spec.
> The tabletop phase is how the physics gets calibrated and how the GM tools
> get designed — against humans, cheaply, before there is a world to put them
> in.

**The two halves fit, and neither is much use alone.** The 3D stack has bodies
and no behaviour: the Biped Playground's own stated gap is *"combat,
interaction and NPCs"*. ForeSight has behaviour and no bodies — a resolution
system that prices any action from a score and an ease factor, and a magic
chapter that is a compositional language with a rule for the unpriceable.
**That gap and this system are the same shape.**

What the simulation needs, and where each piece comes from:

| The sim needs | Where it comes from | State |
|---|---|---|
| Physics — resolve actions nobody pre-authored | `resolution.ts`, the point economy, the fundamentals | **exists, pure, checked** — and **already implemented twice**, see #5005 |
| **Calibrated** numbers | **play** — and only play | **the tabletop phase, and nothing else** |
| **GM tools** — nudge plot without hand-building events | task-push, NPC voice, the display | **the tabletop phase, prototyped against humans** |
| Multiplayer plumbing | rooms, the server roll, the log | mostly exists |
| Characters | Gemini → Meshy → Character Builder, ~10k tris, €0.69 | **solved and cheap** |
| Environments, props, scenes | — | **not addressed anywhere yet** |

**So the tabletop work survives the correction, but its justification changes
completely**, and with it what to optimise. Not "be a good VTT" — we are not
making one, and the owner would be a poor judge of one. Instead: **keep the
task vocabulary general**, because it becomes the sim's action API; **keep the
log clean**, because it is the calibration data; and **hold the display
invariant**, because it is what makes a 3D scene merely another renderer
instead of a second product.

### The art-budget argument was wrong, and the real gap is elsewhere

An earlier draft of this file said the step into simulation was *"a content
pipeline, an art budget and an ongoing operation, not more code"*. For
**characters that is now false**, and the post demonstrating it is worth taking
at its word: a Gemini reference image → Meshy (about 80% good first try, 1.5M
triangles) → remesh to **just over 10k triangles** → tosijs-3d's Character
Builder auto-rerigs it, with manual fixes to knee, crotch and foot joints → a
prop in the hand, an animation off the library. **About five minutes of
undivided attention and €0.69 of services per character.** That is a real
pipeline at a genuinely game-ready polygon budget, and it removes the single
biggest cost objection to the whole arc.

Three things it does **not** cover, which is where the real work now is:

- **Environments, props, scenes and levels — untouched.** The post is
  characters and one sword. In most 3D projects environments cost more art
  than characters do, so the cost argument has moved rather than vanished.
- **Interaction.** ~~The Playground lacks combat, interaction and NPCs.~~
  **Out of date by a month** (owner, 2026-12-08): 0.14.0 shipped combat,
  dialogue and NPCs — `npc-brain.ts`, `b3d-npc.ts`, `dialog-placement.ts`,
  ambient people who go about their business, and voices heard from the
  speaker's mouth. So the hole is **narrower and better shaped than I claimed**:
  there is an interaction *structure* with **no resolution system under it** —
  `target.damage?.(this.attackDamage)` is a flat number applied directly, with
  no roll. Structure without physics is exactly the join ForeSight fits.
  (It also means #4990, NPC voices, is largely solved upstream already, and
  that headset panel layout exists, so the VR path is further along than
  assumed.)
- **Convergence worth noting:** `npc-brain.ts` carries the comment *"A seeded
  0..1 generator (mulberry32): no Math.random in a sim."* The same conclusion
  `resolution.ts` reached for dice, arrived at independently. And the sim lane
  is already **narrative-blind** behind a `WorldApi`/`MinSimApi` contract with
  a conformance kit — which is our display invariant, one layer down and
  already enforced.
- **Commercial terms.** The post says nothing about Meshy's or Gemini's
  licensing for generated assets, or the IP status of the designs. Fine for a
  demo; **worth settling before anything ships for money**, and cheap to settle
  now rather than after a few hundred characters exist.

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
| **Server-side rolls and the roll log** | **New, and very small**: one endpoint, one number, one log line. The smallest possible step past a relay, and it is also the calibration data. |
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

### The roll happens on the server, and the log is the whole mechanism

*(#4986.)*

*(Supersedes an earlier commit-reveal scheme in this file. It worked, and it
was the wrong tool — the owner's answer is simpler and solves the problem that
actually occurs.)*

**The server rolls and logs it.** There is then nothing to verify, because the
client never produced a number: `roll(task_id) → result`, recorded. D26 is
relay-only today and names its own cost — *"a client can report a result it
didn't earn"* — but it also says the path stays the same *"when game logic
later runs on the server"*. **A die roll is the smallest possible step past a
relay**: one endpoint, one random number, one log line. No tick loop, no
simulation. We may be the cheapest possible test of that path.

**And the real exploit was never a faked number.** Nobody types "87" when they
rolled 12 — they **roll again**. Faking is rare, awkward and socially
expensive; re-rolling is easy, deniable and the thing people actually do. A
cryptographic proof that *this* roll was honest says nothing about the four
before it. **A count does.**

So the mechanism is not prevention, it is the record: *"a player who rolls
excessively is recorded."* Note the verb. Not blocked, not prevented —
**recorded**. That is this project's oldest rule arriving in a new place:

> **The tool warns, it does not forbid.** The character builder confirms an
> overspend and then lets you overspend. The dice log counts and then lets you
> roll. Cheating at a table is a social problem with a social fix, and the only
> thing software needs to contribute is to stop hiding it.

Two consequences for how the count is surfaced, and they matter more than the
feature: it goes **to the GM, not to the room**, and it is **looked up, not
announced**. A live "Bob has rolled 4 times" banner is an accusation machine
that would poison a friendly table in one evening. The number should exist,
cost nothing, and be there if anyone ever wants it — which is, almost always,
never.

*(`attempt()` already takes a roll rather than making one, so the engine needs
no change: solo play draws from the seeded local generator, a table takes the
server's number, and the rules code cannot tell the difference. Commit-reveal
stays in the back pocket for the one case server rolls cannot serve — wholly
peer-to-peer play with no host — which may never arrive.)*

### The asymmetry that should shape the whole feature

*(#4999.)*

*"In practice players cheat to win, GMs cheat to keep players alive."*

**These are not the same act and must not be built as one.** A player's fudge
is **extractive**: it takes from the table's shared fiction for one person's
benefit, and the others are poorer for it without being asked. A GM's fudge is
**custodial**: the softened blow exists to protect the story and the people
playing it, it is advice printed in the GM section of nearly every RPG ever
published, and at most tables it is not a defect of the craft but part of it.

**A system that prevented GM fudging would be worse than one that prevented
neither.** It would remove the oldest safety valve the hobby has, in the name
of a purity nobody asked for.

So the design is deliberately asymmetric, and the asymmetry is the point:

- **Player rolls** go through the server and are counted. Not to catch anyone —
  just so the number exists.
- **GM rolls are simply not in that system.** Private by default, uncounted,
  unlogged. This is not "fudging support", which would be worse than useless:
  **an app that announced "the GM overrode this roll" would destroy the very
  thing it was trying to permit.** It is an absence. The app does not record
  what it has no business recording.

*(One cost to accept with open eyes: GM rolls staying out of the log means the
playtest data below is player-side only. That is a real loss of calibration
evidence — and it is the correct trade, because data bought by making a GM
feel watched at their own table would poison the source it came from. An
opt-in "log my rolls too" for GMs running deliberate playtests covers the gap
without changing the default.)*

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

## Discord is a scope *reduction*, and it may be the biggest one available

*(#4988.)*

*"This could all be taking place over Discord with the app providing a back
channel."* This sounds like an expansion and is the opposite. Voice, video,
text, presence, identity, notification, history, moderation and the social
graph are **all Discord's problem** and none of them are ours. What is left is
the part Discord cannot do: **the rules, the dice, the sheet, the state and the
display.**

That is a smaller product than the one described above, not a larger one, and
the "back channel" framing is exactly right: the app carries **structured state
alongside a human conversation happening somewhere else.** It should never try
to host the conversation. Every table already has a place to talk, and it is
better at talking than we will ever be.

Worth investigating rather than assuming: Discord's embedded-app surface may be
a **lower-friction way to join a table than the App Store** — no install, the
players are already in the room. If so, the room client has two front doors and
the native app is the one you use at a physical table.

## The shared display is not a virtual tabletop, and the difference is an arrow

*(#4989; NPC voices #4990; heterogeneous clients #5003.)*

*"The big TV replaces a bunch of crap that's a huge pain to marshal, or
sketched notes and no one being quite sure what's happening."*

**The TV's job is agreement, not prettiness.** Those are the two states a table
is otherwise in: a physical layout that is accurate and a nuisance to set up,
move and put away, or narration, where the authoritative state lives in the
GM's head and reaches everyone else lossily. *"No one being quite sure what's
happening"* is not a cosmetic complaint — it is **shared state going
ambiguous**, which is the same failure the roll log fixes one layer down. A
screen rendered from the log makes the state external and common, and costs
nothing to rearrange.

This is cheap, it should come early, and it is categorically different from
Roll20 — **not because it is simpler, but because of which way the arrow
points.**

A virtual tabletop is a **canvas you edit**, and the canvas holds the truth: a
token's position is wherever someone dragged it. A display is a **view you
render**, and the truth lives elsewhere. `tosijs-floorplan` already has exactly
this shape — *"an agent-surface map (plain records) as a floorplan SVG: the
affordance grammar as a pure, dependency-free function. No DOM, no framework"*
— which is to say **state in, picture out, no state of its own.**

**The invariant, and it is the one architectural rule in this document:**

> **The room's log is the truth. Every display is a pure function of it.
> Rules → render, never render → rules.**

Keep that and the 2D table view, a TV in the corner, a 3D scene and anything
later are **the same function with different renderers**, none of which can
drift from the rules or from each other. Break it — let one thing be true only
because it is on the screen — and we have built a virtual tabletop with a
rules plugin, which is the thing worth not building.

It also means the TV view needs no app, no account and no install. It is a URL
the room broadcasts to.

### Heterogeneous clients fall out of the invariant, and that is the whole VR story

*"VR is for when everyone is in a different room and entirely optional… our
stack allows the person playing remotely to use VR and everyone else to use
the 80-inch TV."*

**This is the invariant paying for itself.** If every display is a pure
function of the log, then **clients need not match**: five people around a TV,
one on a phone, one in a headset three time zones away, all rendering the same
state at whatever fidelity their device affords. Not a feature to build — a
consequence of refusing to let any display hold state of its own. Build one
canonical log and the heterogeneity is free; let a scene own a position and
every client must then be the same client.

Two things follow, and both are useful:

- **VR's job here is telepresence, not immersion.** The remote player's actual
  loss is not atmosphere — it is **presence and shared reference**: they cannot
  point at the map, cannot see what others are looking at, cannot be seen
  gesturing. That is what a headset fixes. So the VR client needs the shared
  scene plus **embodied pointing and gaze**, not fidelity. A crude scene with
  good pointing beats a beautiful one with none, which puts the VR path's
  content cost far below what "VR" usually implies.
- **The same records must read two ways.** A VR user is *inside* the scene at
  human scale; a room full of people are looking at a diorama from across a
  room. Those want different projections of one state — a tactical read on the
  TV, a first-person read in the headset — which is exactly what records-in,
  picture-out already gives us, and would be a nightmare under a shared canvas.

**So VR is not a rung on this ladder. It is the cheapest renderer to add once a
3D scene exists, and impossible before** — which means it should never be
planned, funded or argued about separately. It arrives with the scene, or it
does not arrive.

### NPC voices do not need a 3D engine

*"Speech and speech balloons from an NPC, using a voice the GM picks, with
acting instructions."* This is bundled with the simulation in the telling, and
it is **separable and far cheaper than it sounds**: a line of text, a chosen
voice, a direction, and a balloon on the shared display. It works on the 2D
table view, today, with no scene and no avatars — and it is the single feature
most likely to make a remote session feel like a table rather than a call.
Measure latency and per-line cost before promising it live; prepared lines the
GM writes before the session cost nothing and solve most of it.

## The price is a position, and it should be defended as one

*"Die rolling, campaign management, book keeping etc. for $10 per GM per year
is cheaper than the damn stationery."*

**That is the pitch, and it is also a constraint.** It is not a subscription
competing with virtual tabletops on features; it is less than a table spends on
paper, pencils, index cards and a second set of dice. A GM comparing it to the
stationery drawer does not need to be sold anything.

The discipline that follows: **the $10 must not rise.** Any feature that would
force it up is suspect *by that fact alone*, however good it is — because the
moment the price has to be justified by a feature list, we are competing on
feature lists, and that is a competition that ends with a product nobody can
explain. **Tonio's own price argument is the best available defence against
Tonio's own feature list**, and it should be quoted back at this plan whenever
a tempting thing appears.

## The part nobody has mentioned yet: the app is a playtest instrument

This repo's deepest recurring problem is on the record in `CLAUDE.md`: *2004
has editorial quality but **zero table evidence** — it was never playtested.
1986 shipped and got played.* Every calibration item in `REVIEW.md` is waiting
on numbers nobody has, and the 1995 edition is treated as more authoritative
than the 2004 draft for precisely this reason — it had play behind it.

**An app with a server-side roll log can produce that evidence for the first
time since 1986 — and produce it clean.** This is the quiet dividend of rolling
on the server: the log is **authoritative rather than self-reported**, and
self-reported play data is worthless, because people remember and report the
memorable rolls. A server log has no opinion about which rolls were
interesting. Not opinions about whether a rule feels right:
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
9. **The shared display** (#4989, #4990). A read-only URL the room broadcasts to: who is at
   the table, what was asked, what was rolled, what it meant. On a TV in the
   corner or a second browser tab. Rendered from room state as a pure
   function (`tosijs-floorplan`'s shape), no app and no account. NPC speech
   balloons live here. **Cheap, and it could come earlier than its number** if
   spike 5 goes well — it is mostly a second renderer of state we already have.
10. **Later, and a genuine change of category:** a 3D scene and a world sim —
   **and VR arrives with the scene, not after it** (a second camera and input
   on the same records, for whoever is not in the room).
   `tosijs-3d` (0.14.0, Babylon + WebXR), `tosijs-3d-ensemble` (0.10.0, a scene
   format with an editor) and `dramatis3d` (0.1.3, a character creator with CC0
   base data, GLB and VRM out) mean the pieces exist and the asset licensing is
   already solved. **See "the ladder" below before starting any of it.**

## The ladder: every rung must also be a floor

**The direction of travel is up, and that is the correction of 2026-12-08.**
These steps are not a tabletop product with an optional 3D afterthought; they
are the shortest honest route to a simulation, each rung chosen because it
pays for itself on the way.

The distinction that still holds is the one between a **recorder** and a
**simulator**: up to the display the system knows what happened because a
person told it; from the sim onward it must know what things *are* and where.
What has changed is the price of crossing that line. For **characters** it is
about five minutes and €0.69. For **environments** nobody has measured it yet,
and that is now the open cost question rather than art in general.

So the rule stands, with its justification swapped: **each rung must also be a
floor.** Every step has to be a finished, worth-having thing *on the assumption
that everything after it is cancelled* — not because the top is suspect, but
because that is the only way to walk a long road without betting the project on
arriving. A step whose value depends on the next one is not a step, it is a
down payment.

**Correcting myself on VR, twice.** The first draft called it the least
valuable rung because *"a headset isolates, and at a physical table the social
experience is the product"* — reasoning from a product we are not making. The
correction after that still had it as a rung. It is **not a rung at all**: it
is **telepresence for the one player who is not in the room**, a second
renderer of a scene that has to exist anyway, entirely optional, and nearly
free once there is something to render. See the display section above. The
only durable note is that it cannot precede the interaction model, since a VR
build of a world with no NPCs is a demo of an empty room.

**On the MMO — it is a compass, not a destination.** *"GMs let the world sim
do the housekeeping while they nudge plot and character"* is the right dream,
and the reason EverQuest's GM events were rare, enormous and ham-fisted is
exactly diagnosable: **that engine could not resolve anything its designers had
not pre-built**, so a GM could only puppet mobs and spawn loot. ForeSight is
the opposite by construction. The One Rule prices any action from a score and
an ease factor; the magic chapter is a compositional language with a stated
rule for the unpriceable (*name the composition or refuse*). **Generativity is
the asset that makes a GM-nudged sim plausible here and implausible in a system
with three hundred pre-authored spells.**

But an MMO is tens of person-years and an operation that never ends, and the
thing most likely to kill it is starting it. So use it as a **test of whether
the architecture is still honest**: if the rules are pure and every display is
a function of the log, then "more agents, acting" is a change of scale rather
than of kind. The day we cannot imagine doing it, we have broken the invariant
somewhere and should go and find out where.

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

**Not a virtual tabletop** — and after 2026-12-08 that is no longer a scope
boundary we are policing but simply a different product we are not making.
Roll20 and Foundry are canvases that happen to host a system; competing with
them on maps, tokens and lighting would be a decade of work to arrive second
at something the owner does not want. What they do badly is **be the rules**,
and the rules are the whole asset here.

The invariant still does the work, and now for a larger reason: a display
rendered from the log is not a canvas however pretty it gets, **which is
precisely what lets a 3D scene be a renderer rather than a second product**.
The test for any new surface is one question: **if this disagrees with the log,
which one is wrong?** If the answer is ever "the log", stop.

**Also not:** a miniatures or battle-map feature, theatre-of-mind aids, or
anything else whose only customer is a tabletop enthusiast. Not a judgement on
them — just not our user, and we would judge them badly.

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
