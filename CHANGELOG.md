# Changelog

Changes to the documentation of the Chassis Figma libraries at
[chassis-ui.com/figma](https://chassis-ui.com/figma/) and to the tooling of this repository, by
date. The site has no version, and nothing of the repository is published.

## 2026-11-18

### Added

- **Mobile Button**: a new component page for the Figma page Mobile Button, with the variants,
  props, specs and tokens of Mobile Button and Mobile Icon-Button. Its images are not in the
  released image set yet.

- **Segment**: a new component page for the Figma page Nav - Segment, with the variants, props,
  specs and tokens tabs of Nav Segment Item and Nav Segments. Its images are not in a release of
  the website assets yet.

### Changed

- **Mobile Top Navigation**: the page is titled after the component (it was Mobile Nav Top). The
  props tab lists the values of every `type`, names the properties as the component does
  (`status-instance`, `passive`), says which Mobile Nav bar each property of the Nav Utility Bar
  belongs to, and has `slot-1-instance`, `slot-2-instance`, `glass` and `scroll`. The specs tab
  has `space.unit.*` and `font.ui.*` tokens, `glass` and `type` on its variant rows, every type
  of the action item, the passive state, `borderRadius.context.full` for the segments and
  `font.ui.xsmall.normal` for the subtitle. The tokens tab has the fonts of the tabs and the
  search field and one `borderRadius.context.full` row; the indicator tokens are gone. The
  variants tab has the types in the order of the Figma page.

- **Mobile Bottom Navigation**: the page is titled after the component (it was Mobile Nav
  Bottom). The props tab has `progress` as a value of `type` (it said `process`), `progress-step`
  for the second type of Nav Progress, and three properties of the tab items: `active`,
  `has-label` and `icon-instance`. The first section of the specs tab is Nav Tabs, the cards have
  the names of the layers (Label Asset, Icon Asset, Floating Button, Floating Icon), the price and
  the currency take `color.context.default.fg-main`, the floating frame has a bottom padding of
  `space.unit.6`, and the floating button keeps `shadow.elevation.default.20` when active. The
  tokens tab has `font.ui.*` and `borderRadius.context.full`, the font of the tab label, and the
  tokens of the glass style; `space.unit.8` and `shadow.elevation.default.10` are gone. In the
  variants tab the types are Actions and Progress.

- **Dropdown**: the specs tab names the tokens the component uses now: `space.dropdown.padding-y`,
  `space.dropdown.padding-x` and `space.dropdown.gap` for the item and the filter frame,
  `size.dropdown.icon` and `size.dropdown.disclosure` for the icons, and `font.dropdown.title` for
  the header. The header and the separator have no radius, and the separator has no fill. The
  tokens tab lists these tokens, the colors as the Figma library names them (`border-subtle`,
  `bg-main`, `border-main`, and `color.context.default.bg-active` and `fg-active` for the active
  item) and `font.ui.*` as the base of the text tokens. The props tab names the properties `type`
  (Dropdown Menu) and `orientation` (Dropdown Button), adds `show-menu`, and names the default
  icon Placeholder Icon. The variants tab has the texts of the Figma file for the menu types and
  the orientation.
- **Floating Button**: the props tab lists the six contexts the component has, names `has-badge`,
  gives `true` as the default of the boolean properties, names the default icon Placeholder Icon
  and adds `icon-instance` for Floating Icon-Button. The specs tab uses the property names of the
  other pages (`verticalPadding`, `horizontalPadding`, `itemSpacing`, `fill`) and gives the shadow
  by state: `shadow.elevation.default.30` for idle and press, `.40` for hover and `.20` for
  disabled. It names `borderRadius.context.full` and `font.ui.small.strong`, and lists the
  vertical padding of the label frame. The tokens tab lists the three shadows,
  `borderRadius.context.full` and an Opacity group, and flags the icon sizes as shared. The
  section is named Floating Button in every tab.
- **Form Check**: the tabs name the properties as the components do: `has-help`, and `checked` as
  a variant with the values `true` and `false`. The specs tab lists the border of Check Input
  (`color.form-input.[state].border`, `borderWidth.form-input.regular`,
  `borderRadius.context.small`, and `borderRadius.context.full` for the radio type), the primary
  state, the label colors of the error and success states and the help icon as
  `size.icon.glyph.[size]`, and names the layers Mark and Check Help. The tokens tab lists
  `font.ui.[size].normal`, the four icon sizes, the unit spaces and the two radii the components
  use; the floating-label, assist and form-input icon tokens, which Form Check does not use, are
  gone. The variants tab lists the sizes in the order of the Figma file.
- **Form Input (floating)**: the props tab names the boolean properties `has-icon`, `has-help`,
  `has-label` and adds `has-scrollbar` for the textarea type. The specs tab names the layers as
  the component does (Input Icon, Help Frame, Help Text, Help Icon, Field Help), gives the colors
  as `color.form-input.[state].*`, lists the gap of the content frame (`space.unit.n2`) and its
  padding when inactive (`space.context.xsmall`), and adds the calendar frame and icon of the
  date type. The field label is `font.form-input.floating-text` and the field help is
  `font.ui.small.normal`. The tokens tab lists `size.icon.glyph.small`, `font.ui.small.normal`
  and `space.context.xsmall`; `borderWidth.form-input.floating`, which the component does not
  use, is gone, and the base tokens are named `font.ui.*`.
- **Form Outline**: the props tab lists the properties the component has: `size` is gone,
  `active` has the values `true` and `false`, the boolean properties are named `has-icon`,
  `has-help`, `has-label` and `has-scrollbar` and have the defaults of the component, and the
  default icon is Placeholder Icon. The specs tab gives the radius as
  `borderRadius.form-input.medium` and the gap as `space.form-input.medium-gap`, names
  the layers as the component does (Input Icon, Input Help, Help Text, Help Icon, Field Assist),
  adds the calendar icon of the date type, and gives the field label as
  `font.form-input.floating-label` in `color.form-input.idle.help`. The tokens tab lists
  `borderWidth.form-input.regular` and `borderRadius.form-input.medium` in place of the floating
  tokens, `size.icon.glyph.small`, `size.unit.12` and `space.context.xsmall`, and the values of
  the three icon assets.
- **Form Input (regular)**: the variants tab no longer repeats the size, state and form field
  sections. The props tab names the boolean properties `has-icon`, `has-help`, `has-label` and
  `has-scrollbar`, types `active` as a variant, gives `false` as the default of `has-scrollbar`
  and names the default icon Placeholder Icon. The specs tab names the layers as the component
  does (Input Icon, Help Text, Caret Icon, Label Text, Field Help), adds the calendar icon of the
  date type, and gives the field label as `font.form-input.medium-label` and the field help as
  `font.ui.small.normal`. The tokens tab lists `font.assist.[size]`, `font.ui.small.normal`,
  `size.icon.glyph.small` and `space.context.xsmall`, and names the base tokens `font.ui.*` and
  `borderRadius.base.form-input.[size]`. The sections are named Form Input and Form Field.
- **List**: the props tab names the properties as the components do: `content` for the list item
  (with `image`), `color` for the list event and `direction` with `swipe-left` and `swipe-right`
  for the list swipe. `flush` is a variant, the nested properties list all their values, the
  header and footer have the defaults of the components, and `has-edit`, which the list event
  does not have, is gone. The specs tab gives the edit icons as
  `color.context.[context].icon-main`, the disclosure arrow as `color.list.disclosure` and the
  list icon as `color.list.icon`, numbers the cards 1 to 14 and names the text styles `font.ui.*`.
  The tokens tab lists the `icon-main` colors, the backgrounds, the border and
  `space.context.small`.
- **Message**: the props tab names the nested status property `status`, with `sent`, `received`
  and `seen`, gives the embed types as `image-text`, `reply` and `replied-image`, and adds
  `has-separator` to the message form. The specs tab names the tokens the components use,
  `space.unit.*` and `size.unit.*`, the `color.message.*` colors of the message text and the chat
  status, a 24px avatar, 32px form buttons and `font.ui.*` text styles. It corrects the paddings
  of the group message, the embed and the chat status, gives the disabled form its own padding,
  and names the layers as the components do. The tokens tab lists four more context colors, adds
  Sizing and Spacing, and names the base tokens as the Figma library does. The description of the
  page no longer repeats the one of Alert.
- **Modal**: the props tab drops `has-scrollbar`, which the modal window does not have, names the
  header property `has-close-button` and the screen sizes `full-large` and `full-small`, and gives
  `true` as the default of the header's `has-subtitle` and `has-assist`. The specs tab names the
  tokens the components use: `borderWidth.modal.main`, `space.modal.medium-padding-y` and
  `space.modal.medium-gap` for the header and the footer, `space.unit.*` for the screen paddings
  and `color.context.black.dim-main` for the backdrop. The small window has its size tokens, the
  cards carry the layer names, and the references to other components name their pages. The
  tokens tab lists the backdrop color, the small window sizes and the context spacings, and gives
  the spacing values and the base tokens of the radius and the shadow as the Figma library has
  them.
- **Mobile Alert**: the sections are titled Mobile Alert Window, after the component. The props
  tab gives the values of `has-icon` and `has-slot` (false by default), and Placeholder Icon as
  the default of `icon-instance`. The specs tab gives `font.ui.medium.mass` for the title and
  `color.context.black.dim-main` for the screen. The tokens tab lists
  `color.context.black.dim-main`, `space.context.small` and `borderRadius.context.xlarge`, and
  the values of the `font.ui.*` styles.

- **Notification**: the props tab names the properties as the components do now: `is-dismissible`,
  `has-2nd-action` and `has-3rd-action`, with `true` as the default of `has-3rd-action` and
  `type: rich` as its condition. It names the default icon Placeholder Icon, carries the note on
  the two components, and has the descriptions of the Figma file. The specs tab names the tokens
  `borderRadius.notification.main` and `borderWidth.notification.main`, gives no border to the
  solid style, adds the Close Frame of the basic notification, names the first layer of the rich
  one Rich Notification and numbers its cards 1 to 8. The tokens tab lists
  `color.context.default.bg-even` in place of `bg-main`, adds `border-main` and
  `space.context.medium`, and gives `font.ui.*` and `{borderRadius.base.notification.main}` as
  bases.
- **Pagination**: the props tab names `icon-instance` with its default, Placeholder Icon, gives
  the eight values of `position`, and drops `has-separator` from Advanced Pagination, which has
  no separator. The specs tab gives the fill of the page number and of the arrow by state
  (`transparent-color`, `bg-hover`, `primary.bg-solid`), names the text colors
  `color.context.*`, names the layers as the components do (Icon, Options Frame, Text Before,
  State Text, Nav Frame), gives `space.context.medium` as the gap of Simple Pagination, and
  lists the dot with `color.pagination.dot-active` and `dot-idle` and the radius of each state.
  The tokens tab lists the colors and spacings the components use, `font.ui.*` with its values,
  16 as the base of `size.pagination.dot-active-w` and the three radius tokens.
- **Progress**: the props tab gives the values of `state` for the two progress bars and of `step`
  for the chip and the thumb flows, adds the `past` state, and has `has-label` for both kinds of
  step. The specs tab gives the gaps as the components have them (`space.unit.4`,
  `space.unit.0`, `space.unit.8`, none for the thumb flow), the padding and radius of the past
  step mark, `color.context.primary.base-color` for the label of the current step, the layer
  names Mark, Icon, Number and Label Asset, and the `internal` block of the loading bar. The
  tokens tab gives the bases of the nine progress colors as the token source has them, lists
  `cue-main`, `border-subtle` and the unit spaces, and names `font.ui.*`. The variants tab has
  the five notes on the separate components, and the titles 10 Segments and 12 Segments.
- **Section**: the props tab names the style property of Section Block `style`, shows `true` as
  the default of its `has-separator`, and adds `asset-instance` of Section Header, `has-icon` and
  `icon-instance` of Section Footer, and the `content` slot of Section Block. The specs tab names
  the layers Asset, Action 1 and content, gives none for the separator of a flush header or
  footer, and `font.ui.[size].normal` for the actions. The tokens tab lists the spaces the
  components use (`space.context.large` to `xsmall`), the radius and border width of the bordered
  block, `link-main` and `icon-subtle`, and the bases as the token source has them. The variants
  tab no longer says that the components are in separate Figma files.

- **Story**: the read state of Story Button and Story Card is the variant `unread` now, and the
  icon swap is `icon-instance`, with Placeholder Icon as its default and `type: icon` as its
  condition on the button. Story Carousel has an `items` slot for its stories, and the props tab
  documents it and `has-separator`. The specs tab gives `borderRadius.context.full` for the ring
  and the icon frame, the border of a read card, the width of the icon, `space.unit.16` for the
  carousel, and names the layers Label Asset and items. The tokens tab lists `bg-main`,
  `space.unit.16`, `borderRadius.context.full` and `borderRadius.context.medium`, and
  `font.ui.small.normal` for the label. The texts of the props, specs and tokens tabs are the
  ones of the Figma library.

- **Table**: the props tab names the properties as the components do: `has-header`,
  `has-search` and `has-pager` of Table Container, `option` among the types of Table Data Cell,
  `head`, `odd` and `even` among the types of Table Row, and its `columns` slot. The specs tab
  gives the border of a row at the top, the fill of each row type, the indicator of the active
  row, the padding of the option frame with and without filtering, `shadow.nav-left.main` for
  the sticky frame and `shadow.table.main` for the table frame, and names the layers Text Asset
  and Option Frame. The tokens tab gives the bases of `bg-hover` and `bg-edit` as the token
  source has them, and lists `size.asset.indicator`, `space.unit.6` and `space.unit.2`.

- **Tab**: the sections are named Nav Tab Item and Nav Tabs, after the components. The props tab
  gives `is-active` as a boolean, names the default icon Placeholder Icon and adds the `items`
  slot of Nav Tabs. The specs tab gives the item by style and size: the regular item has no
  horizontal padding, and the fancy item has a fill and the top radius `borderRadius.tab.[size]`.
  It names the layers Icon Start, Icon End and Line, lists the badge opacity for the disabled
  state only, gives the caret by size, adds the Indicator of the fancy item, and corrects the
  border of Nav Tabs: at the bottom for `top` and `fancy`, at the top for `bottom`. The tokens
  tab gives `font.ui.*` as the base of the text tokens and adds
  `color.context.default.transparent-color` and an Opacity group.

- **Tooltip**: the sections are titled Tooltip, after the component. The props tab gives `rich`
  its values, `true` and `false`, shows `false` as the default of `has-slot`, and documents the
  slot as `slot`. The specs tab names the properties as the other pages do (`verticalPadding`,
  `itemSpacing`, `fill`), the layers Body Asset and Title Asset, and `shadow.dropdown.main` for
  the shadow. The tokens tab lists `shadow.dropdown.main` and the values of
  `font.ui.small.normal` and `font.ui.small.strong`.

## 2026-11-17

### Changed

- **Alert**: the specs tab names the tokens the component uses now: `space.alert.[size]-gap-main`
  and `space.alert.[size]-gap-body` for the gaps, `shadow.alert.main` for the shadow,
  `color.context.[context].icon-main` for the icon and `color.context.black.dim-main` for the
  overlay. The large window is 520px wide, and the gap between the actions is listed for both
  sizes.
- **Alert**: the tokens tab lists the tokens the component uses now. Colors: the fill, the border
  and the overlay are added, and `color.context.default.fg-inverse`, which the alert does not use,
  is gone. Spacing: `gap-main` and `gap-body` for each size in place of `gap`, and
  `space.context.small`. The base tokens are named as the Figma library names them, `font.ui.*`,
  `size.unit.*` for the context spaces, `borderRadius.base.alert.main` and `shadow.context.large`,
  and the shadow is `shadow.alert.main`.
- **Badge**: the specs tab names the colors the component uses: `transparent-color` for the border
  of solid and smooth badges, and `icon-main` for the border, icon and label of outline badges,
  with a note on the default and alternate contexts, which use `fg-main`. Outline badges have no
  fill. The tokens tab lists `color.context.default.fg-main` for the outline style.
- **Badge**: the props tab says that `has-icon` works with `type: basic` only, and names the
  default icon as the library does, Placeholder Icon.
- **Breadcrumb**: the values of `type` are written as the components have them, `text`, `icon`
  and `parent`. The specs and tokens tabs name the text token `font.breadcrumb.page`. In the specs
  of Small Breadcrumb, the parent type has the same gap as the other types and its back icon takes
  the link color. In the props tab, `separator-icon` defaults to `chevron-right-outline` and
  `separator-text` to `/`.
- **Button**: the props tab of the solid buttons shows `true` as the default of `has-icon-start`,
  `has-badge`, `is-dropdown` and `has-icon-end`, as the components have it, names the default icon
  Placeholder Icon, and documents `icon-instance` of Solid Icon-Button. The tokens tab names the
  base tokens as the Figma library does: `font.ui.*`, `borderRadius.base.button.*` and
  `opacity.base.context.fg-slight`.
- **Button**: the same corrections in the tabs of the smooth, outline and link buttons: default
  values and the default icon in the props tabs, `icon-instance` of the icon buttons, and the base
  tokens in the tokens tabs. In the specs tabs, the icon buttons have the same padding on all four
  sides, the blocks of the disabled state are named `disabled`, the fills of the smooth button are
  no longer swapped between idle and hover, and the end icon of the outline button has the size
  `size.button.[size]-icon`.
- **Button Group**: the props tab shows `true` as the default of the four booleans of Button
  Group Item and `medium` as the default size of Cart Button Group, and documents `icon-instance`
  of Icon-Button Group Item. The specs tab names the tokens the components use: `space.unit.1` for
  the gap, `color.button.[context].border-idle` for the group, `size.button.[size]-main` for the
  count of Cart Button Group and `font.ui.*` for its text.
- **Card**: the specs and tokens tabs name the text tokens of the card, `font.card.[size]-title`,
  `-subtitle` and `-body`, and its shadow, `shadow.card.main`. In the specs tab, the small card has
  the gap `space.context.xsmall`, the header and action texts use `font.ui.*`, and the footer has
  its border on top. The props tab no longer lists `assist-type`, which the header and the footer
  do not have.
- **Carousel**: Hero Carousel has an `items` slot, and the props tab documents it. In the specs
  tab of Card Carousel, the cards are the `items` slot and the pager is element 3.
- **Chart**: the props tab lists the properties the charts have: `trend-direction` of Area Chart,
  `circle` of Gauge Chart and of Donut Chart, `Graph: type` with `wave` and `line` or `fill` and
  `needle`, and `Graph: slice`. `has-y-markers` is `false` by default, and the entries for
  properties that no longer exist are gone.
- **Chip**: `dropdown` and `dismissible` are now `is-dropdown` and `is-dismissible`, and the props
  tab no longer lists `style`, since each style is a component of its own. In the specs tab, the
  smooth chip has `bg-even` at rest and `bg-evident` on hover, its dismiss icon is `fg-slight` when
  disabled, and the outline chip has `fg-main` as its border when pressed. The tokens tab names the
  base tokens as the Figma library does, `font.ui.*` and `color.base.primitive.*`.
- **Close Button**: the specs tab gives the icon `link-active` when pressed, and the tokens tab
  lists `color.context.default.dim-slight` and `link-active` and names the base tokens
  `color.base.primitive.*`.
- **Comment**: the props tab documents `has-avatar`, `has-separator` and `separator-instance` of
  Comment Form. The specs and tokens tabs name the text tokens `font.ui.*`, and the specs tab says
  where the actions sit in each size.
- **Date Picker**: the specs and tokens tabs are synced again with the Figma library. The tokens
  are named `datepicker`, not `date-picker`, and the day size, the active colors, the shadow, the
  preset width and the border radius have the values of the library. In the props tab, the day
  state is `today-hover`, the label states are `default`, `selected` and `hover`, the time row
  types are `text-input` and `select-input`, and Dates Block has `month` in place of `type`.
- **Accordion**: the variants tab names the variant of the Accordion Item inside an Accordion,
  `flush: false` or `flush: true`.

## 2026-11-15

### Changed

- **Home page**: a new home page from the design "Figma · Home", built from the shared sections of
  `@chassis-ui/docs`: hero, what you get, how it works, works with, facts and the doors to the
  guides. The old home page components of `site/src/components/homepage/` are gone.
- **Component Libraries**: the page has a title and a description of its own.
- `@chassis-ui/docs` 0.15.0-next.0, `@chassis-ui/css` 0.15.0 and `@chassis-ui/website-tokens`
  0.4.0, and the assets pin moves to chassis-ui/website-assets 0.6.0, which has the hero
  illustration.

## 2026-11-09

### Added

- **Guides**: _Using the Figma Agent_, under Design with Chassis, on adding the Chassis UI design
  skill of [chassis-ui/mcp](https://github.com/chassis-ui/mcp) to the Figma agent and building
  screens with it.

### Changed

- **Badge**: the tokens tab names the base tokens as the Figma library now does,
  `color.base.primitive.light.*` in place of `color.base.palette.light.*` and `font.ui.*` in place
  of `font.text.*`.
- `<CxVariant large>` widens the picture of a variant, as the alert pages expected; the attribute
  was `lg`, and the four variants of the alert window that set `large` showed a narrow picture.
- The `sync-figma-docs` skill moved to `.agents/skills/`, where Codex, Copilot, Cursor and Gemini
  look, with a link from `.claude/skills/` for Claude Code. It reads every component from its page
  in the Figma file cx.components.UI, which each `index.json` names in `figmaPage`, and
  `scripts/check.mjs` checks the tabs.

## 2026-11-04

### Changed

- The site is built with `@chassis-ui/docs` 0.14 and takes its icons from
  `@chassis-ui/website-icons` 0.1, from [chassis-ui/website-icons](https://github.com/chassis-ui/website-icons),
  in place of `@chassis-ui/icons`, which is now the icon set builder and holds no icons.
  `/static/icons/` serves the same files, without the `road-outline-1` and `road-solid-1` icons,
  which no page used.
- **Guides**: the introduction names chassis-ui/website-icons, the icons of the Chassis sites, next
  to chassis-ui/icons, the builder, and the guides on exporting assets and on updating the
  libraries name chassis-ui/website-icons where they meant the icons.

## 2026-11-02

### Changed

- The site is built with `@chassis-ui/docs` 0.13 and `@chassis-ui/website-tokens` 0.3, and takes
  its assets from release 0.5.0 of [chassis-ui/website-assets](https://github.com/chassis-ui/website-assets),
  which `vendor/assets.json` pins, in place of the `vendor/assets` submodule of chassis-ui/assets.
  A clone needs no submodule and no Git LFS, and `pnpm sync-submodules` is now `pnpm sync-assets`.
- The pictures of the components have the pixels they had in smaller files, and the font stylesheet
  adds the Cyrillic, Greek and arrow ranges of each family. The pages are otherwise the same.

## 2026-10-31

### Changed

- The site is built with `@chassis-ui/docs` 0.12, `@chassis-ui/css` 0.14 and
  `@chassis-ui/website-tokens` 0.1, the package that holds the Chassis tokens from now on.
  `@chassis-ui/tokens` is the token builder, and no longer a dependency of the site.
  `vendor/assets` moves to 1e37c96, v0.5.0 of `app/docs`: the pages link the web app manifest of
  the assets, `/static/other/manifest.json`, with a maskable icon, in place of the site's own
  `images/manifest.json`, and they link the Chassis CSS, the font and icon stylesheets and the icon
  sprite with `?v=` and a hash.
- Blockquotes are Regular Italic where they were Light Italic, and the slight dim of a solid context
  and of a badge is twice as strong, an alpha of 0.1 where it was 0.05. The sampled pages, the home
  page, the guides and the pages of a component at 375 and 1280 px, have the height they had, but
  for the text below.
- **Guides**: the Figma variables sync with the
  [website-tokens](https://github.com/chassis-ui/website-tokens) repository, which holds the Tokens
  Studio source files of the Chassis tokens, and custom themes are made by changing the token values
  there. The guides named chassis-tokens, which is now the builder.

## 2026-10-19

### Changed

- The site is built with `@chassis-ui/docs` 0.10, `@chassis-ui/css` 0.10 and
  `@chassis-ui/tokens` 0.10. `vendor/assets` moves to 4382de9 of `app/docs`: the pages link one
  font stylesheet, `/static/fonts/fonts.css`, and load `ui-latin.woff2` where they loaded
  `text-latin.woff2`. The navigation bar and the footer inline the new Chassis logo, in the colors
  of the theme, and the search of the header is narrower between 1024 and 1280 px.
- Headings and titles are in the display family, Montserrat, the default tokens have new base
  colors, and buttons, badges and the other components lose their background gradient.
- The styles of the site read the `--cx-*-ui-*` custom properties, which css 0.10 names in place
  of `--cx-*-text-*`, and the "On this page" label of a component page uses `.font-h6`.

## 2026-10-12

### Changed

- The site is built with `@chassis-ui/docs` 0.8, and its pages load their fonts from
  `/static/fonts/`, the docs build of chassis-assets, no longer from Google Fonts: no page requests
  `fonts.googleapis.com` or `fonts.gstatic.com`. `vendor/assets` moves to 784d885, chassis-assets
  0.3.1, and `pnpm vendor` and `pnpm sync-submodules` build its fonts with
  `--subset latin --subset latin-ext --subset symbols2 --split`. A page loads `text-latin.woff2`
  and `code-latin.woff2`, with `code-symbols2.woff2` for the box drawing characters of the file
  trees in code blocks, which a fallback font draws narrower than the code around them. Text in
  Inter has the width it had. Italic text is drawn with the italic of Inter, where the upright
  font was slanted.
- **Code**: code is 2.6% wider. The Fira Code of chassis-assets, version 6.002, has an advance of
  0.615 em, where that of Google Fonts has 0.6 em, and a lower line. A line with inline code is
  half a pixel taller: the tokens pages are 4 to 23 px taller, and the guides with code blocks up
  to 18 px, or 75 px on a phone, where more inline code wraps.

## 2026-10-08

### Changed

- The site is built with `@chassis-ui/css` 0.7 and `@chassis-ui/tokens` 0.7. The navigation bar,
  the footer and the sections of the home page have a page margin of 1rem, and 1.5rem from
  768 px, where it was 0.75rem. The gap of a grid is 1rem, and 1.5rem from 768 px, where it grew
  with the screen from 0.5rem to 2.5rem: the footer columns and the section headers of the home
  page move by up to 21 px, and the home page is 20 to 28 px taller. Subtle text is a little
  stronger, and the dark theme has lighter inline code and lighter warning and info callouts. The
  guides and the pages of a component are where they were.

## 2026-10-07

### Changed

- The site is built with `@chassis-ui/css` 0.6 and `@chassis-ui/docs` 0.7, and its own pages use
  the CSS grid, `.grid` with `col-span-*`, in place of the flexbox grid that css 0.7 removes. The
  section headers of the home page are a few pixels narrower from 1024 px, and the footer columns
  move by up to 20 px.
- **Component Libraries**: the components are listed in two columns from 576 px, with a gap
  between the cards. The page named classes that Chassis CSS no longer has, so the cards were in
  one column and touched each other.

### Fixed

- **Component pages**: the pages of a component have the page margin of 1rem below 1024 px, as the
  guides have. Their text touched the edge of the screen, and the properties and specifications
  pages scrolled sideways by 16 px on a phone.
- **Component pages**: the close button of the sidebar drawer closes it. It did nothing on the
  pages of a component.

## 2026-10-05

### Changed

- The repository releases nothing. The release workflow, the Changeset job of CI, the changesets
  and the scripts of a release are gone, and `package.json` is private. A change goes to
  `develop`, then the same commit to `staging` and `main`, and Vercel deploys the site. See
  [Deploying the site](.github/CONTRIBUTING.md#deploying-the-site).
- The images of the examples have alt text made from the name of the image, such as "Alert screen
  size large". It read "undefined example image".
- The home page is titled "Chassis - Figma · Tokenized Components for Scalable Design Systems",
  the title and the subtitle of `config.yml`, with `@chassis-ui/docs` 0.6.3. It was "Chassis
  Figma - Tokenized Figma Component System · Chassis - Figma".

### Fixed

- **Images**: `vendor/assets` moves to def4a90, which has `list-item-text-input-active` and
  `table-row-type-odd`, the two images that the list and table variants pages named without a
  file. Every image name of the content now has a file. The commit removes
  `table-row-type-data`, which no page names, and changes `list-item-text-input-inactive`
  (light) and `table-row-type-edit` (dark).
- **Alert**: the specifications page shows the images of the alert window and the alert screen,
  `alert-window-specs` and `alert-screen-specs`. It named `alert-window`, a file that is not
  part of the library images, and `alert-screen`, which has no file.

## 2026-10-04

### Added

- The first release of the documentation of the Chassis Figma libraries, 0.1.0, at
  [chassis-ui.com/figma](https://chassis-ui.com/figma/):
  - **Getting Started**: an introduction, the library setup, and the tokens, asset, component and guide libraries
  - **Design with Chassis**: working with themes, using page templates, updating the libraries and exporting assets
  - **Components**: 37 components, each with its variants, properties, specifications and tokens
  - **Site**: built with `@chassis-ui/docs` 0.6, with a Pagefind index under `/figma/pagefind/` that the search of chassis-ui.com reads
