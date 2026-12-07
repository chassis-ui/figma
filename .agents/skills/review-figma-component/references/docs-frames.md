# The Docs frames, for editing

What a Docs frame of a component page is made of, as the Plugin API sees it, and what each part
needs when a script changes it. [figma-structure.md](../../sync-figma-docs/references/figma-structure.md)
of the sync skill describes the same frames for reading; this page adds what a write needs.

Node ids change. Find every node in the run that edits it (`read-docs.js` with `IDS = true`
prints them), and never store an id in a file.

## The page

```
page
├── SECTION ""        the component sets. The name is empty on purpose.
└── SECTION "Docs"
    ├── FRAME "Variants"
    ├── FRAME "Props"
    ├── FRAME "Specs"
    └── FRAME "Tokens"
```

Each frame has a header, a content frame and a footer. The texts named `Content Title Text` and
`Content Body Text` are the title and the intro of the tab. Old versions of cards stay in the
frames as hidden nodes with the same names: skip everything that is hidden, or that has a hidden
ancestor.

A `Spec Meta` instance starts a section: `Title Text`, `Body Text`, and an example of the
component. In Specs the example has numbered markers (`Number`) that match the cards below it.

Cards are separated by `Item Separator` instances. A new card needs a separator when its
neighbours have one. The first separator of the Tokens frame is hidden on purpose: a clone of it
is hidden too, so clone a visible one.

## Props: `Component Prop Card`

```
INSTANCE "Component Prop Card"   prop-type#299:0 (icon), dependency#288:0 (boolean)
├── FRAME "Horizontal Text Stack"
│   ├── INSTANCE "Layer / …"                 the icon of the type
│   ├── INSTANCE "Property Name  Asset"      text#142:1 → TEXT "Property Name"
│   └── INSTANCE "Property Type  Asset"      text#142:1 → TEXT "Property Type"
├── INSTANCE "Component Spec Dependency"     when dependency is on: TEXT "dependency", TEXT "condition"
├── INSTANCE "Prop Description Asset"        text#142:1 → TEXT "Prop Description Text"
└── SLOT "values"
    └── INSTANCE "Property Chip"             variant `default` = 'true' | 'false'; TEXT "Label"
```

- The name, the type and the description are `text#…` properties of their Asset: set the
  property, not `characters`. The chip label, `dependency` and `condition` are plain text.
- One chip has `default=true`. Set the variant before the label: changing it swaps the text node.
- A card for a slot has an empty `values` slot.
- A nested property is written `status: status` in Figma (the nested layer, a colon, the
  property). The site writes the same heading as `status -> status`.
- Type icons, for `prop-type#299:0`: variant `2532:50662`, boolean `2532:37054`, instance
  `2532:33892` or `2532:93008`, slot `2532:94480`. Cloning a card of the right type avoids
  setting it. When no card of that type is on the page, get the icon first with
  `figma.getNodeByIdAsync(id)` and pass its `id`: `setProperties` refuses an id it has not
  loaded.

What to check in a Props frame: every value of the component is a chip, the default chip is the
default of the component, every property of every published set has a card, and no card
describes a property the component does not have.

## Specs: `Component Spec Card`

```
INSTANCE "Component Spec Card"   element#2202:0, description#2219:0, layer#2209:0, layout#2246:3
├── FRAME "Marker Frame" → INSTANCE "Spec Marker" → TEXT "Number"
├── FRAME "Title Frame"  → icon, TEXT "Layer Name", layout icon
├── INSTANCE "Description Asset"              when description is on
└── SLOT "specs"
    ├── INSTANCE "Component Spec Variant"     TEXT "variant:" (the property, "type:"), TEXT "Value"
    └── INSTANCE "Component Spec Property"    TEXT "Property Name" ("fill:"), TEXT "Property Value"
```

- `element=true` is a card for a layer, with a number and a layer name. `element=false` is a
  **block** of the card above it: the same layer in another variant. A block has no number.
- Every row has a variant `new-value`. `true` is full emphasis: the block changes this value.
  `false` is dimmed: the value repeats the first block. On the site a dimmed row is
  `_property:_`. Set `new-value` before the texts, because it swaps the text nodes.
- A card with only a description (a reference to another component) has no `specs` slot.
- When a Specs frame has no variant row to clone, make one from the library component:
  `(await figma.importComponentByKeyAsync('9effd3f459b86f76b28edf497ccaf24c6afc2201')).createInstance()`
  (Component Spec Variant), insert it first in the `specs` slot and set its two texts. A block
  is a clone of a card with `element#2202:0` set to false.
- `Layer Name` is the name of the layer in the component. When two layers share a card, both
  names go in, separated by a comma.
- A value is a token path with dots (`space.unit.8`), a variant placeholder in brackets
  (`color.message.bg-[type]`), or `fill`, `hug`, `none`.

Template leftovers to look for: a variant row that says `variant: default`, the description
text `Description`, a duplicated block, cards numbered out of order, `space.base.*` and
`size.base.*` (the tokens are `space.unit.*` and `size.unit.*`), `font.text.*` (now
`font.ui.*`), and references to `cx.comp.*` or `cx.asset.*` files, which no longer exist.

## Tokens: `Component Theming`

```
INSTANCE "Component Theming"                 one group: Color, Typography, Sizing, Spacing, …
├── INSTANCE "Token Meta" → "Title Asset" (text#142:1) → TEXT "Title Text"
└── SLOT "tokens"
    ├── INSTANCE "Component Spec Dependency" optional chip: "context: default"
    ├── INSTANCE "Heading"                   "Component Token" | "Base Token" (or "Value")
    └── INSTANCE "Token 01", "Token 02", …   one row
        ├── FRAME "Component Token Asset" → "Flag Asset" → … RECTANGLE "Color", "Token Name Asset" → TEXT "Token Name Text"
        └── FRAME "Basic Token Asset"     → "Flag Asset" → … RECTANGLE "Color", "Token Name Asset" → TEXT "Token Name Text"
```

- A row has two names and two flags. A flag is the fill of its `Color` rectangle, bound to a
  context color:

  | Variable                  | Flag     | Meaning                          |
  | ------------------------- | -------- | -------------------------------- |
  | `color/context/success/…` | granular | a token of this component        |
  | `color/context/info/…`    | shared   | a token other components use too |
  | `color/context/warning/…` | semantic | a context token                  |
  | `color/context/danger/…`  | base     | a base token                     |
  | `color/context/default/…` | value    | a raw value, or a composite      |

- To add a row, clone one that already has the two flags and change its texts. To change one
  flag, copy the `fills` of a flag with the color you need.
- The base of a token is its `$value` in the token source:
  `chassis-tokens/vendor/tokens/source/base/*.json`. Write it as it is there, in braces.
- Group order on the pages: Color, Typography, Sizing, Spacing, Border Width, Border Radius, Box
  Shadow, Opacity.
- The frame lists the component tokens and the shared and context tokens the components bind.
  Unit tokens (`space.unit.*`, `size.unit.*`) appear as the base of a row; on the pages reviewed
  so far they have no row of their own.

## Variants

Sections, groups and variant cards with a `Title Text` and a `Body Text` each. The review only
compares these texts with the site: the same count, and the same length and ends for each.

## Docs frames with swapped text assets (the Mobile pages)

On the pages under ❖ MOBILE the text assets inside the Docs components were swapped to the
file's own `Basic Text  Asset`. The frames look the same, but the layers lost their names
(`Basic Text  Asset` > `Text` in place of `Property Name  Asset` > `Property Name`), so
`read-docs.js`, the helpers and the sync skill find nothing. The footer also says "Chassis
Design System" where the library says "Chassis UI".

Put the Docs assets back before anything else, one write call for the four frames. For every
instance in a frame whose main component is the local `Basic Text  Asset`, and that is not
inside an example (a `SLOT` named `content`):

```js
const txt = x.componentProperties['text#142:1'].value
x.removeOverrides() // the instance is the Docs asset again, with its names and styles
const y = await figma.getNodeByIdAsync(x.id) // same id
// load the fonts of its text, then:
y.setProperties({ 'text#142:1': txt })
```

Then call `removeOverrides()` on `Title Asset` and `Detail Asset` of the `Page Footer`. Compare
the list of all texts of the frame before and after, and throw when they differ. A frame can
get a little shorter (the Tokens frame of Mobile Alert lost 60px); nothing else moves. Done on
Mobile Alert; check each of the other Mobile pages with the audit first.
