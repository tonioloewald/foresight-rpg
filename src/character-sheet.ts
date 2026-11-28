// <foresight-character-sheet> — the rule-enforcing ForeSight character builder,
// rebuilt on tosijs + tosijs-ui.
//
// LIGHT DOM, DELIBERATELY. The previous version used Shadow DOM to stop its
// generic CSS (body/h1/table/button selectors) colliding with the doc-system
// theme. But tosijs data bindings DO NOT WORK inside a shadow root — a shadow
// component is bound like an <input> (value in, change out), which is useless for
// a composite form. So this uses `static lightStyleSpec`: a stylesheet scoped to
// the tag name, with :host semantics. Isolation now comes from scoping the
// selectors properly rather than from a shadow boundary, which is what the old
// CSS should have done anyway.
//
// Rules live in character-rules.ts (pure, checkable via `bun run check`).
// Persistence lives behind CharacterStore (localStorage now, Firestore later).
// Data (skills, background factors, fields) loads from static/data/*.json — the
// same single source of truth the rules pages render.

import { Component, elements, tosi, vars } from 'tosijs'
import { tosiField, tosiSelect, tosiSegmented, postNotification, TosiDialog } from 'tosijs-ui'
import { SITE_ROOT } from './site-root'
import * as R from './character-rules'
import { LocalCharacterStore, type CharacterStore } from './character-store'

/** Spelled out on the sheet — "ST" means nothing to someone reading a printout. */
const ATTR_NAME: Record<string, string> = {
  ST: 'Strength', CO: 'Coordination', IN: 'Intelligence', PC: 'Perception', WP: 'Willpower',
}

const { div, span, label, input, button, table, thead, tbody, tr, th, td, h3, h4, p, details, summary, textarea, a, section } =
  elements

// One sheet per page in practice; a module-level reactive root keeps binding
// paths simple and stable.
const { fsSheet } = tosi({ fsSheet: { char: R.blankCharacter() as any } })

interface SkillDefRaw extends R.SkillDef {
  name: string
  attributes?: string
  covers?: string
}

export class ForesightCharacterSheet extends Component {
  static preferredTagName = 'foresight-character-sheet'

  static lightStyleSpec = {
    ':host': {
      display: 'block',
      color: vars.tosiText,
      lineHeight: 1.45,
    },
    ':host h3': { margin: `${vars.tosiSpacing} 0 ${vars.tosiSpacing50}`, fontSize: '1.1em' },
    ':host h4': { margin: `${vars.tosiSpacing50} 0`, fontSize: '0.95em', opacity: 0.8 },
    ':host .fs-grid': { display: 'flex', flexWrap: 'wrap', gap: vars.tosiSpacing },
    ':host .fs-panel': {
      border: `1px solid ${vars.tosiBgInset}`,
      borderRadius: '8px',
      padding: vars.tosiSpacing,
      marginBottom: vars.tosiSpacing,
    },
    // The element's no-JS fallback (<p> in character-builder.md) is light-DOM
    // content, and tosijs slots stray children into the first input slot they
    // find — which dropped "needs a browser with JavaScript" inside the
    // Condition panel's Fatigue field. It has done its job by the time this
    // code runs, so it should never be seen.
    ':host tosi-slot[part="input"] > p': { display: 'none' },
    ':host table': { width: '100%', borderCollapse: 'collapse', fontSize: '0.92em' },
    ':host th, :host td': {
      borderBottom: `1px solid ${vars.tosiBgInset}`,
      padding: `${vars.tosiSpacing50} ${vars.tosiSpacing50}`,
      textAlign: 'left',
      verticalAlign: 'middle',
    },
    ':host th': { fontSize: '0.78em', textTransform: 'uppercase', letterSpacing: '0.06em', opacity: 0.7 },
    ':host .fs-num': { textAlign: 'center', width: '3.5em' },
    ':host .fs-step': {
      font: 'inherit',
      cursor: 'pointer',
      border: `1px solid ${vars.tosiBgInset}`,
      background: 'transparent',
      color: 'inherit',
      borderRadius: '4px',
      width: '1.8em',
      lineHeight: 1.3,
    },
    ':host .fs-step:disabled': { opacity: 0.3, cursor: 'default' },
    ':host .fs-score': { fontWeight: 600 },
    ':host .fs-pool': { display: 'flex', gap: vars.tosiSpacing, flexWrap: 'wrap', alignItems: 'baseline' },
    ':host .fs-pool b': { fontSize: '1.3em' },
    ':host .fs-warn': { color: '#c0392b', fontWeight: 600 },
    ':host .fs-chip': {
      display: 'inline-flex',
      gap: '0.3em',
      alignItems: 'center',
      border: `1px solid ${vars.tosiBgInset}`,
      borderRadius: '999px',
      padding: '0.1em 0.6em',
      marginRight: '0.3em',
      marginBottom: '0.3em',
      fontSize: '0.9em',
    },
    ':host .fs-chip button': {
      border: 0,
      background: 'transparent',
      color: 'inherit',
      cursor: 'pointer',
      font: 'inherit',
      opacity: 0.6,
    },
    ':host .fs-muted': { opacity: 0.65 },
    ':host .fs-row': { display: 'flex', gap: vars.tosiSpacing50, alignItems: 'center', flexWrap: 'wrap' },
  }

  private store: CharacterStore = new LocalCharacterStore()
  private SKILLS: Record<string, SkillDefRaw> = {}
  private SKILLNAMES: string[] = []
  private BF_CATALOG: Record<string, any[]> = {}
  private FIELDS: any[] = []
  private TEMPLATES: R.Character[] = []
  private FUNDAMENTALS: string[] = []
  private loaded = false
  private uidc = 1

  private get char() {
    return fsSheet.char.tosi.value as R.Character
  }

  // ── handlers (arrow-function class properties, declared before `content`) ──

  private uid = () => 'b' + this.uidc++

  /** Points left, right now. */
  private get pts() {
    return this.loaded ? R.pools(this.char, this.SKILLS, this.SKILLNAMES).pts : 0
  }

  /**
   * Run a spending action, and if it takes the character into debt for the
   * first time, ask. Declining undoes it.
   *
   * The tool warns, it does not forbid — but going over budget is the one
   * overspend you can make without noticing, because it is the difference
   * between two numbers rather than a rule with a name.
   */
  private async spending(apply: () => void, undo: () => void) {
    const before = this.pts
    apply()
    const after = this.pts
    if (after < 0 && before >= 0) {
      const ok = await TosiDialog.confirm(
        `That takes you ${-after} point${after === -1 ? '' : 's'} over budget. Spend them anyway?`
      )
      if (!ok) {
        undo()
        this.changed()
        return
      }
    }
    this.changed()
  }

  private changed = () => {
    // touch() keeps the bound inputs (name/concept/wound/…) in sync, but the
    // derived views are rendered explicitly: queueRender() dedupes against the
    // component's OWN attribute/value tracking, and our state lives outside it,
    // so a queued render is dropped as "nothing changed". render() is direct.
    fsSheet.char.tosi.touch()
    this.render()
    this.autosave()
  }

  private bumpAttr = (a: string, d: number) => {
    const c = this.char
    const next = (c.buyBonus[a] || 0) + d
    // attributes sell DOWN to the floor (3) as well as buying up
    if ((c.base[a] || 0) + R.conferAttr(c, a) + next < R.ATTR_FLOOR) return
    const prev = c.buyBonus[a] || 0
    void this.spending(
      () => {
        c.buyBonus[a] = next
        R.clampSkills(c, this.SKILLS)
      },
      () => {
        c.buyBonus[a] = prev
        R.clampSkills(c, this.SKILLS)
      }
    )
  }

  /**
   * Step a skill. The ladder has a rung below level 0: **absent**. Stepping down
   * from 0 gives the skill up entirely (back to BEF − 2); stepping up from
   * absent acquires it at level 0, which is what the 3 × cost entry price buys.
   * A conferred skill can't be given up — a factor taught it to you.
   */
  private bumpLevel = async (name: string, d: number) => {
    const c = this.char
    const conf = R.conferSkill(c, name)
    // Un-drop: stepping up on a skill you gave up takes it back.
    if (c.skills[name]?.dropped) {
      if (d < 0) return
      delete c.skills[name]
      if (!R.conferSkill(c, name)) c.skills[name] = { level: 0 }
      this.changed()
      return
    }
    if (!c.skills[name]) {
      if (d < 0) return // already absent
      await this.spending(
        () => { c.skills[name] = { level: 0 } }, // acquire at level 0
        () => { delete c.skills[name] }
      )
      return
    }
    const mx = R.maxLevel(c, this.SKILLS, name)
    let lv = (c.skills[name].level || 0) + d
    if (lv < 0) {
      if (conf > 0) {
        // A factor taught you this, so giving it up is a real decision rather
        // than a mis-click — but it is YOUR sheet, so you may.
        const ok = await TosiDialog.confirm(
          `${name} was taught to you by a background factor. Give it up entirely? You will roll it at BEF −2, and the conferred levels were free, so there is nothing to refund.`
        )
        if (!ok) return
        c.skills[name] = { level: 0, dropped: true }
        this.changed()
        return
      }
      delete c.skills[name] // give it up — back to absent
      this.changed()
      return
    }
    if (conf + lv > mx) lv = Math.max(0, mx - conf)
    const prev = c.skills[name].level || 0
    await this.spending(
      () => { c.skills[name].level = lv },
      () => { c.skills[name].level = prev }
    )
  }

  private applyArchetype = (name: string) => {
    const c = this.char
    c.arch = name
    if (name && R.ARCH[name]) {
      for (const a of R.ATTRS) c.base[a] = R.ARCH[name][a]
      R.clampSkills(c, this.SKILLS)
    }
    this.changed()
  }

  private addBF = async () => {
    const pick = (this.parts.bfPickHost?.querySelector('select') as HTMLSelectElement | null)?.value
    if (!pick) return
    const def = Object.values(this.BF_CATALOG).flat().find((b: any) => b.name === pick) as any
    if (!def) return
    const cat = def.category || 'General'
    const c = this.char
    // One species, one origin is the RULE — but the builder's job is to tell
    // you when you are leaving the rules, not to stop you. See "the tool warns,
    // it does not forbid" in the Design Document.
    if ((cat === 'Species' || cat === 'Origin') && c.bfs.some((b: any) => b.cat === cat)) {
      const ok = await TosiDialog.confirm(
        `A character normally has only one ${cat}, and you already have one. Add ${def.name} anyway?`
      )
      if (!ok) return
    }
    c.bfs.push({ ...def, cat, uid: this.uid() })
    R.clampSkills(c, this.SKILLS)
    this.changed()
  }

  private rmBF = (uid: string) => {
    const c = this.char
    c.bfs = c.bfs.filter((b: any) => b.uid !== uid)
    R.clampSkills(c, this.SKILLS)
    this.changed()
  }

  private moveBF = (uid: string, d: number) => {
    const c = this.char
    const i = c.bfs.findIndex((b: any) => b.uid === uid)
    const j = i + d
    if (i < 0 || j < 0 || j >= c.bfs.length) return
    const tmp = c.bfs[i]
    c.bfs[i] = c.bfs[j]
    c.bfs[j] = tmp
    this.changed()
  }

  private toggleTag = (t: string) => {
    const c = this.char
    const i = c.activeTags.indexOf(t)
    if (i >= 0) c.activeTags.splice(i, 1)
    else c.activeTags.push(t)
    this.changed()
  }

  private addField = async () => {
    const name = ((this.parts.fieldName as any)?.value || '').trim()
    const years = Number((this.parts.fieldYears as any)?.value) || 1
    if (!name) return
    // The Talent is what opens the advanced half of a fundamental. Without it
    // only the minor magics are available — which is a field-level limit, not a
    // limit on the Incantation skill.
    const def = this.FIELDS.find((f: any) => f.name === name)
    if (def?.magic === 'advanced' && !this.char.bfs.some((b: any) => b.name === 'Magical Talent')) {
      const ok = await TosiDialog.confirm(
        `${name} is an advanced fundamental, and normally only a character with the Magical Talent background factor can study one. Take it anyway?`
      )
      if (!ok) return
    }
    if (this.char.field.some((f) => f.name === name)) {
      // Not always a mistake: quirks.md notes Exotic may be taken more than
      // once, each for a different school.
      const ok = await TosiDialog.confirm(`You already have ${name}. Add it a second time?`)
      if (!ok) return
    }
    // Education costs points AND years, always — there is no "creation mode"
    // and "play mode" to switch between. Characters lead lives between
    // adventures: jobs, families, long projects. So the dialog states the
    // years rather than gating on whether the character is "in play", and
    // advances the age if it is a plain number, because that is the same fact
    // written in the other place.
    const age = Number(String(this.char.age).trim())
    const ageing = Number.isFinite(age) && age > 0 ? ` You would be ${age} → ${age + years}.` : ''
    const ok = await TosiDialog.confirm(
      `${years} year${years === 1 ? '' : 's'} of ${name}: ${years * R.FIELD_COST_PER_YEAR} points, and ${
        years === 1 ? 'a year' : `${years} years`
      } of your character's life spent studying it.${ageing} Proceed?`
    )
    if (!ok) return
    if (ageing) this.char.age = String(age + years)
    await this.spending(
      () => { this.char.field.push({ name, years }) },
      () => { this.char.field.splice(this.char.field.findIndex((f) => f.name === name && f.years === years), 1) }
    )
    ;(this.parts.fieldName as any).value = ''
  }

  private addChip = (kind: 'ltf' | 'quirk', partName: string) => {
    const el = this.parts[partName] as any
    const v = (el?.value || '').trim()
    if (!v) return
    ;(this.char as any)[kind].push(v)
    el.value = ''
    this.changed()
  }

  private addAward = () => {
    const note = ((this.parts.awardNote as any)?.value || '').trim()
    // Experience comes in sessions, not in arbitrary slivers: 5 to 25 points,
    // in fives. Clamp rather than refuse — a typed 7 becomes 5, not an error.
    const raw = Number((this.parts.awardAmt as any)?.value) || 0
    if (!raw) return
    const amt = Math.min(25, Math.max(5, Math.round(raw / 5) * 5))
    this.char.awards.push({ note, amt })
    ;(this.parts.awardNote as any).value = ''
    this.changed()
  }

  /**
   * The key this character is known to the store by — set only by an explicit
   * Save or a Load. `null` means "not saved yet".
   *
   * THE BUG THIS FIXES: autosave used to write on every change, keyed by the
   * current name. The name field fires on every keystroke, so typing "Ezekiel"
   * saved E, Ez, Eze, Ezek, Ezeki, Ezekie, Ezekiel — a character list full of
   * the same name being gradually spelled out.
   */
  private savedAs: string | null = null
  private autosaveTimer: ReturnType<typeof setTimeout> | undefined

  private autosave = () => {
    // Only ever UPDATE a character that has been deliberately saved, and only
    // under the name it was saved as. A rename needs an explicit Save, which is
    // also what makes "save as a copy" predictable.
    if (!this.savedAs || this.savedAs !== this.char.name) return
    clearTimeout(this.autosaveTimer)
    this.autosaveTimer = setTimeout(() => void this.store.save(this.char), 400)
  }

  private saveChar = async () => {
    if (!this.char.name.trim()) {
      await TosiDialog.alert('Name the character first.')
      return
    }
    await this.store.save(this.char)
    this.savedAs = this.char.name
    await this.refreshSlots()
    postNotification({ message: `Saved “${this.char.name}”`, duration: 2 })
  }

  private loadChar = async (name: string) => {
    if (!name) return
    const c = await this.store.load(name)
    if (!c) return
    fsSheet.char.tosi.value = { ...R.blankCharacter(), ...c }
    this.savedAs = name
    this.changed()
  }

  /** Step 1 of the Five-Minute Character: pick a template. Loads a ready-made
   *  character as a STARTING POINT — it is an ordinary character afterwards,
   *  fully editable, and is not saved until you save it. */
  private useTemplate = async (name: string) => {
    if (!name) return
    const t = this.TEMPLATES.find((x) => x.name === name)
    if (!t) return
    if (this.char.name && !(await TosiDialog.confirm(`Replace the current character with the ${name} template?`)))
      return
    this.savedAs = null
    fsSheet.char.tosi.value = { ...R.blankCharacter(), ...JSON.parse(JSON.stringify(t)) }
    R.clampSkills(this.char, this.SKILLS)
    this.changed()
    postNotification({ message: `Started from the ${name} template — rename it and make it yours.`, duration: 4 })
  }

  private newChar = async () => {
    if (!(await TosiDialog.confirm('Start a new character? Unsaved changes are lost.'))) return
    this.savedAs = null
    fsSheet.char.tosi.value = R.blankCharacter()
    this.changed()
  }

  private deleteChar = async () => {
    const name = this.char.name
    if (!name) return
    if (!(await TosiDialog.confirm(`Delete “${name}”?`))) return
    await this.store.remove(name)
    this.savedAs = null
    fsSheet.char.tosi.value = R.blankCharacter()
    await this.refreshSlots()
    this.changed()
  }

  private exportChar = () => {
    const name = this.char.name.trim() || 'foresight-character'
    const blob = new Blob([JSON.stringify(this.char, null, 2)], { type: 'application/json' })
    const url = URL.createObjectURL(blob)
    const link = a({ href: url, download: `${name}.json` }) as HTMLAnchorElement
    link.click()
    URL.revokeObjectURL(url)
  }

  private importChar = (ev: Event) => {
    const file = (ev.target as HTMLInputElement).files?.[0]
    if (!file) return
    const reader = new FileReader()
    reader.onload = () => {
      try {
        const parsed = JSON.parse(String(reader.result))
        // A file may hold one character or a whole party — importing fourteen
        // templates one at a time would be a silly way to spend an evening.
        if (Array.isArray(parsed)) {
          const named = parsed.filter((p) => p && typeof p.name === 'string' && p.name)
          void (async () => {
            for (const p of named) await this.store.save({ ...R.blankCharacter(), ...p })
            await this.refreshSlots()
            if (named[0]) {
              fsSheet.char.tosi.value = { ...R.blankCharacter(), ...named[0] }
              this.savedAs = named[0].name // the bulk import saved them all
            }
            this.changed()
            postNotification({ message: `Imported and saved ${named.length} characters.`, duration: 4 })
          })()
          return
        }
        this.savedAs = null // an imported character isn't saved until you save it
        fsSheet.char.tosi.value = { ...R.blankCharacter(), ...parsed }
        this.changed()
      } catch {
        void TosiDialog.alert("That file doesn't look like a ForeSight character.")
      }
    }
    reader.readAsText(file)
  }

  // ── shell ────────────────────────────────────────────────────────────────

  content = () => [
    section(
      { class: 'fs-panel' },
      div(
        { class: 'fs-grid' },
        tosiField({ caption: 'Name', part: 'nameField' }, input({ bindValue: fsSheet.char.name, onInput: this.changed })),
        tosiField({ caption: 'Archetype' }, tosiSelect({ part: 'archPick', placeholder: 'none' })),
        tosiField({ caption: 'Age' }, input({ bindValue: fsSheet.char.age, onInput: this.changed })),
        tosiField({ caption: 'Wealth' }, div({ part: 'wealthHost' }))
      ),
      tosiField(
        { caption: 'Concept' },
        textarea({ bindValue: fsSheet.char.concept, onInput: this.changed, rows: '3', style: { width: '100%' } })
      ),
      div({ class: 'fs-row' }, span({ class: 'fs-muted' }, 'Genre:'), tosiSegmented({ part: 'tagPick', multiple: true })),
      div({ class: 'fs-pool', part: 'pools' })
    ),
    section({ class: 'fs-panel' }, h3('Attributes'), div({ part: 'attrs' })),
    section(
      { class: 'fs-panel' },
      h3('Background Factors'),
      div(
        { class: 'fs-row' },
        div({ part: 'bfPickHost' }),
        button({ class: 'fs-step', style: { width: 'auto', padding: '0 0.7em' }, onClick: () => void this.addBF() }, 'Add'),
        span({ class: 'fs-muted', part: 'slots' })
      ),
      div({ part: 'bfList' })
    ),
    section({ class: 'fs-panel' }, h3('Skills'), div({ part: 'skills' })),
    section(
      { class: 'fs-panel' },
      h3('Fields of Knowledge'),
      div(
        { class: 'fs-row' },
        // `list` must be set as an ATTRIBUTE: HTMLInputElement.list is a
        // read-only property (its getter returns the datalist element), so
        // assigning it as a prop throws and aborts hydration.
        input({
          part: 'fieldName',
          placeholder: 'field',
          apply(el: HTMLElement) {
            el.setAttribute('list', 'fs-field-list')
          },
        }),
        input({ part: 'fieldYears', type: 'number', min: '1', value: '1', class: 'fs-num' }),
        span({ class: 'fs-muted' }, 'years'),
        button({ class: 'fs-step', style: { width: 'auto', padding: '0 0.7em' }, onClick: () => void this.addField() }, 'Add')
      ),
      div({ part: 'fieldList' }),
      div({ part: 'fieldDatalist' })
    ),
    section(
      { class: 'fs-panel' },
      h3('Familiarities & Quirks'),
      div(
        { class: 'fs-row' },
        input({ part: 'ltfIn', placeholder: 'long-term familiarity' }),
        button({ class: 'fs-step', style: { width: 'auto', padding: '0 0.7em' }, onClick: () => this.addChip('ltf', 'ltfIn') }, 'Add')
      ),
      div({ part: 'ltfList' }),
      div(
        { class: 'fs-row' },
        input({ part: 'quirkIn', placeholder: 'quirk / talent' }),
        button({ class: 'fs-step', style: { width: 'auto', padding: '0 0.7em' }, onClick: () => this.addChip('quirk', 'quirkIn') }, 'Add')
      ),
      div({ part: 'quirkList' })
    ),
    section(
      { class: 'fs-panel' },
      h3('Condition'),
      div(
        { class: 'fs-grid' },
        tosiField(
          { caption: 'Wound level (0–6)', type: 'number' },
          input({ type: 'number', min: '0', max: '6', class: 'fs-num', bindValue: fsSheet.char.wound, onInput: this.changed })
        ),
        tosiField(
          { caption: 'Fatigue (0–5)', type: 'number' },
          input({
            type: 'number',
            min: '0',
            max: '5',
            class: 'fs-num',
            bindValue: fsSheet.char.exh.Fatigue,
            onInput: this.changed,
          })
        ),
        // Mana is a POWER POOL, not a skill: a second exhaustion track, gathered
        // by a WP roll and cleared by rest like any other. It used to be a
        // spend-down point pool; pools are gone.
        label(
          { class: 'fs-row', part: 'manaRow' },
          'Mana ',
          input({ type: 'number', min: '0', max: '5', class: 'fs-num', bindValue: fsSheet.char.exh.Mana, onInput: this.changed })
        )
      ),
      p({ class: 'fs-muted', part: 'condNote' })
    ),
    section(
      { class: 'fs-panel' },
      h3('Points Awards'),
      div(
        { class: 'fs-row' },
        input({ part: 'awardNote', placeholder: 'reason' }),
        input({ part: 'awardAmt', type: 'number', class: 'fs-num', value: '5', min: '5', max: '25', step: '5' }),
        button({ class: 'fs-step', style: { width: 'auto', padding: '0 0.7em' }, onClick: this.addAward }, 'Award')
      ),
      div({ part: 'awardList' })
    ),
    section(
      { class: 'fs-panel' },
      h3('Gear'),
      textarea({
        bindValue: fsSheet.char.gear,
        onInput: this.changed,
        rows: '3',
        style: { width: '100%' },
        placeholder: 'Free text for now — a real loadout arrives with the equipment + modifier model.',
      })
    ),
    section(
      { class: 'fs-panel fs-savepanel' },
      h3('Save / Load'),
      div(
        { class: 'fs-row' },
        tosiSelect({ part: 'tmplPick', placeholder: 'start from a template…', onChange: (ev: any) => this.useTemplate(ev.target.value) }),
        tosiSelect({ part: 'slotPick', placeholder: 'saved characters…', onChange: (ev: any) => this.loadChar(ev.target.value) }),
        button({ class: 'fs-step', style: { width: 'auto', padding: '0 0.7em' }, onClick: this.saveChar }, 'Save'),
        button({ class: 'fs-step', style: { width: 'auto', padding: '0 0.7em' }, onClick: this.newChar }, 'New'),
        button({ class: 'fs-step', style: { width: 'auto', padding: '0 0.7em' }, onClick: this.deleteChar }, 'Delete'),
        button({ class: 'fs-step', style: { width: 'auto', padding: '0 0.7em' }, onClick: this.exportChar }, 'Export JSON'),
        label(
          { class: 'fs-step', style: { width: 'auto', padding: '0 0.7em', cursor: 'pointer' } },
          'Import',
          input({ type: 'file', accept: '.json', style: { display: 'none' }, onChange: this.importChar })
        )
      )
    ),
  ]

  // ── data ─────────────────────────────────────────────────────────────────

  private async loadData() {
    try {
      // connectedCallback can fire more than once (the doc-system moves the
      // element), and these catalogues are PUSHED into — so reset them, or
      // every background factor and field appears twice over.
      this.SKILLS = {}
      this.BF_CATALOG = {}
      this.FIELDS = []
      this.TEMPLATES = []
      const [skills, bfs, fields, templates, fundamentals] = await Promise.all(
        ['skills.json', 'background-factors.json', 'fields.json', 'templates.json', 'magic-fundamentals.json'].map((f) =>
          fetch(new URL('data/' + f, SITE_ROOT).href).then((r) => (r.ok ? r.json() : null))
        )
      )
      this.TEMPLATES = Array.isArray(templates) ? templates : []
      for (const s of skills || []) {
        const attrs = String(s.attributes || '')
          .split(/[^A-Z]+/)
          .filter(Boolean)
        this.SKILLS[s.name] = {
          ...s,
          a: attrs.length ? attrs : ['CO'],
          half: Number(s.limit) > 1,
          limit: Number(s.limit) || 1,
          cost: Number(s.cost) || 1,
        }
      }
      this.SKILLNAMES = Object.keys(this.SKILLS).sort()
      for (const b of bfs || []) {
        const cat = b.category || b.cat || 'General'
        ;(this.BF_CATALOG[cat] ||= []).push(b)
      }
      // Magic is FIELDS channelled through a skill: the fundamentals are fields
      // of knowledge (what you can cast), Incantation is the channel (how well),
      // and Mana is a power pool, not a skill. Each fundamental is two fields —
      // Basic, and an Advanced tier that only the Talent opens.
      this.FUNDAMENTALS = (fundamentals || []).map((f: any) => f.name)
      this.FIELDS = [
        ...(fields || []),
        ...(fundamentals || []).flatMap((f: any) => [
          { name: f.name, parent: null, years: f.basicYears ?? 2, thread: 'Magic', tags: ['fantasy'], note: `${f.note || ''} (Basic)`, magic: 'basic' },
          { name: `${f.name} (Advanced)`, parent: f.name, years: f.advancedYears ?? 3, thread: 'Magic', tags: ['fantasy'], note: `${f.note || ''} (Advanced — requires Magical Talent)`, magic: 'advanced' },
        ]),
      ]
      this.loaded = true
      return true
    } catch {
      return false
    }
  }

  private async refreshSlots() {
    const names = await this.store.list()
    const sel = this.parts.slotPick as any
    if (sel) sel.options = names.length ? names.join(',') : ''
  }

  /** Wealth is a seven-rung ladder, not free text: 10 a rung up, 5 back down. */
  private renderWealth() {
    const host = this.parts.wealthHost
    if (!host) return
    const cur = R.wealthTier(this.char)
    const sel = document.createElement('select')
    R.WEALTH.forEach((w, i) => {
      const d = i - R.WEALTH_DEFAULT
      const cost = d === 0 ? 'free' : d > 0 ? `${d * R.WEALTH_UP_COST} pts` : `+${-d * R.WEALTH_DOWN_REFUND} pts back`
      const o = document.createElement('option')
      o.value = w.name
      o.textContent = `${w.name} — ${cost}`
      o.title = w.note
      sel.appendChild(o)
    })
    sel.value = R.WEALTH[cur].name
    sel.onchange = () => {
      const prev = this.char.wealth
      void this.spending(
        () => { this.char.wealth = sel.value },
        () => { this.char.wealth = prev; sel.value = R.WEALTH[R.wealthTier(this.char)].name }
      )
    }
    host.replaceChildren(sel)
    // The <select> is hidden when printing, so the tier NAME has to live in the
    // text beside it or a printed sheet shows only the description.
    const note = document.createElement('small')
    note.className = 'fs-muted'
    note.textContent = ` ${R.WEALTH[cur].name} — ${R.WEALTH[cur].note}`
    host.appendChild(note)
  }

  private refreshTemplates() {
    const sel = this.parts.tmplPick as any
    if (sel) sel.options = this.TEMPLATES.length ? this.TEMPLATES.map((t) => t.name).join(',') : ''
  }

  connectedCallback() {
    super.connectedCallback()
    const arch = this.parts.archPick as any
    if (arch) {
      arch.options = ',' + Object.keys(R.ARCH).join(',')
      arch.addEventListener('change', (ev: any) => this.applyArchetype(ev.target.value))
    }
    const tags = this.parts.tagPick as any
    if (tags) {
      tags.choices = R.ALL_TAGS.join(',')
      tags.value = this.char.activeTags.join(',')
      tags.addEventListener('change', (ev: any) => {
        const picked = String(ev.target.value || '').split(',').filter(Boolean)
        this.char.activeTags = picked
        this.renderBFPicker() // the tags are what filter this list
        this.changed()
      })
    }
    void this.loadData().then(async () => {
      this.refreshTemplates()
      // `whenHydrated` matters: a render queued before hydration completes is
      // dropped by the `hydrated` guard below, and nothing re-queues it.
      try {
        await (this as any).whenHydrated
      } catch {
        /* older builds resolve immediately */
      }
      this.renderBFPicker()
      await this.refreshSlots()
      this.render()
    })
  }

  /**
   * ONE hierarchical picker, not a category select feeding a factor select.
   * The categories are a way of grouping the list, not a decision the player
   * has to make first — picking "Intrinsic" before you can see Gifted is a step
   * that only ever cost time. They survive here as <optgroup> labels.
   */
  private renderBFPicker() {
    const host = this.parts.bfPickHost
    if (!host) return
    const previous = (host.querySelector('select') as HTMLSelectElement | null)?.value
    const sel = document.createElement('select')
    sel.setAttribute('part', 'bfPick')
    let first = ''
    for (const cat of R.BF_CAT) {
      const list = (this.BF_CATALOG[cat] || []).filter((b: any) => R.tagMatch(this.char, b.tags))
      if (!list.length) continue
      const group = document.createElement('optgroup')
      group.label = cat
      for (const b of list) {
        const o = document.createElement('option')
        o.value = b.name
        // the points are the whole point of a factor — show them in the list
        o.textContent = b.grant ? `${b.name} — ${b.grant} pts` : b.name
        group.appendChild(o)
        first ||= b.name
      }
      sel.appendChild(group)
    }
    sel.value = previous && sel.querySelector(`option[value="${CSS.escape(previous)}"]`) ? previous : first
    host.replaceChildren(sel)
  }

  // ── derived rendering ────────────────────────────────────────────────────

  render() {
    super.render()
    if (!this.hydrated) return
    const c = this.char
    const pool = this.loaded ? R.pools(c, this.SKILLS, this.SKILLNAMES) : { pts: 0, granted: 0, spent: 0 }

    // pools + slot budget
    const used = R.usedSlots(c)
    this.parts.pools?.replaceChildren(
      span('Points left ', span({ class: pool.pts < 0 ? 'fs-warn fs-score' : 'fs-score' }, String(pool.pts))),
      span({ class: 'fs-muted' }, ` — granted ${pool.granted} · spent ${pool.spent}`)
    )
    if (this.parts.slots)
      this.parts.slots.replaceChildren(
        span({ class: used > c.slots ? 'fs-warn' : 'fs-muted' }, `${used} / ${c.slots} slots used`)
      )

    this.renderWealth()

    // attributes
    this.parts.attrs?.replaceChildren(
      table(
        thead(
          tr(
            // one heading ABOVE the two name columns (abbr | full name)
            th({ apply: (el: HTMLElement) => el.setAttribute('colspan', '2') }, 'Attribute'),
            th('Base'),
            th('Conferred'),
            th('Bought'),
            th('Cost'),
            th(),
            th('Final')
          )
        ),
        tbody(
          ...R.ATTRS.map((a) => {
            const conf = R.conferAttr(c, a)
            const bought = c.buyBonus[a] || 0
            return tr(
              // abbreviation and name in their OWN columns, so they line up
              td({ class: 'fs-attrabbr' }, a),
              td({ class: 'fs-muted fs-attrname' }, ATTR_NAME[a] || ''),
              td({ class: 'fs-num' }, String(c.base[a] || 0)),
              td({ class: 'fs-num' }, conf ? `+${conf}` : '—'),
              td({ class: 'fs-num' }, bought ? `+${bought}` : '—'),
              td({ class: 'fs-num fs-muted' }, String(R.attrBuySpend(c, a))),
              td(
                button(
                  {
                    class: 'fs-step',
                    onClick: () => this.bumpAttr(a, -1),
                    // An archetype is a STARTING SHAPE, not a straitjacket: you
                    // may sell any attribute down to the human floor and spend
                    // the refund elsewhere. (Only the floor stops you.)
                    disabled: R.finalAttr(c, a) <= R.ATTR_FLOOR,
                  },
                  '−'
                ),
                ' ',
                button({ class: 'fs-step', onClick: () => this.bumpAttr(a, 1) }, '+')
              ),
              td({ class: 'fs-num fs-score' }, String(R.finalAttr(c, a)))
            )
          })
        )
      )
    )

    // background factors, in order (order matters — later factors build on earlier)
    this.parts.bfList?.replaceChildren(
      c.bfs.length
        ? table(
            thead(tr(th('#'), th('Factor'), th('Category'), th('Grants'), th())),
            tbody(
              ...c.bfs.map((b: any, i: number) =>
                tr(
                  td({ class: 'fs-muted' }, String(i + 1)),
                  td(b.name, b.free ? span({ class: 'fs-muted' }, ' (free)') : ''),
                  td({ class: 'fs-muted' }, b.cat || ''),
                  td(
                    { class: 'fs-muted' },
                    [
                      b.grant ? `${b.grant} pts` : '',
                      b.attrs ? Object.entries(b.attrs).map(([k, v]) => `${k}+${v}`).join(' ') : '',
                      b.skills ? Object.keys(b.skills).length + ' skills' : '',
                      b.fields?.length ? b.fields.length + ' fields' : '',
                    ]
                      .filter(Boolean)
                      .join(' · ')
                  ),
                  td(
                    button({ class: 'fs-step', onClick: () => this.moveBF(b.uid, -1), disabled: i === 0 }, '↑'),
                    ' ',
                    button({ class: 'fs-step', onClick: () => this.moveBF(b.uid, 1), disabled: i === c.bfs.length - 1 }, '↓'),
                    ' ',
                    button({ class: 'fs-step', onClick: () => this.rmBF(b.uid) }, '×')
                  )
                )
              )
            )
          )
        : p({ class: 'fs-muted' }, 'No background factors yet — this is where your initial build points come from, and most of your skills. Factors can also be conferred later, to reflect long downtime or a change of life.')
    )

    // skills, filtered by the active content tags
    const names = this.SKILLNAMES.filter((n) => R.tagMatch(c, this.SKILLS[n].tags))
    this.parts.skills?.replaceChildren(
      table(
        thead(tr(th('Skill'), th('Formula'), th('Conf.'), th('Level'), th(), th('Max'), th('Score'), th('BEF'))),
        tbody(
          ...names.map((n) => {
            const conf = R.conferSkill(c, n)
            const has = R.hasSkill(c, n)
            const lv = (c.skills[n] && c.skills[n].level) || 0
            const mx = R.maxLevel(c, this.SKILLS, n)
            const atCap = conf + lv >= mx
            const bef = R.skillBef(c, this.SKILLS, n)
            return tr(
              td(n),
              td({ class: 'fs-muted' }, this.SKILLS[n].formula || ''),
              td({ class: 'fs-num' }, conf ? `+${conf}` : '—'),
              // the TOTAL, not just what was bought: "0" next to a +2 read as
              // nearly-absent when the character is actually trained
              td({ class: has ? 'fs-num' : 'fs-num fs-muted' }, has ? String(conf + lv) : 'absent'),
              td(
                button(
                  { class: 'fs-step', onClick: () => void this.bumpLevel(n, -1), disabled: !R.hasSkill(c, n) },
                  '−'
                ),
                ' ',
                button({ class: 'fs-step', onClick: () => void this.bumpLevel(n, 1), disabled: atCap && R.hasSkill(c, n) }, '+')
              ),
              td({ class: 'fs-num fs-muted' }, String(mx)),
              // A skill you HAVE should read louder than one you don't. Absent
              // rows are faded, not flagged: there is nothing wrong with not
              // having a skill, and in red the absent values were shouting over
              // the real ones.
              td({ class: has ? 'fs-num fs-score' : 'fs-num fs-muted' }, String(R.score(c, this.SKILLS, n))),
              // Absent: show the EFFECTIVE ease factor, with what it would be
              // if you had the skill in parentheses. "3 (−2)" read as though
              // the penalty had still to be applied; 3 already is the answer.
              td(
                { class: 'fs-num fs-muted' },
                has ? String(bef) : `${bef} (${Number(this.SKILLS[n].bef) || 5})`
              )
            )
          })
        )
      )
    )

    // fields (bought + conferred), plus a datalist from fields.json
    const conferred = R.conferFields(c)
    this.parts.fieldList?.replaceChildren(
      div(
        ...c.field.map((f: any, i: number) =>
          span(
            { class: 'fs-chip' },
            `${f.name} (${f.years}y)`,
            button({ onClick: () => (c.field.splice(i, 1), this.changed()) }, '×')
          )
        ),
        ...conferred.map((f) => span({ class: 'fs-chip fs-muted' }, `${f.name} (${f.years}y — ${f.src})`)),
        // Basic Metamagic is free to any magician and so is never bought —
        // but a sheet is for USE, so a caster's sheet has to say they have it.
        ...(R.hasSkill(c, 'Incantation') && !c.field.some((f: any) => f.name === 'Metamagic')
          ? [span({ class: 'fs-chip fs-muted' }, 'Metamagic, Basic (free to any magician)')]
          : [])
      )
    )
    if (this.parts.fieldDatalist && this.FIELDS.length) {
      const dl = document.createElement('datalist')
      dl.id = 'fs-field-list'
      for (const f of this.FIELDS.filter((f: any) => R.tagMatch(c, f.tags))) {
        const o = document.createElement('option')
        o.value = f.name
        dl.appendChild(o)
      }
      this.parts.fieldDatalist.replaceChildren(dl)
    }

    // chips
    const chips = (kind: 'ltf' | 'quirk') =>
      (c as any)[kind].map((v: string, i: number) =>
        span({ class: 'fs-chip' }, v, button({ onClick: () => ((c as any)[kind].splice(i, 1), this.changed()) }, '×'))
      )
    this.parts.ltfList?.replaceChildren(div(...chips('ltf')))
    this.parts.quirkList?.replaceChildren(div(...chips('quirk')))

    // awards
    this.parts.awardList?.replaceChildren(
      div(
        ...c.awards.map((aw: any, i: number) =>
          span(
            { class: 'fs-chip' },
            `${aw.note || 'award'}: ${aw.amt}`,
            button({ onClick: () => (c.awards.splice(i, 1), this.changed()) }, '×')
          )
        )
      )
    )

    // condition note — wound/exhaustion penalties are the same number as the level
    const w = Number(c.wound) || 0
    const f = Number(c.exh?.Fatigue) || 0
    this.parts.condNote?.replaceChildren(
      span(
        w || f
          ? `Penalty −${w} from wounds, −${f} from fatigue (levels apply to everything; 4 = incapacitated).`
          : 'Unhurt and rested.'
      )
    )
  }
}

// The tag comes from `static preferredTagName` above. Passing `tag` here was
// deprecated in tosijs 1.10 and warns in the console, and the two could
// disagree — so the class owns the name and this just registers it.
export const foresightCharacterSheet = ForesightCharacterSheet.elementCreator()
