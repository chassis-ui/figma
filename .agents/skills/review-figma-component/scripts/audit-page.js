// Read-only audit of one component page of cx.components.UI.
// Set PAGE, then pass this whole file as `code` to use_figma (skillNames: "figma-use").
// It changes nothing. The output is text: one block per component set.
//
// Flags it prints:
//   NOT-LOWERCASE / OPTION-NOT-LOWERCASE   a property name or a variant value with capitals
//   BOOLEAN-WITHOUT-PREFIX                 a BOOLEAN property that does not start with has- or is-
//   RAW <layer>: gap= padding= radius=...  a value with no variable (fill, stroke, textStyle too)
//   LEFTOVER-gap                           an unbound gap on a frame with one child or none
//   TS-ONLY                                Tokens Studio data with no Figma binding (or a hidden paint)
//   FIGMA-ONLY                             a Figma binding with no Tokens Studio data
//   MISMATCH                               the plugin data and the Figma binding name different tokens
//   STALE sizing                           a `sizing` key that disagrees with `width` / `height`
//   REMOVED-VARIABLE                       a bound variable that is no longer in the tokens library
//   DEFAULT-NAME                           a layer named "Frame 12", "Vector 3", ...
// Bindings inside nested instances are not listed (they belong to the nested component); only
// the instance node itself is, because its overrides are part of this component.
const PAGE = 'Notification'
const MAX = 40000

const page = figma.root.children.find((p) => p.name === PAGE)
if (!page)
  return 'No page named ' + PAGE + '. Pages: ' + figma.root.children.map((p) => p.name).join(' | ')
await figma.setCurrentPageAsync(page)
const out = []
out.push(
  'PAGE ' +
    page.id +
    ' children: ' +
    page.children.map((n) => `${n.type} "${n.name}" ${n.id}`).join(' | ')
)
const docs = page.children.find((n) => n.type === 'SECTION' && n.name === 'Docs')
out.push('DOCS: ' + (docs ? docs.children.map((n) => `${n.name} ${n.id}`).join(' | ') : 'none'))

const vars = new Map()
const vname = async (a) => {
  if (!a || !a.id) return null
  if (!vars.has(a.id)) vars.set(a.id, await figma.variables.getVariableByIdAsync(a.id))
  const v = vars.get(a.id)
  return v ? v.name : '?'
}
const styles = new Map()
const sname = async (id) => {
  if (!styles.has(id)) {
    const s = await figma.getStyleByIdAsync(id)
    styles.set(id, s ? s.name : '?')
  }
  return styles.get(id)
}
// Tokens Studio key -> the Figma fields it covers
const TSMAP = {
  fill: ['fill'],
  borderColor: ['stroke'],
  itemSpacing: ['itemSpacing'],
  horizontalPadding: ['paddingLeft', 'paddingRight'],
  verticalPadding: ['paddingTop', 'paddingBottom'],
  spacing: ['paddingLeft', 'paddingRight', 'paddingTop', 'paddingBottom'],
  paddingLeft: ['paddingLeft'],
  paddingRight: ['paddingRight'],
  paddingTop: ['paddingTop'],
  paddingBottom: ['paddingBottom'],
  borderRadius: ['topLeftRadius'],
  borderRadiusTopLeft: ['topLeftRadius'],
  borderRadiusTopRight: ['topRightRadius'],
  borderRadiusBottomLeft: ['bottomLeftRadius'],
  borderRadiusBottomRight: ['bottomRightRadius'],
  borderWidth: ['strokeTopWeight', 'strokeWeight'],
  borderWidthTop: ['strokeTopWeight'],
  borderWidthBottom: ['strokeBottomWeight'],
  borderWidthLeft: ['strokeLeftWeight'],
  borderWidthRight: ['strokeRightWeight'],
  width: ['width'],
  height: ['height'],
  sizing: ['width', 'height'],
  minWidth: ['minWidth'],
  minHeight: ['minHeight'],
  maxWidth: ['maxWidth'],
  maxHeight: ['maxHeight'],
  typography: ['textStyle'],
  boxShadow: ['effectStyle'],
  opacity: ['opacity'],
  textDecoration: ['textDecoration']
}
const info = async (n, inInstance) => {
  const b = {}
  const bv = n.boundVariables || {}
  for (const k of Object.keys(bv)) {
    const v = bv[k]
    if (Array.isArray(v)) continue
    if (v && v.id) b[k] = await vname(v)
  }
  if ('fills' in n && n.fills !== figma.mixed) {
    const f = n.fills.filter((x) => x.visible !== false)
    if (f.length) {
      const a = f[0].boundVariables?.color
      b.fill = a ? await vname(a) : f[0].type === 'SOLID' ? 'RAW' : f[0].type
    }
  }
  if ('strokes' in n && n.strokes.filter((x) => x.visible !== false).length) {
    const a = n.strokes[0].boundVariables?.color
    b.stroke = a ? await vname(a) : 'RAW'
  }
  if ('effectStyleId' in n && n.effectStyleId) b.effectStyle = await sname(n.effectStyleId)
  else if ('effects' in n && n.effects.filter((e) => e.visible !== false).length) b.effects = 'RAW'
  if (n.type === 'TEXT') {
    b.textStyle =
      n.textStyleId && n.textStyleId !== figma.mixed ? await sname(n.textStyleId) : 'RAW'
    if (n.textDecoration !== figma.mixed && n.textDecoration !== 'NONE')
      b.decoration = n.textDecoration
  }
  const raw = []
  if ('layoutMode' in n && n.layoutMode !== 'NONE') {
    if (n.itemSpacing > 0 && !b.itemSpacing && n.primaryAxisAlignItems !== 'SPACE_BETWEEN')
      raw.push(`${n.children.length > 1 ? 'gap' : 'LEFTOVER-gap'}=${n.itemSpacing}`)
    for (const p of ['paddingLeft', 'paddingRight', 'paddingTop', 'paddingBottom'])
      if (n[p] > 0 && !b[p]) raw.push(`${p}=${n[p]}`)
  }
  if ('topLeftRadius' in n && n.topLeftRadius > 0 && !b.topLeftRadius)
    raw.push(`radius=${n.topLeftRadius}`)
  if (
    b.stroke &&
    !b.strokeTopWeight &&
    !b.strokeWeight &&
    !b.strokeBottomWeight &&
    !b.strokeLeftWeight &&
    n.type !== 'VECTOR'
  )
    raw.push(`strokeWeight=${String(n.strokeWeight)}`)
  if ('minWidth' in n && n.minWidth && !b.minWidth) raw.push(`minWidth=${n.minWidth}`)
  if ('minHeight' in n && n.minHeight && !b.minHeight) raw.push(`minHeight=${n.minHeight}`)
  if ('maxWidth' in n && n.maxWidth && !b.maxWidth) raw.push(`maxWidth=${n.maxWidth}`)
  if ('opacity' in n && n.opacity < 1 && !b.opacity) raw.push(`opacity=${n.opacity.toFixed(2)}`)
  if (b.fill === 'RAW' && !(inInstance && n.type === 'VECTOR')) raw.push('fill')
  if (b.stroke === 'RAW') raw.push('stroke')
  if (b.textStyle === 'RAW') raw.push('textStyle')
  if (b.effects === 'RAW') raw.push('effects')
  if (/^(Frame|Group|Rectangle|Vector|Ellipse|Line) \d+$/.test(n.name)) raw.push('DEFAULT-NAME')
  const ts = {}
  for (const k of n.getSharedPluginDataKeys('tokens')) {
    if (['hash', 'version'].includes(k) || /_original$/.test(k)) continue
    const v = n.getSharedPluginData('tokens', k)
    if (v && v !== 'none' && v !== '"none"') ts[k] = v.replace(/^"|"$/g, '')
  }
  const mism = []
  for (const [k, tok] of Object.entries(ts)) {
    const targets = TSMAP[k]
    if (!targets) {
      mism.push(`TS?${k}=${tok}`)
      continue
    }
    const fig = targets.map((t) => b[t]).find(Boolean)
    if (!fig || fig === 'RAW') mism.push(`TS-ONLY ${k}=${tok}`)
    else if (fig.replace(/\//g, '.') !== tok) mism.push(`MISMATCH ${k}: ts ${tok} figma ${fig}`)
  }
  if (ts.sizing && (ts.width || ts.height) && ts.sizing !== (ts.width || ts.height))
    mism.push(`STALE sizing=${ts.sizing} vs ${ts.width || ts.height}`)
  const covered = new Set(Object.keys(ts).flatMap((k) => TSMAP[k] || []))
  for (const k of [
    'fill',
    'stroke',
    'itemSpacing',
    'paddingLeft',
    'paddingTop',
    'topLeftRadius',
    'strokeTopWeight',
    'minWidth',
    'minHeight',
    'width',
    'height',
    'textStyle',
    'effectStyle',
    'opacity'
  ]) {
    if (
      b[k] &&
      b[k] !== 'RAW' &&
      b[k] !== 'IMAGE' &&
      !/^GRADIENT/.test(b[k]) &&
      !covered.has(k) &&
      !(k === 'strokeTopWeight' && covered.has('strokeWeight'))
    )
      mism.push(`FIGMA-ONLY ${k}=${b[k]}`)
  }
  // keep one side when all sides are the same
  for (const [k, base] of Object.entries({
    paddingRight: 'paddingLeft',
    paddingBottom: 'paddingTop',
    topRightRadius: 'topLeftRadius',
    bottomLeftRadius: 'topLeftRadius',
    bottomRightRadius: 'topLeftRadius',
    strokeBottomWeight: 'strokeTopWeight',
    strokeLeftWeight: 'strokeTopWeight',
    strokeRightWeight: 'strokeTopWeight'
  }))
    if (b[k] && b[k] === b[base]) delete b[k]
  return { b, raw, mism }
}

const SHOWN = [
  'fill',
  'stroke',
  'effectStyle',
  'opacity',
  'textStyle',
  'decoration',
  'strokeTopWeight',
  'itemSpacing',
  'paddingLeft',
  'paddingRight',
  'paddingTop',
  'paddingBottom',
  'topLeftRadius',
  'minWidth',
  'minHeight',
  'maxWidth',
  'width',
  'height'
]
const comps = page.findAll(
  (n) =>
    (n.type === 'COMPONENT_SET' || (n.type === 'COMPONENT' && n.parent.type !== 'COMPONENT_SET')) &&
    !(docs && docs.findOne((x) => x.id === n.id))
)
for (const c of comps) {
  const variants = c.type === 'COMPONENT_SET' ? c.children : [c]
  const sizes = [...new Set(variants.map((v) => Math.round(v.width) + 'x' + Math.round(v.height)))]
  out.push(
    `\n##### ${c.type} "${c.name}" ${c.id} ${variants.length} variant(s) in ${c.parent.type} "${c.parent.name}" sizes ${sizes.slice(0, 12).join(',')}${sizes.length > 12 ? ',…' : ''}`
  )
  out.push(
    `desc: ${JSON.stringify(c.description)} | links: ${JSON.stringify(c.documentationLinks.map((l) => l.uri))}`
  )
  for (const [k, d] of Object.entries(c.componentPropertyDefinitions)) {
    const bare = k.split('#')[0]
    const issues = []
    if (bare !== bare.toLowerCase()) issues.push('NOT-LOWERCASE')
    if (d.type === 'BOOLEAN' && !/^(has|is)-/.test(bare)) issues.push('BOOLEAN-WITHOUT-PREFIX')
    if (d.type === 'VARIANT' && d.variantOptions.some((o) => o !== o.toLowerCase()))
      issues.push('OPTION-NOT-LOWERCASE')
    let value = 'default=' + JSON.stringify(d.defaultValue)
    if (d.type === 'VARIANT')
      value = '[' + d.variantOptions.join(', ') + '] default=' + d.defaultValue
    if (d.type === 'INSTANCE_SWAP') {
      const n = await figma.getNodeByIdAsync(d.defaultValue)
      value = `default="${n?.parent?.type === 'COMPONENT_SET' ? n.parent.name + ' / ' : ''}${n?.name}" preferred=${(d.preferredValues || []).length}`
    }
    out.push(`  ${bare}: ${d.type} ${value} ${issues.join(' ')}`)
  }
  const patterns = new Map()
  const flags = new Map()
  const add = (map, key, tag) => {
    if (!map.has(key)) map.set(key, { n: 0, who: new Set() })
    const e = map.get(key)
    e.n++
    e.who.add(tag)
  }
  const tree = []
  for (const v of variants) {
    const props = v.variantProperties || {}
    // replace a variant value inside a token name by [property], so the same pattern groups
    const norm = (s) => {
      for (const [k, val] of Object.entries(props)) {
        if (['true', 'false'].includes(val)) continue
        const esc = val.replace(/[.*+?^${}()|[\]\\]/g, '\\$&')
        s = s.replace(new RegExp(`([/.=\\-])${esc}(?=$|[/.\\-;} "])`, 'g'), `$1[${k}]`)
      }
      return s
    }
    const tag = Object.values(props).join('/')
    const walk = async (n, depth, inInstance, path) => {
      const role = depth === 0 ? '<root>' : path
      if (!inInstance) {
        const { b, raw, mism } = await info(n, false)
        for (const [k, val] of Object.entries(b))
          if (SHOWN.includes(k) && val !== 'IMAGE')
            add(patterns, `${role} · ${k} = ${norm(String(val))}`, tag)
        for (const r of raw) add(flags, `RAW ${role}: ${r}`, tag)
        for (const m of mism) add(flags, `${role}: ${norm(m)}`, tag)
      }
      if (
        v === variants[0] &&
        depth < 6 &&
        (!inInstance || n.type === 'INSTANCE' || n.type === 'TEXT')
      ) {
        let src = ''
        if (n.type === 'INSTANCE') {
          const mc = await n.getMainComponentAsync()
          let pg = mc
          while (pg && pg.type !== 'PAGE') pg = pg.parent
          src = ` of="${mc?.parent?.type === 'COMPONENT_SET' ? mc.parent.name + ' / ' + mc.name : mc?.name}" @${pg ? pg.name : '?'}${n.isExposedInstance ? ' EXPOSED' : ''}`
        }
        const refs = n.componentPropertyReferences
          ? Object.entries(n.componentPropertyReferences)
              .map(([k, x]) => `${k}→${x.split('#')[0]}`)
              .join(',')
          : ''
        tree.push(
          `${'  '.repeat(depth)}${n.type} "${n.name}"${n.visible ? '' : ' HIDDEN'}${src}${refs ? ' <' + refs + '>' : ''} ${Math.round(n.width)}x${Math.round(n.height)}`
        )
      }
      if ('children' in n && !(inInstance && depth > 5))
        for (const ch of n.children)
          await walk(
            ch,
            depth + 1,
            inInstance || n.type === 'INSTANCE',
            depth === 0 ? ch.name : `${path} > ${ch.name}`
          )
    }
    await walk(v, 0, false, '')
  }
  out.push(`first variant (${variants[0].name}):`, ...tree)
  out.push(
    'bindings of own layers (pattern ×variants; the variants are listed when not all have it):'
  )
  for (const [k, e] of [...patterns.entries()].sort())
    out.push(
      `  ${k}  ×${e.n}${e.n < variants.length ? '  [' + [...e.who].slice(0, 10).join(', ') + (e.who.size > 10 ? ', …' : '') + ']' : ''}`
    )
  out.push('flags:')
  for (const [k, e] of [...flags.entries()].sort())
    out.push(
      `  ${k}  ×${e.n}${e.n < variants.length ? '  [' + [...e.who].slice(0, 8).join(', ') + (e.who.size > 8 ? ', …' : '') + ']' : ''}`
    )
  if (!flags.size) out.push('  none')
}

// Variables that are bound on the page but no longer published by the tokens library.
// A removed variable still resolves by id, so the name alone does not show it: importing by key does.
const removed = []
for (const v of vars.values()) {
  if (!v || !v.remote) continue
  try {
    await figma.variables.importVariableByKeyAsync(v.key)
  } catch (e) {
    removed.push(v.name)
  }
}
out.push('\nREMOVED-VARIABLE: ' + (removed.length ? removed.sort().join(' | ') : 'none'))

const text = out.join('\n')
return text.length > MAX
  ? text.slice(0, MAX) +
      '\n…TRUNCATED at ' +
      MAX +
      ' of ' +
      text.length +
      ' (raise MAX, or audit fewer sets)'
  : text
