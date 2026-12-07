// Read-only: every layer of chosen component sets, with layout, bindings and Tokens Studio data.
// Use it after audit-page.js, only for the sets and variants a finding needs a closer look at.
// Set PAGE, SETS (set name -> how many levels deep) and VARIANTS (a filter on the variant name).
// Pass the whole file as `code` to use_figma (skillNames: "figma-use").
const PAGE = 'Notification'
const SETS = { 'Notification Item': 3 } // name: depth
const VARIANTS = () => true // e.g. (name) => name.includes('size=medium')
const MAX = 40000

const page = figma.root.children.find((p) => p.name === PAGE)
await figma.setCurrentPageAsync(page)
const out = []
const cache = new Map()
const vn = async (a) => {
  if (!a || !a.id) return '?'
  if (!cache.has(a.id)) {
    const v = await figma.variables.getVariableByIdAsync(a.id)
    cache.set(a.id, v ? v.name : 'MISSING')
  }
  return cache.get(a.id)
}
const tsOf = (n) => {
  const o = {}
  for (const k of n.getSharedPluginDataKeys('tokens')) {
    if (['hash', 'version'].includes(k) || /_original$/.test(k)) continue
    const v = n.getSharedPluginData('tokens', k)
    if (v && v !== 'none' && v !== '"none"') o[k] = v.replace(/^"|"$/g, '')
  }
  return o
}
const SAME = {
  paddingRight: 'paddingLeft',
  paddingBottom: 'paddingTop',
  topRightRadius: 'topLeftRadius',
  bottomLeftRadius: 'topLeftRadius',
  bottomRightRadius: 'topLeftRadius',
  strokeBottomWeight: 'strokeTopWeight',
  strokeLeftWeight: 'strokeTopWeight',
  strokeRightWeight: 'strokeTopWeight'
}
const line = async (n, depth) => {
  const b = []
  const bv = n.boundVariables || {}
  for (const k of Object.keys(bv)) {
    const v = bv[k]
    if (Array.isArray(v) || !v || !v.id) continue
    if (SAME[k] && bv[SAME[k]] && bv[SAME[k]].id === v.id) continue
    b.push(`${k}=${await vn(v)}`)
  }
  if ('fills' in n && n.fills !== figma.mixed && n.fills.length) {
    const f = n.fills[0]
    const a = f.boundVariables?.color
    b.push(
      'fill=' +
        (a ? await vn(a) : f.type === 'SOLID' ? 'RAW' : f.type) +
        (f.visible === false ? ' (hidden)' : '')
    )
  }
  if ('strokes' in n && n.strokes.length) {
    const s = n.strokes[0]
    const a = s.boundVariables?.color
    b.push(
      'stroke=' +
        (a ? await vn(a) : 'RAW') +
        (s.visible === false ? ' (hidden)' : '') +
        ' w=' +
        (n.strokeWeight === figma.mixed
          ? [n.strokeTopWeight, n.strokeRightWeight, n.strokeBottomWeight, n.strokeLeftWeight].join(
              '/'
            )
          : n.strokeWeight)
    )
  }
  if (n.type === 'TEXT')
    b.push(
      'text=' +
        (n.textStyleId && n.textStyleId !== figma.mixed
          ? (await figma.getStyleByIdAsync(n.textStyleId))?.name
          : 'RAW') +
        ' ' +
        JSON.stringify(n.characters.slice(0, 24))
    )
  if ('effectStyleId' in n && n.effectStyleId)
    b.push('fx=' + (await figma.getStyleByIdAsync(n.effectStyleId))?.name)
  if ('layoutMode' in n && n.layoutMode !== 'NONE')
    b.push(
      `AL-${n.layoutMode[0]} gap=${n.itemSpacing} pad(t/r/b/l)=${n.paddingTop}/${n.paddingRight}/${n.paddingBottom}/${n.paddingLeft} ${n.primaryAxisAlignItems}/${n.counterAxisAlignItems} sizing=${n.layoutSizingHorizontal}/${n.layoutSizingVertical}`
    )
  if (n.layoutPositioning === 'ABSOLUTE') b.push('ABS')
  if ('topLeftRadius' in n && n.topLeftRadius > 0) b.push('r=' + n.topLeftRadius)
  if ('opacity' in n && n.opacity < 1) b.push('op=' + n.opacity.toFixed(2))
  let src = ''
  if (n.type === 'INSTANCE') {
    const mc = await n.getMainComponentAsync()
    let pg = mc
    while (pg && pg.type !== 'PAGE') pg = pg.parent
    const props = Object.fromEntries(
      Object.entries(n.componentProperties)
        .filter(([, v]) => v.type !== 'INSTANCE_SWAP')
        .map(([k, v]) => [k.split('#')[0], v.value])
    )
    src = ` of="${mc?.parent?.type === 'COMPONENT_SET' ? mc.parent.name + ' / ' + mc.name : mc?.name}" @${pg ? pg.name : '?'}${n.isExposedInstance ? ' EXPOSED' : ''} props=${JSON.stringify(props)}`
  }
  const refs = n.componentPropertyReferences
    ? Object.entries(n.componentPropertyReferences)
        .map(([k, x]) => `${k}→${x.split('#')[0]}`)
        .join(',')
    : ''
  const t = tsOf(n)
  return `${'  '.repeat(depth)}${n.type.slice(0, 4)} "${n.name}" ${n.id}${n.visible ? '' : ' HIDDEN'}${src}${refs ? ' <' + refs + '>' : ''} ${Math.round(n.width)}x${Math.round(n.height)} | ${b.join('; ')}${Object.keys(t).length ? ' | TS ' + JSON.stringify(t) : ''}`
}
const dump = async (n, depth, max) => {
  out.push(await line(n, depth))
  if (depth >= max || !('children' in n)) return
  for (const c of n.children) await dump(c, depth + 1, max)
}
for (const [name, depth] of Object.entries(SETS)) {
  const set = page.findOne(
    (n) => (n.type === 'COMPONENT_SET' || n.type === 'COMPONENT') && n.name === name
  )
  if (!set) {
    out.push('NOT FOUND: ' + name)
    continue
  }
  const variants =
    set.type === 'COMPONENT_SET' ? set.children.filter((v) => VARIANTS(v.name)) : [set]
  for (const v of variants) {
    out.push(`\n### ${name} / ${v.name}`)
    await dump(v, 0, depth)
  }
}
const text = out.join('\n')
return text.length > MAX
  ? text.slice(0, MAX) + '\n…TRUNCATED at ' + MAX + ' of ' + text.length
  : text
