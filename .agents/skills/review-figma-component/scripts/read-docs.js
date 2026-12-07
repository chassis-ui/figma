// Read-only: the Props, Specs, Tokens and Variants frames of one page, as compact text.
// Set PAGE and FRAMES, then pass the whole file as `code` to use_figma (skillNames: "figma-use").
//
// FULL = false  long texts are cut to their start and end with the length in brackets: enough to
//               compare with the site (same length and same ends = the same text).
// FULL = true   every text in full. Use it for the readback after the fixes, when the site tab is
//               written from it.
// IDS = true    prints the node id of every card, for an edit that follows in the same turn.
//               Node ids are for this run only: never store them.
//
// Output conventions:
//   Props    ### name: type @dependency condition :: *default, value, value :: description
//   Specs    ### N. Layer Name / DESC text / @variant: value / property: value
//            _property: value   a dimmed row (it repeats the value of the first block)
//            --block            a block of the card above (same layer, another variant)
//   Tokens   flag token | flag base      flags: granular, shared, semantic, base, value
//            CHIP [...] context: default   a chip over the table (see the comment in the code)
//   Variants T: a title, B: a body text (length:start…end when FULL is false)
const PAGE = 'Notification'
const FRAMES = ['Props', 'Specs', 'Tokens', 'Variants']
const FULL = false
const IDS = false
const MAX = 46000

const page = figma.root.children.find((p) => p.name === PAGE)
await figma.setCurrentPageAsync(page)
const docs = page.children.find((n) => n.type === 'SECTION' && n.name === 'Docs')
if (!docs) return 'The page has no Docs section.'
const out = ['DOCS FRAMES: ' + docs.children.map((n) => n.name).join(' | ')]
const short = (s) =>
  FULL || s.length <= 100 ? s : s.slice(0, 70) + '…' + s.slice(-20) + `(${s.length})`
const id = (n) => (IDS ? ' ' + n.id : '')
const visIn = (n, root) => {
  let p = n
  while (p && p.id !== root.id) {
    if (!p.visible) return false
    p = p.parent
  }
  return true
}
const text = (n, name) => n.findOne((x) => x.type === 'TEXT' && x.name === name)?.characters
const FLAG = {
  success: 'granular',
  info: 'shared',
  warning: 'semantic',
  danger: 'base',
  default: 'value'
}
const flagOf = async (c) => {
  const a = c.fills[0]?.boundVariables?.color
  if (!a) return '?'
  const v = await figma.variables.getVariableByIdAsync(a.id)
  const m = v.name.match(/color\/context\/([^/]+)\//)
  return m ? FLAG[m[1]] || m[1] : v.name
}
const intro = (f) =>
  f.findOne((n) => n.type === 'TEXT' && n.name === 'Content Body Text')?.characters || ''

for (const name of FRAMES) {
  const f = docs.children.find((n) => n.name === name)
  if (!f) {
    out.push(`\n===== ${name}: no frame`)
    continue
  }
  out.push(`\n===== ${name}\nINTRO ${short(intro(f))}`)

  if (name.startsWith('Props')) {
    for (const c of f.findAll(
      (n) => n.type === 'INSTANCE' && (n.name === 'Component Prop Card' || n.name === 'Spec Meta')
    )) {
      if (!visIn(c, f)) continue
      if (c.name === 'Spec Meta') {
        out.push(`\n## ${text(c, 'Title Text')} :: ${short(text(c, 'Body Text') || '')}`)
        continue
      }
      const dep = c.componentProperties['dependency#288:0']?.value
      const slot = c.children.find((x) => x.type === 'SLOT' && x.name === 'values')
      const chips = slot
        ? slot.children
            .map(
              (ch) =>
                (ch.componentProperties.default?.value === 'true' ? '*' : '') +
                ch.findOne((n) => n.type === 'TEXT')?.characters
            )
            .join(', ')
        : ''
      out.push(
        `###${id(c)} ${text(c, 'Property Name')}: ${text(c, 'Property Type')}${dep ? ` @${text(c, 'dependency')} ${text(c, 'condition')}` : ''} :: ${chips || '(no chips)'} :: ${short(text(c, 'Prop Description Text') || '')}`
      )
    }
  }

  if (name === 'Specs') {
    const legend = f.findOne((n) => n.type === 'TEXT' && n.name === 'Content Detail Text')
    if (legend && FULL) out.push('LEGEND ' + legend.characters)
    const slotOf = (card) => card.children.find((c) => c.type === 'SLOT' && c.name === 'specs')
    const isVar = (r) => r.findOne((n) => n.type === 'TEXT' && n.name === 'variant:') !== null
    const rowName = (r) =>
      r.findOne((n) => n.type === 'TEXT' && (n.name === 'Property Name' || n.name === 'variant:'))
        ?.characters
    const rowVal = (r) =>
      r.findOne((n) => n.type === 'TEXT' && (n.name === 'Property Value' || n.name === 'Value'))
        ?.characters
    const descNode = (card) =>
      card
        .findAll(
          (t) => t.type === 'TEXT' && t.visible && !['Number', 'Layer Name'].includes(t.name)
        )
        .find((t) => {
          let q = t.parent
          while (q && q.id !== card.id) {
            if (q.type === 'SLOT') return false
            q = q.parent
          }
          return true
        })
    for (const n of f.findAll(
      (x) =>
        x.type === 'INSTANCE' &&
        ['Component Spec Card', 'Spec Meta', 'Spec Callout'].includes(x.name)
    )) {
      if (!visIn(n, f)) continue
      if (n.name === 'Spec Meta') {
        out.push(`\n## ${text(n, 'Title Text')} :: ${short(text(n, 'Body Text') || '')}`)
        continue
      }
      if (n.name === 'Spec Callout') {
        out.push(
          'CALLOUT ' +
            n
              .findAll((t) => t.type === 'TEXT')
              .map((t) => short(t.characters))
              .join(' | ')
        )
        continue
      }
      const cp = n.componentProperties
      if (cp['element#2202:0'].value) {
        out.push(`###${id(n)} ${text(n, 'Number')}. ${text(n, 'Layer Name')}`)
        if (cp['description#2219:0'].value) out.push('DESC ' + (descNode(n)?.characters ?? '?'))
      } else out.push('--block' + id(n))
      const sl = slotOf(n)
      if (!sl || !sl.visible) continue
      for (const r of sl.children)
        out.push(
          isVar(r)
            ? `@${rowName(r)} ${rowVal(r)}`
            : `${r.componentProperties['new-value']?.value === 'true' ? '' : '_'}${rowName(r)} ${rowVal(r)}`
        )
    }
  }

  if (name === 'Tokens') {
    const meta = f.findOne((n) => n.type === 'INSTANCE' && n.name === 'Spec Meta')
    if (meta)
      out.push(`META ${text(meta, 'Title Text')} :: ${short(text(meta, 'Body Text') || '')}`)
    for (const th of f.findAll((n) => n.type === 'INSTANCE' && n.name === 'Component Theming')) {
      if (!visIn(th, f)) continue
      const slot = th.children.find((c) => c.type === 'SLOT')
      const heading = slot?.children.find((c) => c.name === 'Heading')
      out.push(
        `\n###${id(th)} ${text(th, 'Title Text')}${
          heading
            ? ' [' +
              heading
                .findAll((t) => t.type === 'TEXT')
                .map((t) => t.characters)
                .join(' | ') +
              ']'
            : ''
        }`
      )
      if (!slot) continue
      for (const r of slot.children) {
        if (r.name === 'Heading') continue
        const t = r.findAll((n) => n.type === 'TEXT' && n.name === 'Token Name Text')
        // A "Component Spec Dependency" chip over the table. "context: default" says which context the
        // rows are for. "variant: default" is a template leftover: propose removing it.
        if (t.length < 2) {
          out.push(
            `CHIP [${r.name}]${r.visible ? '' : ' hidden'} ` +
              r
                .findAll((n) => n.type === 'TEXT')
                .map((x) => x.characters)
                .join(' ')
          )
          continue
        }
        const fl = r.findAll((n) => n.name === 'Color' && n.type === 'RECTANGLE')
        out.push(
          `${fl[0] ? await flagOf(fl[0]) : 'NOFLAG'} ${t[0].characters} | ${fl[1] ? await flagOf(fl[1]) : 'NOFLAG'} ${short(t[1].characters.replace(/\n/g, ' / '))}`
        )
      }
    }
  }

  if (name === 'Variants') {
    for (const t of f.findAll(
      (n) => n.type === 'TEXT' && (n.name === 'Title Text' || n.name === 'Body Text')
    )) {
      if (!visIn(t, f)) continue
      const s = t.characters
      if (t.name === 'Title Text') out.push('T: ' + s)
      else
        out.push(
          'B: ' + (FULL || s.length <= 60 ? s : `${s.length}:${s.slice(0, 30)}…${s.slice(-20)}`)
        )
    }
  }
}
const result = out.join('\n')
return result.length > MAX
  ? result.slice(0, MAX) +
      '\n…TRUNCATED at ' +
      MAX +
      ' of ' +
      result.length +
      ' (read fewer FRAMES per call)'
  : result
