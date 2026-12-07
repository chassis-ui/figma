# Tokens Studio data and bindings

The components of cx.components.UI are bound to their tokens by the Tokens Studio plugin. The
plugin keeps, on every layer, the token each property takes, and it writes the Figma variable or
style from that. So a layer has two records of the same binding: the plugin data and the Figma
binding. **A fix changes both, for the same token, plugin data first.** A Figma binding alone is
overwritten or left without a source the next time the plugin runs.

An agent cannot run the plugin. After a page is changed, say in the report that Tokens Studio
should be run on the page to confirm it agrees.

## The plugin data

Shared plugin data, namespace `tokens`. A value is the token path with dots, in JSON quotes:

```js
node.getSharedPluginData('tokens', 'fill')                              // '"color.message.bg-form"'
node.setSharedPluginData('tokens', 'fill', '"color.message.bg-form"')
node.setSharedPluginData('tokens', 'fill', '')                          // removes the key
```

| Key                                                               | Figma field                                                                                                                |
| ----------------------------------------------------------------- | -------------------------------------------------------------------------------------------------------------------------- |
| `fill`                                                            | the first fill, bound with `setBoundVariableForPaint`                                                                      |
| `borderColor`                                                     | the first stroke                                                                                                           |
| `borderWidth`                                                     | the four stroke weights (`strokeWeight` on an ellipse or a vector)                                                         |
| `borderWidthTop`, `…Bottom`, `…Left`, `…Right`                    | one stroke weight                                                                                                          |
| `borderRadius`                                                    | the four corner radii                                                                                                      |
| `borderRadiusTopLeft`, `…TopRight`, `…BottomLeft`, `…BottomRight` | one corner                                                                                                                 |
| `itemSpacing`                                                     | the gap                                                                                                                    |
| `horizontalPadding`, `verticalPadding`                            | two paddings each                                                                                                          |
| `spacing`                                                         | all four paddings                                                                                                          |
| `paddingTop`, `paddingRight`, `paddingBottom`, `paddingLeft`      | one padding                                                                                                                |
| `width`, `height`                                                 | the size                                                                                                                   |
| `sizing`                                                          | width and height together. Older; when `width` and `height` exist and say something else, `sizing` is stale and is removed |
| `minWidth`, `minHeight`, `maxWidth`, `maxHeight`                  | the limits                                                                                                                 |
| `typography`                                                      | the text style                                                                                                             |
| `boxShadow`                                                       | the effect style                                                                                                           |
| `opacity`                                                         | the opacity                                                                                                                |

Leave `hash`, `version` and every key ending in `_original` alone.

## What the audit reports, and the fix

| Flag               | Meaning                                              | Fix                                                                                                                                                                  |
| ------------------ | ---------------------------------------------------- | -------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| `FIGMA-ONLY`       | a Figma binding with no plugin data                  | write the plugin data for the token that is bound                                                                                                                    |
| `TS-ONLY`          | plugin data with no binding (or the paint is hidden) | look first: a hidden paint may be meant. Bind, or remove the data                                                                                                    |
| `MISMATCH`         | the two name different tokens                        | decide which is right from the design and the token source, then make both the same                                                                                  |
| `STALE sizing`     | `sizing` disagrees with `width` / `height`           | remove `sizing`                                                                                                                                                      |
| `REMOVED-VARIABLE` | the bound variable is gone from the tokens library   | rebind to the token that replaced it, with plugin data. When the value does nothing (a gap with one child, a stroke of 0), remove the binding or bind `space.unit.0` |
| `RAW`              | a value with no token                                | bind the token with the same value, with plugin data. See the rules in SKILL.md for gaps and unit tokens                                                             |

A fill on an instance of an asset from another page (an image placeholder, a switch) that has no
plugin data belongs to that asset: leave it for the Assets pages and say so.

## Getting a variable or a style

- **Already bound on the page:** `await figma.variables.getVariableByIdAsync(node.boundVariables.x.id)`,
  or the `effectStyleId` / `textStyleId` of a layer that has the style.
- **By key:** `await figma.variables.importVariableByKeyAsync(key)` and
  `await figma.importStyleByKeyAsync(key)`. Check the name of what comes back.
- **Finding a key:** run a read script on the tokens file, cx.tokens.MAIN (file key
  `D0x5Ckc7drwg9v4G9LUlu3`): `getLocalVariablesAsync()`, `getLocalTextStylesAsync()`,
  `getLocalEffectStylesAsync()`, filter by name, return `name + ' ' + key`.
- **The value:** `variable.resolveForConsumer(node).value` gives the value in the modes of that
  node. Do not guess a value from the name: `borderRadius/context/medium` is 6px and `large` is
  8px in this file. Check that the size of every variant is the same before and after.
- **Is a variable still in the library?** A removed variable still resolves by id and keeps its
  name. Importing it by its key fails. The audit does this for every variable on the page.

The token source is in the tokens repository:
`chassis-tokens/vendor/tokens/source/base/*.json` (`app-base.json` for component and context
tokens, `brand-base.json`, `theme-base.json`, `effect-base.json`, `metric-base.json`). A token
that is not there is not a token, whatever a Docs frame says.

## Keys found so far

Keys of published variables and styles. They save a lookup; they are not a contract. Check the
name after every import, and look the key up again when an import fails.

| Variable                            | Key                                        |
| ----------------------------------- | ------------------------------------------ |
| `space/unit/0`                      | `90995b769137676a5be47c91ec9148545ca3f284` |
| `space/unit/2`                      | `ee499dc5d8fa592cbb42205acf2914f7ebd21f6c` |
| `space/unit/4`                      | `579d4c83357758d11a5298831c7080fd3aa00d33` |
| `space/unit/6`                      | `efeca8a39fc459bcbb422a4e6ff04d2ee26523f1` |
| `space/unit/8`                      | `f54d58b8523ac28ee974a54d5348726bb8f87e86` |
| `space/unit/16`                     | `c490244dc44cd45a68b0401656892e2a4203932f` |
| `space/unit/12`                     | `d374f10cb76145c0f10b67470eca36324d50aefc` |
| `space/unit/72`                     | `9022c391cea01e29c38aead8f75d58c6281d4cab` |
| `space/context/xsmall`              | `23d1547a27a150be0e923a9c9567a64e15c92abd` |
| `space/context/3xlarge`             | `aa29c5093ef2477b2d2ff06bb9256dc18c935b6c` |
| `size/unit/12`                      | `a0169195485c7381438803edcef6d6b9e3b92ba7` |
| `size/unit/64`                      | `4a88b51e9f91fde8b3c308cb3e818136c625bb91` |
| `size/icon/glyph/small`             | `372312322d8e3e1a95040049a9302aaa8aa7c577` |
| `size/icon/glyph/xsmall`            | `196b1345774cfcf2992734faf0c779056b816fac` |
| `borderWidth/context/medium` (1px)  | `bf7a96086cf2525c41a7f471d953f79363346db3` |
| `borderWidth/context/large`         | `1598ed112da86d4d64a86162be32764b3deea202` |
| `borderWidth/asset/indicator`       | `9ba7e9fc13a36d336bdacef5fba8b910d50bf7d7` |
| `borderRadius/context/small` (4px)  | `094cd2322c2e01cb83574be75b0845b990a6e97b` |
| `borderRadius/context/medium` (6px) | `b9bd6d6d1a091fe3789e5ce8f5d8da7fe1238210` |
| `borderRadius/context/large` (8px)  | `5898b8932538aa422a671c4d38f70ff392ae660f` |
| `borderRadius/context/full`         | `b01faa9512de3403738b9f40474b93a87c06c0f7` |
| `borderRadius/tab/large`            | `09a3545c01cd0983747119f7ce1652bc67966843` |
| `borderRadius/tab/small`            | `b3f7d65f5f01893a520d5b610a680a46edbb6488` |
| `borderWidth/tab/main`              | `d60c081d58bdc78cf3f0e18ba51c7b831db39621` |
| `borderRadius/section/main`         | `2e009319f860b6038fa64f0afdb1fa70b4e76fad` |
| `borderWidth/section/main`          | `04293163659d1225b5f94d079fcb469610645fd3` |
| `color/context/black/dim-main`      | `9fb4774dd1713f25288ff4e3550550bf76e4001f` |
| `color/context/danger/icon-slight`  | `647d725742ed3d2ac52568932ef76a1a0bbe990f` |
| `color/form-input/focus/fg-active`  | `9881aaf2b86e5c66959e6e0140ac8155e6c1d64f` |
| `space/form-input/medium-gap`       | `5d0f28e12f5fa1b90a7a36da1815ecc4cfcb0b7e` |
| `space/badge/small-gap`             | `c8f11e0639d2f852531c1124e21c1f36f94d38d8` |
| `space/pagination/dot-gap`          | `53b4dbb35b9294da1396aeb2a85dd5b6a6a49236` |
| `color/pagination/dot-idle`         | `a7da6532d6a1e5d8958670eaeeb2338d8436b4bf` |
| `color/pagination/dot-active`       | `6634ce7f9779b1af0171c21e32430585103211e1` |
| `size/dropdown/disclosure`          | `549f8f9167cbd6297f579f48440f23ec252a1bae` |

| Style                          | Key                                        |
| ------------------------------ | ------------------------------------------ |
| `font/ui/small/normal`         | `6054e64d9ca815b70dad0530071f2068797b2fe6` |
| `font/form-input/medium-label` | `90160950b9bb858c4e14180e5930f90e93993a3e` |
| `font/breadcrumb/page`         | `13c61c8f5cd587db400f9968113e2a955faed381` |
| `shadow/alert/main`            | `02121ccc2e0cd882a46d421fc5a87c05cb0d7280` |
| `shadow/card/main`             | `d2a70ad1fb138de8bfd1da45d71dd4fccfcc8d12` |
| `shadow/message/main`          | `0b70276dcabc1515dd6e568b204fc9415f7c42cd` |
| `shadow/section/main`          | `b3d074f91b0323d86cdeb051dd61b4c1a0d81f0e` |
