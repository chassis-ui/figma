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
