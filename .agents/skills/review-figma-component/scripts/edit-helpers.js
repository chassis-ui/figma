// Helpers for a write script on a component page of cx.components.UI.
// This file is not run as it is: copy the helpers a script needs to its top, then write the edits
// below them. Every helper was used on the pages reviewed so far.
//
// Rules for every write script (see ../SKILL.md):
// - A use_figma call is atomic: if the script throws, nothing is saved. So check the state the
//   script expects before each change and `throw` when it differs. Start with one check that
//   fails when the script already ran, so a rerun cannot apply an edit twice.
// - Return what changed, and the sizes of the variants before and after.
// - skillNames: "figma-use,figma-generate-library" for components,
//   "figma-use,figma-generate-design" for Docs frames.

const PAGE = 'Notification'
const page = figma.root.children.find((p) => p.name === PAGE)
await figma.setCurrentPageAsync(page)
const N = (id) => figma.getNodeByIdAsync(id)

// ───────────────────────── components ─────────────────────────

// The unnamed section holds the component sets. Its name stays empty (naming it nests the sets
// in the library menu).
const sec = page.children.find((n) => n.type === 'SECTION' && n.name === '')
const S = (name) => {
  const s = sec.children.find((n) => n.name === name)
  if (!s) throw new Error('set not found: ' + name)
  return s
}
const sizes = () =>
  sec.children
    .map(
      (s) =>
        s.name +
        ':' +
        (s.type === 'COMPONENT_SET' ? s.children : [s])
          .map((v) => Math.round(v.width) + 'x' + Math.round(v.height))
          .join(',')
    )
    .join(' | ')

// Name of the variable behind a binding (a removed variable still has a name here).
const vname = async (a) =>
  a && a.id ? ((await figma.variables.getVariableByIdAsync(a.id))?.name ?? 'MISSING') : null

// Tokens Studio data. Write it BEFORE the Figma binding, for the same token. '' removes a key.
const ts = (n, key, token) => n.setSharedPluginData('tokens', key, token === '' ? '' : `"${token}"`)

// A variable of the tokens library, by its key. Always check the name you got.
const variable = async (key, expectedName) => {
  const v = await figma.variables.importVariableByKeyAsync(key)
  if (v.name !== expectedName) throw new Error(`key ${key} is ${v.name}`)
  return v
}

// Bind a number field. Same variable on all four sides: pass the four fields.
//   ts(frame, 'horizontalPadding', 'space.unit.8'); bind(frame, ['paddingLeft', 'paddingRight'], v)
const bind = (n, fields, v) => {
  for (const f of fields) n.setBoundVariable(f, v)
} // v = null unbinds
const PADDING = ['paddingLeft', 'paddingRight', 'paddingTop', 'paddingBottom']
const RADIUS = ['topLeftRadius', 'topRightRadius', 'bottomLeftRadius', 'bottomRightRadius']
const STROKE = ['strokeTopWeight', 'strokeBottomWeight', 'strokeLeftWeight', 'strokeRightWeight'] // an ellipse or a vector takes 'strokeWeight'

// Bind a fill or a stroke color: paints are read-only arrays, so clone, bind, reassign.
const bindPaint = (n, prop, v) => {
  const paints = JSON.parse(JSON.stringify(n[prop]))
  paints[0] = figma.variables.setBoundVariableForPaint(paints[0], 'color', v)
  n[prop] = paints
}

// A text style or an effect style of the library, by key (or reuse an id that is bound on the page).
//   const st = await figma.importStyleByKeyAsync(key); await loadFonts(t); await t.setTextStyleIdAsync(st.id)
//   await node.setEffectStyleIdAsync(st.id)

// Rename the variant properties and values of a set. map: { 'Old Name': 'new-name' }; every value
// is lowercased. For one value that changes: valueMap { Default: 'basic' }.
const renameVariants = (set, map = {}, valueMap = {}) => {
  for (const v of set.children) {
    v.name = v.name
      .split(', ')
      .map((p) => {
        const i = p.indexOf('=')
        const k = p.slice(0, i)
        const val = p.slice(i + 1)
        return `${map[k] || k}=${valueMap[val] || val.toLowerCase()}`
      })
      .join(', ')
  }
  const names = set.children.map((v) => v.name)
  if (new Set(names).size !== names.length) throw new Error('duplicate variants in ' + set.name)
}
// Rename a BOOLEAN, TEXT or INSTANCE_SWAP property. Returns the new key.
const renameProp = (set, from, to) => {
  const key = Object.keys(set.componentPropertyDefinitions).find((k) => k.split('#')[0] === from)
  if (!key) throw new Error(`no property ${from} on ${set.name}`)
  return set.editComponentProperty(key, { name: to })
}
// Add a property and connect a layer of every variant to it.
//   const key = set.addComponentProperty('icon-instance', 'INSTANCE_SWAP', defaultComponentId)
//   addRef(iconInstance, 'mainComponent', key)     // TEXT: 'characters', BOOLEAN: 'visible'
const addRef = (node, field, key) => {
  node.componentPropertyReferences = Object.assign({}, node.componentPropertyReferences || {}, {
    [field]: key
  })
}
// Show the properties of a nested instance in the panel of the parent: instance.isExposedInstance = true
// Clear the preferred values of an instance swap: set.editComponentProperty(key, { preferredValues: [] })

// ───────────────────────── Docs frames ─────────────────────────

const docs = page.children.find((n) => n.type === 'SECTION' && n.name === 'Docs')
const loadFonts = async (t) => {
  for (const f of t.getRangeAllFontNames(0, t.characters.length)) await figma.loadFontAsync(f)
}
// Text that sits in an Asset instance is a `text#…` property of that instance; other text is set directly.
const setText = async (t, value) => {
  await loadFonts(t)
  const p = t.parent
  if (p.type === 'INSTANCE') {
    const k = Object.keys(p.componentProperties).find((k) => k.startsWith('text#'))
    if (k) {
      p.setProperties({ [k]: value })
      return
    }
  }
  t.characters = value
}
// Insert a clone. clone() puts the copy on the page, so insert it, then give it the sizing of the source.
// Do not clone the first Item Separator of a Tokens frame: it is hidden on purpose, and so is its copy.
const cloneAfter = (source, after) => {
  const c = source.clone()
  after.parent.insertChild(after.parent.children.indexOf(after) + 1, c)
  c.layoutSizingHorizontal = source.layoutSizingHorizontal
  return c
}

// ── Props: Component Prop Card
const chipSlot = (card) => card.children.find((c) => c.type === 'SLOT' && c.name === 'values')
const propName = (card) => card.findOne((n) => n.type === 'TEXT' && n.name === 'Property Name')
// Make the chips of a card say `labels`, with `def` (an index) as the default. A slot card has no chips: [].
const setChips = async (card, labels, def = 0) => {
  const slot = chipSlot(card)
  if (!labels.length) {
    for (const c of [...slot.children]) c.remove()
    return
  }
  while (slot.children.length < labels.length)
    slot.appendChild(slot.children[slot.children.length - 1].clone())
  while (slot.children.length > labels.length) slot.children[slot.children.length - 1].remove()
  for (let i = 0; i < labels.length; i++) {
    const chip = slot.children[i]
    chip.setProperties({ default: i === def ? 'true' : 'false' }) // the variant first: it swaps the text node
    const t = chip.findOne((n) => n.type === 'TEXT')
    await loadFonts(t)
    t.characters = labels[i]
  }
}
// Other parts of a prop card:
//   await setText(propName(card), 'has-separator')
//   await setText(card.findOne((n) => n.name === 'Prop Description Text'), '…')
//   card.setProperties({ 'dependency#288:0': true }); texts named 'dependency' ("type:") and 'condition' ("sent") are set directly
//   icon of the type, property 'prop-type#299:0': variant 2532:50662, boolean 2532:37054, instance 2532:33892, slot 2532:94480
// A new card: clone a card of the same type and add an Item Separator before it when its neighbours have one.

// ── Specs: Component Spec Card (element=true starts a layer; element=false is a block of the card above)
const specSlot = (card) => card.children.find((c) => c.type === 'SLOT' && c.name === 'specs')
const isVar = (r) => r.findOne((n) => n.type === 'TEXT' && n.name === 'variant:') !== null
const rowName = (r) =>
  r.findOne((n) => n.type === 'TEXT' && (n.name === 'Property Name' || n.name === 'variant:'))
    .characters
const rowVal = (r) =>
  r.findOne((n) => n.type === 'TEXT' && (n.name === 'Property Value' || n.name === 'Value'))
    .characters
const row = (card, name) => {
  const r = specSlot(card).children.find((r) => rowName(r) === name)
  if (!r) throw new Error(`no row ${name} in ${card.id}`)
  return r
}
// Set a row. name and value are written as shown: 'fill:' and 'color.x.y'. nw: true = full emphasis
// (a value this block changes), false = dimmed (it repeats the first block). undefined leaves a part as it is.
const setRow = async (r, name, value, nw) => {
  if (nw !== undefined && (r.componentProperties['new-value'].value === 'true') !== nw)
    r.setProperties({ 'new-value': nw ? 'true' : 'false' }) // first: it swaps the text nodes
  const tn = r.findOne(
    (n) => n.type === 'TEXT' && (n.name === 'Property Name' || n.name === 'variant:')
  )
  const tv = r.findOne(
    (n) => n.type === 'TEXT' && (n.name === 'Property Value' || n.name === 'Value')
  )
  if (name !== undefined && tn.characters !== name) {
    await loadFonts(tn)
    tn.characters = name
  }
  if (value !== undefined && tv.characters !== value) {
    await loadFonts(tv)
    tv.characters = value
  }
}
// A new row: clone a row of the same kind (a variant row or a property row) and insert it.
//   const r = row(card, 'fill:').clone(); specSlot(card).appendChild(r); await setRow(r, 'boxShadow:', 'shadow.x.main', true)
//   const v = specSlot(otherCard).children.find(isVar).clone(); specSlot(card).insertChild(0, v); await setRow(v, 'type:', 'basic, attachment')
// Remove a row: row(card, 'opacity:').remove()
// A new block: const b = cloneAfter(anElementFalseCard, card), then set its rows.
const setLayer = async (card, from, to) => {
  const t = card.findOne((n) => n.type === 'TEXT' && n.name === 'Layer Name')
  if (t.characters !== from) throw new Error(`layer of ${card.id} is ${t.characters}`)
  await loadFonts(t)
  t.characters = to
}
const setNumber = async (card, from, to) => {
  const t = card.findOne((n) => n.type === 'TEXT' && n.name === 'Number')
  if (t.characters !== from) throw new Error(`number of ${card.id} is ${t.characters}`)
  await setText(t, to)
}
// The description of a card: on with card.setProperties({ 'description#2219:0': true }), then its text is
// the first visible text of the card that is not the number, the layer name, or inside the slot.
const descNode = (card) =>
  card
    .findAll((t) => t.type === 'TEXT' && t.visible && !['Number', 'Layer Name'].includes(t.name))
    .find((t) => {
      let q = t.parent
      while (q && q.id !== card.id) {
        if (q.type === 'SLOT') return false
        q = q.parent
      }
      return true
    })

// ── Tokens: Component Theming (one group: Color, Typography, Sizing, …)
const tokenSlot = (th) => th.children.find((c) => c.type === 'SLOT' && c.name === 'tokens')
const tokenNames = (r) => r.findAll((n) => n.type === 'TEXT' && n.name === 'Token Name Text') // [token, base]
const tokenFlags = (r) => r.findAll((n) => n.name === 'Color' && n.type === 'RECTANGLE') // [flag of the token, flag of the base]
const tokenRows = (th) => tokenSlot(th).children.filter((c) => tokenNames(c).length === 2)
const setToken = async (r, name, base) => {
  const t = tokenNames(r)
  await setText(t[0], name)
  await setText(t[1], base)
}
// A new row: clone a row that already has the two flags you need, append it, set its texts.
//   const r = tokenRows(color).find((r) => tokenNames(r)[0].characters === 'color.context.default.fg-subtle').clone()
//   tokenSlot(group).appendChild(r); await setToken(r, 'space.context.medium', '{size.unit.16}')
// Change one flag: copy the fills of a flag that has the color you need.
const copyFlag = (to, from) => {
  to.fills = JSON.parse(JSON.stringify(from.fills))
}
// A new group: clone a Component Theming and a VISIBLE Item Separator after the group it follows,
// set its 'Title Text' with setText, then replace its rows.
// A "Component Spec Dependency" child of the slot is a chip over the table. "context: default" is
// meant; "variant: default" is a template leftover, removed with .remove().
