# Review log

The state of the page-by-page review of cx.components.UI. Update it at the end of every page:
move the page to "Done", and write its open items here. The repository and the Figma file hold
the changes; this file holds what is still undecided.

Last updated: 2026-11-18, after Mobile Sheet.

## Progress

Pages are reviewed in the order of the file.

- **Done:** Accordion, Alert, Badge, Breadcrumb, Button - Solid, Button - Smooth, Button -
  Outline, Button - Link, Button Group, Card, Carousel, Chart (a safe pass only: names and
  descriptions), Chip, Close Button, Comment, Datepicker, Dropdown, Floating Button, Form Check,
  Form - Floating, Form - Outline, Form - Regular, List, Map (components only: it has no Docs
  section and no site folder), Message, Modal, Nav - Segment (its site folder, `segment`, was
  created in the review), Nav - Tab, Notification, Page Title (components only: it has no Docs
  section and no site folder), Pagination, Progress, Section, Story, Table, Toggle Button
  (components only: it has no Docs section and no site folder), Tooltip, Mobile Alert, Mobile
  Button (its site folder, `mobile-button`, was created in the review), Mobile Bottom Navigation, Mobile Top
  Navigation, Mobile Section and Mobile Sheet (components only: they have no Docs
  section and no site folder).
- **Skipped by the owner:** Navbar.
- **Next:** the pages under ❖ MOBILE (Mobile Keyboard, Mobile System), and the pages under ❖ ASSETS (App
  Icon, Assist, Avatar, Background, Icon, Image, Logo, Rating, Scrollbar, Skeleton, Slot,
  Spinner, Switch, Text).

State of the work: everything in the repository is uncommitted on the branch `develop`. Nothing
is published in Figma. `pnpm site:build` was run after Mobile Top Navigation, on all the tabs
changed up to then, and passed. Tokens
Studio has not been run on the changed pages by an agent (it cannot); the owner runs it.

## Open items by page

Items the owner has not decided. "C" numbers are those of the review of that page. The reviews of
Accordion, Alert and Chart are older and their open items are not listed here: ask the owner, or
read the earlier transcripts, before assuming there are none.

### Badge

- Cap Badge and Ribbon Badge look unfinished: no Tokens Studio data, fixed to the primary
  context, plain text layers. Bring them up to standard, or deprecate them?
- Strip Badge uses context tokens, not badge tokens; its curl is bound to a primitive color.
- Store badges are brand artwork: check the badge terms of Apple, Google and Microsoft before a
  Community release.
- Six of the nine sets are undocumented (the Docs and the site cover Solid, Smooth, Outline).

### Breadcrumb

- The text layers are plain text, not Assets, and the labels are not text properties.

### Buttons (Solid, Smooth, Outline, Link)

- All booleans default to true, so a new button shows both icons, a badge and a caret. Changing
  the defaults changes existing instances.
- Stray overrides on the nested badges (padding bindings that resolve to 0).
- The documentation links of Solid open the top of the page: one heading covers both sets.
- Smooth: press looks like idle (both `bg-even`).
- Only Solid has `color.button.*` tokens; the other styles use context colors directly.

### Button Group

- Button Group has no size: its radius is always `borderRadius.button.medium`.
- The count of Cart Button Group is not a text property.

### Carousel

- Hero Carousel has no slot for content; the other two have an `items` slot.
- The owner answered "Fix the rest" to this review, and corrected one finding: Small Carousel
  does have pagination, bound to `has-pagination`.

### Close Button

- The root has a gap bound to `space.button.[size]-gap` around one child.

### Comment

- The avatars are sized with `size.unit.48` and `size.unit.32`; there are no comment tokens.

### Datepicker

- The day, weekday and label cells hold plain text layers, not Assets.

### Dropdown

- `show-menu` is a boolean without a prefix (suggested: `is-open`). Chassis CSS calls the
  component `.menu`; `orientation` and `type=separator` do not follow the code names.
- The slot is named `dropdown`; `menu` would say what goes in it.
- All four booleans default to true.
- `color.dropdown.fg-main` exists and nothing on the page uses it.
- The slot descriptions say "Allows you to…"; the component tabs do not use "you".

### Floating Button

- No component tokens: context spaces, `font.ui.small.strong`, primitive
  `shadow.elevation.default.20/30/40`. A brand cannot change its elevation without a token.
- The content does not scale with the size (the icon, caret and label are the same in all three).
- Press has the elevation of idle.
- The intros say "Material Design FAB-equivalent"; the site intro was kept shorter than Figma.
- The folder has a `guidelines.mdx` that was not reviewed.

### Form Check

- Card Check is published and undocumented. Its title and body have a raw 2px gap in medium
  and large.
- Card Check, primary state: checked uses the help of `type=idle`, unchecked of `type=focus`.
- The help icon is one step larger than the form-input icon tokens.
- Check Input has 15 unused `type=indeterminate, checked=false` variants.
- The three `_ … Check Mandatory` sets are identical.
- The large radio is 32px high with `space.unit.4`.

### Form - Floating

- `dropdown` on Floating Form Field needs a prefix (suggested: `is-open`, with Dropdown).
- The field label is regular; the old spec says strong, and `font.form-input.medium-label` exists.
- The Docs sections are "Form Input" and "Form Field"; the sets are Floating Form Input and
  Floating Form Field. The site titles both form-floating and form-regular "Form Input".
- `icon-instance` has 244 preferred values on three sets.
- `borderWidth.form-input.floating` exists and nothing uses it.

### Form - Outline

- `dropdown`, the section names and the preferred icons, as on Form - Floating.
- The icon frames got a 2px top padding (`space.unit.2`) to center the 20px icons. It is not in
  the Specs.

### Form - Regular

- The textarea field has a fixed height of 152 with 28px of empty space; the intent is unknown.
- Form Label, Form Help and the two Regular Input assets are published and undocumented.
- `font.form-input.large-label` and `small-label` have no user.
- The folder has a `guidelines.mdx` that was not reviewed.

### List

- Common List Item is published and undocumented. List Event and List Swipe have no Specs section.
- The component says `content`; it was `type` in every doc before the sync.
- `color` on List Event is a true/false variant; the Variants frame calls the values Basic and Fancy.
- `swipe-left` and `swipe-right` repeat the name of the component.
- Common List Item uses `color.context.default.icon-main` where iOS List Item uses `color.list.icon`.
- List Event has a raw gap of -4; List Swipe has a spacer with a raw gap of 320.
- The site writes nested properties as `text-type`; the Figma frame writes `text:type`.

### Map

- Should Map get Docs frames and site tabs?
- Figmap plugin leftovers, unused in the file: nine "Default marker component" components
  outside every section, a loose "Basemap image", a group "Figmap", and the section "Figmap -
  Components" with six 1920×1080 components (one named "Figmap - UNUSED"). Not deleted: other
  files may use them.
- Map Controls: the fill behind the zoom buttons is hidden, but its Tokens Studio data remains.
- `color.map.point-active`, `point-inactive`, `trip-start`, `trip-stop` exist and are unused;
  the marker shadow uses a primitive color.
- Set names mix "Map Point-Drive" and "Map Walk Point".
- Four sets have a single variant. `large` is a true/false variant where others have `size`.
- The Dropdown Menu inside Map Input is hidden and no property shows it.

### Message

- **Value names.** The Props and Specs follow the components (`sent`, `received`, `seen`;
  `image-text`, `reply`, `replied-image`). The Variants frame and tab still say "Pending",
  "Delivered", "Image", "Image Reply", and the Specs section is titled "Embed Item". Either the
  Variants follow, or the components take the docs' names (`delivered` reads better than
  `status=received` inside a received message).
- Message Suggestions is published with no section in any tab; its link has no anchor.
- The attach and send icons of Message Form cannot be swapped by a property.
- `color.message.bg-chat` is in the Tokens frame and no component on the page uses it.

### Modal

- The Back Button's width and height are bound to `size.unit.24/28/32`, but its minimum size
  of 40 or 48 wins, so the binding does nothing.
- `size=large` uses the Medium Header and Footer; only the full-screen large variant uses the
  Large ones. The description says so; the owner has not confirmed it is intended.
- The six hidden sets have one variant, `variant=default`.
- The `modal-content` card says "Allows you to freely add…".
- Modal Screen has a gap bound to `space.context.3xlarge` around its single child.

### Nav - Segment

- **The badge makes the item taller than its bar.** With the badge on, Nav Segment Item is 36 /
  44 / 26 high against `size.segment.[size]-main` of 32 / 40 / 24. One badge size down fixes
  medium and large; small has no smaller badge. It changes the look.
- Hover looks like idle: there are no hover or disabled segment tokens
  (`color.context.default.fg-disabled` is bound directly).
- All three booleans default to true, as on the Buttons.
- The Solid Badge is not exposed, so its count cannot be set from the panel of the item.
- **Images.** The site folder `segment` has no images: the 13 names its tabs use are the export
  names of the Docs frames (`segment-item-*`, `nav-segments-*`), and they need a release of
  `chassis-ui/website-assets`. `check.mjs segment` fails on them until then.
- The example of the Nav Segments section of the Specs frame is a group named "Group 1" with no
  export setting, so the specs tab has no image for that section (`nav-segments-specs` would
  follow the other names).
- The intro of the Tokens frame says "so you can understand"; the component tabs do not use "you".
- The title and the description in `segment/index.json` were written in the review: the owner
  has not confirmed them.

### Nav - Tab

- **Set names against the code.** Chassis CSS calls the regular style `.nav-underline` and the
  fancy one `.nav-tabs`; the sets are Regular Nav Tab Item and Fancy Nav Tab Item.
- No tab tokens for space, size or color: the items use context tokens and `space.unit.10` and
  `6`. Nav Tabs has no `size`, and its default items are medium.
- All five booleans default to true, `is-active` included.
- The Solid Badge is not exposed.
- **The callout under Style Variants** in the Variants frame says "Each component has the same
  style and context variants", a text of the Button pages: the tabs have no context. It is not
  on the site. Suggested: "Each component has the same size and state variants."
- The Specs frame has a card 8, Indicator (the surface of the fancy tab), with no marker: the
  example is a regular tab, where the Indicator shows only its line (card 7, Line).
- The example layers of the Specs frame hold groups named "Group".

### Notification

- All booleans but `has-slot` default to true: a new Rich Notification has an icon, a close
  button and three buttons.
- **Overrides inside the outline buttons.** In the solid variants the Secondary and Tertiary
  actions carry nested overrides (two text styles, one fill with its plugin data). Seen in the
  audit, not traced. The same family as the open item on the Buttons.
- `color.context.default.transparent-color` is still in the Tokens frame; after the review only
  the nested Close Button uses it.
- The callout "Each component has the same style and context variants" is true here, and it is
  the text the Nav - Tab page copied.
- The slot description says "Allows to freely add…", as on Modal and Dropdown.
- The `Left` variant of the Annotation Mark in the Specs example was an empty instance; it was
  replaced by a copy of marker 1 set to `Left`.

### Page Title

- Should Page Title get Docs frames and site tabs?
- The nested title asset is exposed now, under the layer name "Title Asset" (it was
  `_ Large Title Asset` and `_ Small Title Asset`); the owner has not confirmed that name. Its
  chip and its back button are not exposed, so their label and icon still need a deep select.
- The pen icon after the subtitle is fixed: no property hides or swaps it.
- The breadcrumb variants of the assets build the path from text Assets, not from the
  Breadcrumb component; one of the layers is named "Basic Text Asset".
- No page-title tokens: the title is `font.ui.2xlarge.mass` and `font.ui.xlarge.mass`, while
  `font.context.title.large`, `medium` and `small` exist and nothing on the page uses them. The
  widths 1024, 768 and 360 are raw.

### Pagination

- **The Docs describe hidden sets.** The sections Page Number and Page Arrow document
  `_ Page Number` and `_ Page Arrow`, which are not published. Keep them as a reference of the
  parts, or publish the two sets.
- **Button Pagination is published and undocumented**: no section in any frame, and its link has
  no anchor. Its root has a raw gap of 1, the divider between the buttons. Its property is
  `state` now, as on Simple Pagination.
- **Fixed content.** Simple Pagination has five numbers and no slot; its numbers and arrows are
  not exposed, and the page number and "Text Before" are plain text layers. The two selects of
  Advanced Pagination are not exposed.
- The dots take `color.pagination.dot-idle` and `dot-active` now (the owner's call). The active
  dot went from the primary color to the main foreground, and the idle dot is lighter.
- The example of the Dot section of the Specs frame has a marker 3 with no card.
- Advanced Pagination has no separator; the docs no longer list one. Adding one to the component
  would change how instances look.
- The nested arrows and page numbers still carry redundant overrides of radius and fill that
  equal their component's values.

### Progress

- **Two sets are published and undocumented:** Animated Progress Indicator and Mobile Progress
  Indicator. The second may belong with the Mobile pages. Their links open the top of the page.
- **Property meanings.** Thumb Progress Step has `number` among its states, though it is a kind
  of mark; the Props frame lists next, current and past only. The progress bars call their fill
  level `state`.
- **Loading Indicator overrides the colors of its bar**: `primary.base-color` and
  `border-subtle` where Progress Bar has `cue-main` and `dim-slight`.
- **Fixed content.** The flows have five or six steps, no slot, and steps that are not exposed.
- The gap of Chip Progress Step was bound to a removed variable with a value of 0; it is
  `space.unit.0` now. No `space.progress.*` token exists.
- The value names of Mobile Progress Indicator (`determinate`, `determinate-label`, `spinner`)
  were chosen in the review; the owner has not confirmed them.
- The examples of the Specs frame repeat marker numbers, and the flow example has a marker 5
  with no card.
- The Props frame has two `state` cards for Progress Bar and two `step` cards for Progress Flow,
  each with a condition (`segmentation:`, `type:`), because the sets have different values.

### Section

- **Mobile Footer is published and undocumented.** It uses Mobile Button and may belong with the
  Mobile pages. Its small and large variants use medium buttons. Its link opens the top of the
  page. Its booleans have the names of Section Footer now.
- **Two section tokens are unused:** `borderRadius.section.main` (8px) and
  `borderWidth.section.main` (0). Section Block binds `borderRadius.context.medium` (6px) and
  `borderWidth.context.medium` on its `content` slot. Rebinding the radius changes the corner.
  The Tokens frame lists both pairs.
- **Defaults.** Every boolean is true: a new footer has three buttons, a new block has a header,
  a footer and a separator.
- **Layer names left as they are:** the title of Section Header is the instance "Asset", and the
  assist is "Medium Right Assist". The Specs cards are named after them ("Asset", "Action 1").
- The header example of the Specs frame has a marker 4, on the assist, with no card. The footer
  example repeats the markers 1 and 2.
- The separator is not in the `flush=true` variants, so `has-separator` does nothing there; the
  Props cards say `flush: false`.

### Story

- **The image `story-button-typestate-unread` was renamed in Figma** to
  `story-button-state-unread` (the export layer in the Variants frame). The site still uses the
  old name, which is the one in the released images. After the next release of
  `chassis-ui/website-assets`, change the name in `site/content/figma/story/variants.mdx`.
- **Story Carousel has an `items` slot now** (the owner's choice), made with `createSlot()` on
  each variant and linked to one property. The gap, `space.unit.16`, moved from the carousel to
  the slot. The example images of the site were made before the slot; they look the same.
- The variant `is-unread` is `unread` now (the owner's choice); Story has no counterpart in
  Chassis CSS to take a name from.
- The "items" card of the Specs frame has the number 2 and no marker in the example.
- Story has no tokens of its own: sizes, spaces and radii are unit and context tokens.
- Avatar in Story Button is not exposed. Its overrides repeat the values of Common Avatar.

### Table

- **Three sets are published and undocumented:** Data Table (the table itself, with the slots
  `table-head` and `table-body`; `scroll` sets the prototype scrolling only), Table Input Cell
  and Table Empty. Their links open the top of the page. Documenting them needs new sections
  and new images.
- **Row names.** The variants are `odd` and `even`, their tokens `bg-data` and `bg-alt`; the head
  row is `head`, and the Variants title and the image say "header".
- **`option` or `check`.** The data cell value is `option`; the Variants title, the site heading
  and the image say Check, and the head cell calls it `checkbox`. The Props card says `option`.
- The `custom` data cell has no slot; it holds a text.
- The image `table-cotainer-props` is misspelled in Figma and on the site. The Props example of
  Table Row has no export layer, though the site has the image `table-row-props`.
- The head row keeps a hidden stroke with plugin data for a bottom border (`borderColor`,
  `borderWidthBottom`): a run of Tokens Studio may show it. Not changed.
- The body rows bind their border at the top; the plugin data said bottom and says top now.
- The icon of the `icon` data cell (24px) and the texts of the `custom` cell and of the table
  variant of Table Empty have no Tokens Studio data. The Text Asset of the data cell is not
  exposed.
- The Specs frame had no blocks: the variant rows were made from the component Component Spec
  Variant (key `9effd3f459b86f76b28edf497ccaf24c6afc2201`). The Indicator card of Table Row has
  the number 2 and no marker; the head cell example repeats marker 2.

### Toggle Button

- **The page is undocumented:** no Docs section, no site folder and no documentation links on
  the two sets. Documenting it means writing the four Docs frames in Figma first, then the site
  folder and its images.
- **Names.** The sets are Basic Common Toggle and Icon-Only Common Toggle; the pattern of the
  buttons would give Toggle Button and Toggle Icon-Button.
- The toggles have no press state (idle, disabled, hover); Solid Button has one.
- The toggles use the tokens of the button (`color.button.*`); there are no toggle tokens. An
  active default toggle takes the primary colors, an active primary one the secondary colors.
- Nothing is exposed, as on Solid Button: the label and the badge are set on the nested layers.

### Tooltip

- **The image `black` was renamed in Figma** to `tooltip-context-black` (the export layer in the
  Variants frame). The site still uses the old name, which is the one in the released images.
  After the next release of `chassis-ui/website-assets`, change the name in
  `site/content/figma/tooltip/variants.mdx`.
- **Tokens.** There is no `shadow.tooltip.main`: the tooltip uses `shadow.dropdown.main`.
  `borderWidth.tooltip.main` exists and nothing uses it; the tooltip has no border.
- The fill and the radius of the tooltip are on the nested Background (Shape, Rectangle); the
  Specs frame lists them on the card of the tooltip.
- The tokens tab of the site has a sentence over the Color table that is not in Figma.
- Renaming a slot property renames its slot layer too.

### Mobile Alert

- **The Docs frames were matched to the other pages** (the owner's choice): 102 text assets
  that had been swapped to the local `Basic Text  Asset` are the Docs assets again, and the
  footer says "Chassis UI". The method is in
  [docs-frames.md](./docs-frames.md#docs-frames-with-swapped-text-assets-the-mobile-pages).
  The other Mobile pages probably need the same before they can be read.
- The intro of the Tokens frame was the text of the Alert page; it has the text of the site
  now.
- `display` of Mobile Alert Screen has one value, `standard`.
- The buttons of the window follow Mobile Button now; they had context tokens with a
  horizontal padding of 20 where Mobile Button has 16.
- The site description of the page (`index.json`) calls the alerts "notification components".

### Mobile Button

- **The Docs frames were a copy of the Solid Button's and were rewritten** (the owner's choice)
  for Mobile Button and Mobile Icon-Button, in place: section headings, twelve variant samples,
  eleven property cards, the spec blocks per type and state, and the token rows. The site
  folder `mobile-button` was written from them.
- **The images do not exist yet.** The fourteen examples are export layers now
  (`mobile-button-props`, `mobile-button-specs`, `mobile-button-context-*`, `-type-*`,
  `-size-*`, `-state-*`); `check.mjs mobile-button` fails on them until the next release of
  `chassis-ui/website-assets`.
- **Swipe Mobile Button is published and undocumented.** Its two default variants differ:
  `position=left` has no fill and a label with a burn blend, `position=right` a `dim-subtle`
  fill and a normal label. Both carry a blurred Common Background with primitive colors
  (`white.t-50`, `neutral.20`) and no Tokens Studio data. Document it once that is settled.
- Nine variant samples show the badge in a "Component Meta @ DEPRECATED" instance, as the
  draft had them.
- The frames are 728px wide where newer pages are 768px, as on Button - Solid.
- The outline type takes its border from `color.button.[context].bg-[state]` and
  `borderWidth.context.xlarge`, not from the border tokens of the button.

### Mobile Bottom Navigation

- **The Docs frames were not swapped** on this page: `read-docs.js` and the helpers work as they
  are. The text "Progress Title" that `read-docs.js` prints among the Variants and Specs titles
  is a layer of the example (the title of the progress bar is named "Title Text"), not a heading.
- **Names chosen in the review** (the owner approved them): the hidden sets `_ Hero Item - …` are
  `_ Floating Item - …` with the layers Floating Frame, Floating Button and Floating Icon; the
  sets `_ Process - …` are `_ Progress - …`; the nested bar is the layer Nav Tabs, Nav Actions or
  Nav Progress in all six variants. The value `progress-step` stayed and the Docs follow it.
- **Glass.** The nested bars of the glass variants are exposed now and `has-nav-bar` hides their
  Nav Frame. The Tokens frame lists the glass tokens; the Specs frame has no glass section and no
  card for the container (its fill, the separator, the inset of Nav Frame): both need new example
  images. `dark` of the three glass sets shows in the panel now; the tab items bind the same
  colors in both values, only the Glass Background changes.
- **The glass progress bar is inset twice**: Nav Frame has `space.context.3xlarge`, and the
  instance of `_ Progress - Glass` overrides its horizontal padding from `space.context.medium`
  to `space.context.3xlarge`. Left as it is; resetting it changes the look.
- **Active floating button.** The Specs frame gave it `shadow.elevation.default.10`; the
  component has `shadow.elevation.default.20` in both states, and the Docs follow it now.
- **The Android sets** (`_ Tab Item - Android`, `_ Floating Item - Android`, `_ Tabs - Android`)
  are used by no variant of the published set, which has no platform property, and are
  undocumented. Their use on other pages was not checked.
- **Tab items.** The Props frame has three cards for them in the Nav Tabs section (`Tab Item:
active`, `has-label`, `icon-instance`), and their Label Asset is exposed. The floating items
  hold a plain text layer, not an Asset, so their label needs a deep select.
- The gap of -8 between the glass tabs is raw (there is no negative space token).
- All four booleans default to true: a new actions or progress bar shows a placeholder block
  above it. There are five fixed tabs and no slot, and the "slot" is an instance swap
  (`has-slot`, `slot-instance`), not a Figma slot.
- The Specs frame lists `borderWidth.context.zero` nowhere, though the Floating Button binds it;
  the Tokens frame has rows for unit tokens (`size.unit.28`, `space.unit.2` and others), because
  the page has no tokens of its own.
- The folder has a `guidelines.mdx` that was not reviewed. The title and the description in
  `index.json` were written in the review.

### Mobile Top Navigation

- **The Docs frames were not swapped.** The titles "Title" and "Chat Title" that `read-docs.js`
  prints in the Variants frame are layers of the examples, not headings.
- **Trip box radius.** `_ Trip - Basic` has a raw radius of 20 and plugin data for
  `borderRadius.base.context.3xlarge`, a path that is not a token; its instance in Mobile Nav
  Trip Bar (the layer Trip Item) still binds the removed variable `borderRadius/context/round-44`
  (22px on a box 96 high). No token has that value: `borderRadius.context.3xlarge` is 10px and
  `full` would be 48px. It is the only binding to a removed variable left on the page's own
  layers.
- **Chip states.** `_ Chip - Basic` has `idle` and `selected` now (it said `active`), as
  `_ Chip - Glass`. In Basic the idle chip has the solid foreground (`fg-solid`) on
  `dim-slight` and the selected one `fg-main` on `cue-slight`: the reverse of Glass. The colors
  were not changed.
- **"Nav Utility Bar" is no set.** The Docs keep the one section for six published sets (Mobile
  Nav Search, Segment, Tab, Chip, Trip and Calendar Bar); each Props card says its set in a
  condition (`set: Mobile Nav Search Bar`, written `@set:` on the site), and the six sets link
  to `#nav-utility-bar`. The Docs sections are still titled Nav Control Bar, Nav Title Item and
  Nav Action Item, without "Mobile"; the last two describe the hidden sets `_ Title - …` and
  `_ Action - …`.
- **Missing Specs.** The Search, Tab, Chip, Trip and Calendar bars and Mobile Top Navigation
  itself have no Specs section: they need new example images. The cards Left Frame and Right
  Frame have no rows. The examples repeat marker numbers.
- **The Tokens frame is not complete.** It lists the tokens of the control bar and the segment
  bar. Not listed: `color.context.default.cue-slight`, `fg-solid` and `transparent-color`, the
  primary, success and danger colors of the calendar and the trip, `size.icon.glyph.small`,
  `xsmall` and `2xlarge`, `shadow.elevation.default.10`, and most unit tokens.
  `space.context.small`, `space.context.3xsmall` and `size.unit.28` are listed and nothing was
  seen binding them.
- **Names chosen in the review** (the owner approved the group): `has-title`,
  `has-left-action`, `has-right-action`, `has-control-bar`, `status-instance`, `has-event`,
  `is-dropdown`; `type=basic` on Mobile Top Navigation (it was `default`); the nested layers
  Left Item, Right Item, Search Item, Segment Item, Tab Item, Chip Item, Trip Item, Week Item,
  Date Item, Weekday Asset, Label Asset and Date Asset.
- **Exposure.** About a hundred nested instances are exposed now (the items of the bars and
  their text Assets), so a Mobile Top Navigation shows a long panel. Say if that is too much.
- `dark` has one value on `_ Chip - Basic`, `_ Trip - Basic` and `_ Week - Basic`. The glass
  action binds its radius in the dark variants only.
- `size.nav-top.height` and `shadow.nav-top.main` exist and nothing on the page uses them; the
  page has no other tokens of its own.
- All five booleans of Mobile Top Navigation default to true. `state` of Mobile Nav Segment Bar
  is the number of the active segment.
- The sheet mask of the stack and modal types uses primitive colors and
  `color.utility.technical-default`, raw fills and raw radii of 38, with no plugin data.
- The folder has a `guidelines.mdx` that was not reviewed. The title and the description in
  `index.json` were written in the review.

### Mobile Section

- **The page is undocumented:** no Docs section, no site folder and no documentation links on
  Mobile Section Header, Footer and Block. Documenting it means writing the four Docs frames
  first, then the site folder and its images. Mobile Footer, on the Section page, is the same
  kind of leftover.
- **`type` of Mobile Section Block does almost nothing.** `basic`, `isolated`, `embedded` and
  `elevated` differ only in the radius of the content (`borderRadius.context.medium` for basic,
  `borderRadius.section.main` for the rest): no fill, no border, no shadow.
  `shadow.section.main` and `borderWidth.section.main` exist and nothing binds them. The web
  Section Block calls this property `style` (`basic`, `bordered`, `elevated`); here `style`
  exists too, with the single value `default`.
- **Spacing properties.** The web Section has `flush`; the mobile sets have `h-spacing` and
  `v-spacing`, and the header's `v-spacing` is `small, zero` where the footer's and the block's
  is `zero, medium`.
- The booleans have the names of the web Section now (`has-icon`, `has-assist`,
  `has-separator`, `has-2nd-action`, `has-3rd-action`, `has-header`, `has-footer`). The
  Separator layer exists in half of the variants only, so `has-separator` does nothing in the
  others.
- **Layer names left as they are**, as on Section: the title is the instance "Asset", the
  text actions of the footer are two instances "Asset", and the assist is "Medium Right Assist".
- The content is an instance swap (`content-instance`), not a slot as on the web Section Block.
- The header's booleans default to true and the footer's `has-icon` and `has-assist` to false.
  In the footer they apply to `type=action` only, and the two action booleans to the other
  types.
- `space.context.zero` resolves to 0.001 in these components, not to 0.

### Mobile Sheet

- **The page is undocumented:** no Docs section, no site folder and no documentation link on
  Mobile Sheet. Documenting it means writing the four Docs frames first, then the site folder
  and its images.
- **Fixed content.** The list variant has eight actions and the icon variant two rows of four
  items, with no slot: fewer means hiding layers. A slot would be the fix, as on Story Carousel.
- **Names chosen in the review** (the owner approved the group): the hidden sets are
  `_ Mobile Sheet Item` and `_ Mobile Sheet Action` (it was `_Mobile Alert Action`); the
  item's variant is `type` with `icon` and `avatar` (it was `Mugshot`); the layers are Options
  Frame, Title Asset, Header, Action 01 to 08, Cancel Action, Item Row 01 and 02, Item 01 to 04,
  Separator and Label Asset.
- The item has an instance swap `icon-instance` and a text property `label` now. Its label is
  still a plain text layer, not an Asset.
- The icon of the item is 60px (`size.unit.60`) and the avatar 64px (`size.unit.64`).
- There are no sheet tokens: the sheet uses context tokens, and its surface is
  `color.context.alternate.dim-main`.

## Left for the Assets pages

Findings on instances of assets, to fix on the page of the asset:

- **Medium Right Assist:** Section Header and Section Footer override the gap inside the nested
  instance with `space.context.small` (seen on Section and on Mobile Section, where the Large and
  Small Right Assist are overridden too).
- **Indicator Background, `position=bottom`:** the Line has no height binding where
  `position=top` binds `size.asset.indicator` (seen in the audit of Nav - Tab, not opened).

- **Removed variables** `round-20`, `round-24`, `round-32` on the Avatar radius and `round-48`,
  `round-56` on the Floating Icon-Button used as a carousel arrow. The plugin data says
  `borderRadius.context.full`, which is right. Check whether the Floating Button review fixed
  the second one.
- **Vertical Scrollbar:** a raw radius of 8 and a primitive fill without Tokens Studio data.
- **Image placeholder and Basic Switch:** fills without Tokens Studio data (seen on List, Message).
- **Common Background, `type=blunt-small`:** a raw radius of 4 on the instance (seen on Message).
- **Common Avatar:** a layer named "Ellipse 5".
- **Basic Placeholder, `type=content`:** its fill, `color.context.default.bg-evident`, has no
  Tokens Studio data (seen on Mobile Bottom Navigation, where it is the Slot Content, and on
  Mobile Section Block; the fill is not an override, so it belongs to the asset).
- **iPhone Home Bar** (Mobile System): its property is `Type`, with a capital.
- **iPhone Island Status Bar** (Mobile System): raw paddings of 11 and 6, a text with no text
  style and no Tokens Studio data, and the property `Type` (seen on Mobile Top Navigation).
- **Glass Background** (Background): its layers Shadow, Fill and Glass bind the removed
  variable `borderRadius/context/round-44`. On the pills of Mobile Top Navigation `full` gives
  the same corner; on the trip and week boxes (about 100px high) it does not.
- **Basic Text Asset:** the component is named "Basic Text Asset", with two spaces, and so are
  several "… Name Asset" components of the Docs.

An idea raised and not done: sweep the whole file once for bindings to removed variables,
instead of finding them page by page. `audit-page.js` now reports them for the page it audits.
