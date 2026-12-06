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

## The governing order: the free tier owes the paid tier nothing

Everything in steps 2–5 below **is** the free tier, and none of it needs an
account, a server, a bill, or anyone's permission. The entire paid tier is step
6. Two consequences, and they decide the whole shape of this plan:

- **We can ship a complete, useful, finished app before writing a line of
  account code.** Not a teaser with a login wall — the whole book, the whole
  character engine, play mode, customisation, on a phone, offline.
- **If the cloud layer slips a year, nothing is stranded.** The one genuinely
  blocked piece (per-campaign permissions, #4862) is also the last piece.

This is the opposite of the usual order, where the login screen is built first
and the thing people came for is built last against whatever the auth model
turned out to allow. Here the unblocked work is front-loaded and the risky work
is back-loaded, so every step ships something a person can use.

## What is actually new work

Worth being precise, because the list is shorter than the ambition suggests:

| | |
|---|---|
| **The app shell** | **Configuration, not code.** tosijs-native runs the existing web app in the platform's own web view. One `tosijs-native.config.ts`, one build command. |
| **The book in the app** | **Already built.** The site is the app; 70 static pages and the ePub come out of every build today. |
| **Local storage** | **Already built.** `localStorage` in a web view persists, behind a seam that already exists. |
| **Play mode** | **New, and the only substantial new UI in the plan.** |
| **Customisation overlays** | **New, and the riskiest data decision here.** |
| **Accounts, campaigns, invites** | **New, and the only blocked part.** |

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

1. **Does tapping a skill beat a paper sheet?** Play mode at a real table, in a
   phone browser, before any native work. **This is the go/no-go for the whole
   programme**, and the honest possible answer is *"the sheet was fine on paper
   and only the dice wanted automating"* — which would be a good thing to find
   out for the price of step 2 rather than the price of all of it.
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
5. **Customisation overlays, local only** (#4863). A GM builds a setting on
   their own device: add, hide and patch entries in any collection, resolved at
   **read time** over `static/data/*.json`, never a fork. Deliberately before
   the cloud, because this is the riskiest data decision in the plan and
   syncing a wrong one makes it permanent for other people.
6. **Accounts, campaigns, invites** (#4862, #4864). Gated on spike 3. The lapse
   decision below must be made *before* this ships, not after someone's table
   discovers it.
7. **Android** (#4861). When #4866 lands upstream; by sideload before then.
8. **Later: tactical maps and AR boards.** `tosijs-gametiles` and
   `tosijs-floorplan` already exist in the ecosystem — read them before writing
   anything here.

## Decisions owed by the owner, not by code

| Decision | Why it cannot wait for the code |
|---|---|
| **What happens when a paying GM lapses** | A free player's campaign data lives in the GM's account, so this cliff is pointed at the people who did not pay. Recommendation: a player always keeps an exportable copy of **their own character**, unconditionally. |
| **Does the app carry the book, or link to it?** | Decides the bundle, the icon budget and whether the ePub matters on a phone. |
| **Telemetry opt-in wording** | It is the difference between a playtest instrument and surveillance, and it has to be written before the first build that could collect anything. |
| **Does Android wait for Play, or ship by sideload?** | Changes what can be announced, and the billing path differs per store. |

## Scope

**Not** a second codebase — if a feature needs one, it is the wrong feature.
**Not** a headless browser (the PDF is still a print button). **Not** Steam,
Windows or the Mac App Store. **Not** a rewrite of the character editor: play
mode is additive, and the editor earns its complexity. **Not** a replacement
for physical dice — the app serves a table and does not host one.

## What would make this not worth doing

Written down now, while it is cheap to believe:

- **Spike 1 fails.** The paper sheet is fine and only the dice wanted
  automating. Then build the dice roller, stop, and count the two days well
  spent.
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
