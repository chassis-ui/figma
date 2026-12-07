// Read-only: where the components of one page are used in the file cx.components.UI.
// Run it before a change that alters the size or the look of a hidden set, or before proposing
// to delete something. It loads every page, so it is slow: run it once, and only when needed.
// Set PAGE, then pass the whole file as `code` to use_figma (skillNames: "figma-use").
// It counts instances that are not inside another instance. It cannot see other files.
const PAGE = 'Notification'

const page = figma.root.children.find((p) => p.name === PAGE)
await figma.setCurrentPageAsync(page)
const targets = new Map()
for (const c of page.findAll(
  (n) => n.type === 'COMPONENT_SET' || (n.type === 'COMPONENT' && n.parent.type !== 'COMPONENT_SET')
)) {
  if (c.type === 'COMPONENT_SET') for (const v of c.children) targets.set(v.id, c.name)
  else targets.set(c.id, c.name)
}
const usage = new Map()
const failed = []
for (const p of figma.root.children) {
  try {
    if (p.id !== page.id) await p.loadAsync()
    for (const i of p.findAllWithCriteria({ types: ['INSTANCE'] })) {
      const mc = await i.getMainComponentAsync()
      if (!mc || !targets.has(mc.id)) continue
      let top = i.parent
      let nested = false
      while (top && top.type !== 'PAGE') {
        if (top.type === 'INSTANCE') nested = true
        top = top.parent
      }
      if (nested) continue
      const name = targets.get(mc.id)
      if (!usage.has(name)) usage.set(name, new Map())
      const m = usage.get(name)
      m.set(p.name, (m.get(p.name) || 0) + 1)
    }
  } catch (e) {
    failed.push(p.name + ': ' + e.message)
  }
}
const out = []
for (const name of new Set(targets.values())) {
  const m = usage.get(name)
  out.push(
    `${name}: ${m ? [...m.entries()].map(([pg, n]) => `${pg}×${n}`).join(', ') : 'not used'}`
  )
}
if (failed.length) out.push('FAILED PAGES: ' + failed.join(' | '))
return out.join('\n')
