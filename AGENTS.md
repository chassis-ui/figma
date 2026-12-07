# Agent instructions

This repository is the documentation site of the Chassis Figma libraries. Setup, layout,
commands, commit conventions and what CI checks are in
[.github/CONTRIBUTING.md](.github/CONTRIBUTING.md); follow it.

## Writing

- The guides are in `site/content/docs/`, in the sections `getting-started/` and
  `design-with-chassis/`, and the tabs of the components in `site/content/figma/<component>/`.
  Shared callouts are in `site/content/callouts/`.
- Style guide: [WRITING.md](WRITING.md). Tutorial voice (`you` and `your` allowed) for the
  guides, instructive voice (no `you`, `your`, `we`, `our`) for the component tabs and for the
  text in the Figma files, and `we` and `our` nowhere. Describe behavior, not benefits. The
  headings of a guide are in sentence case, under about 25 characters, each followed by a
  sentence.
- **The guide is the reference, not the existing pages.** Most pages are older than the guide
  and break its rules. Do not copy a convention from a page.
- Every name in a page (a library, a page, a component, a property, a slot, a Variable, a style,
  a Collection, a Mode) must exist in the Figma files, as written. Every component is a page of
  the one file cx.components.UI, and the Variables and styles are in cx.tokens.MAIN: a page that
  speaks of `cx.comp.*` or `cx.asset.*` files is out of date, and nothing is taken from it.
- The Variants, Props, Specs and Tokens tabs say what Figma says. Change their wording in Figma
  and sync them with the skill below; do not edit them by hand.
- Read sections 21 to 23 of the guide before you write a component description or a
  documentation link, or name a property, in the Figma file cx.components.UI.
- Run `pnpm site:lint:prettier` and `pnpm site:build` after editing a page. The build fails on a
  `[[docsref:]]` link to a page that does not exist.

## Skills

Project skills live in [`.agents/skills/`](.agents/skills/). `.claude/skills/` links to the
same folders for Claude Code.

- [`sync-figma-docs`](.agents/skills/sync-figma-docs/SKILL.md): updating, checking or creating
  the tabs of a component in `site/content/figma/{component}/` from its page in the Figma file cx.components.UI. Read the
  skill before you edit those files, even if your agent doesn't load skills by itself.
- [`review-figma-component`](.agents/skills/review-figma-component/SKILL.md): reviewing one
  component page of cx.components.UI before the libraries are published: its component sets,
  its Docs frames and its site tabs. Its
  [review log](.agents/skills/review-figma-component/references/review-log.md) says which pages
  are done and what is still open.

A new skill goes in `.agents/skills/<name>/`, with a link to it from `.claude/skills/<name>`:

```sh
ln -s ../../.agents/skills/<name> .claude/skills/<name>
```
