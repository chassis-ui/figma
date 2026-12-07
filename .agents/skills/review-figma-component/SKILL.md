---
name: review-figma-component
description: 'Review one component page of the Figma file cx.components.UI before the libraries are published: audit its component sets (property names, descriptions, variables, Tokens Studio data, raw values, layer names), compare its Docs frames and the site tabs with what the components really have, report the findings as A (component fixes), B (docs fixes) and C (the owner''s call), then apply only what the owner approves and sync the site. Use when asked to review, audit or continue the review of a component page, or to "do the next page". Takes a page name (Notification, Nav - Tab).'
argument-hint: '<figma page name>'
---

# Review a component page

One page of **cx.components.UI** at a time: find what is wrong in the components and in their
documentation, report it, fix what the owner approves, and leave the site saying what Figma says.

The goal behind it: the Chassis Figma libraries are being made ready for the Figma Community.
A designer who opens a component must find clear property names, a description, tokens on every
value, and documentation that matches.

- Components file: cx.components.UI, file key `c40DHaakYrjCNK1ugIf1H2`. Every component is a page.
- Tokens file: cx.tokens.MAIN, file key `D0x5Ckc7drwg9v4G9LUlu3`. Read it to look up a variable
  or a style; this skill does not change it.
- Site tabs: `site/content/figma/{component}/` in this repository.

**Read [references/review-log.md](./references/review-log.md) first.** It says which pages are
done, which are skipped, which is next, and what is still open.

## Rules

These come from the owner's decisions during the review. They override a general convention.

1. **Nothing changes before the owner approves it.** The first turn on a page only reads and
   reports. Apply exactly the groups or items the owner names, nothing more.
2. **A rebind changes the Tokens Studio data and the Figma binding together.** See
   [references/tokens-studio.md](./references/tokens-studio.md). A Figma binding alone breaks.
3. **The section that holds the component sets stays unnamed.** A name nests the sets in the
   library menu.
4. **A variant keeps the name the code uses.** A true/false _variant_ is `flush`, not
   `is-flush`: the CSS class and the React prop are `flush`. Only _boolean_ properties take
   `has-` or `is-`. The CSS is in `chassis-css/packages/css/scss/`.
5. **An unbound gap that does nothing is a leftover.** A frame with one child, or a gap no
   variant shows, has Figma's default gap left behind: set it to 0, do not bind it. Propose a
   token only when the design needs the space.
6. **Unit tokens stay.** Do not replace `space.unit.8` with `space.context.xsmall` because the
   values are equal, unless the owner asks.
7. **Figma is the source of the docs, with one exception.** When a Docs frame holds generic text
   copied from a sibling page and the site tab has text written for this page, do not overwrite
   the site: report it and propose writing the site text into Figma. A single differing
   sentence still follows Figma.
8. **A description is two lines:** what the component is, then what its properties do not show.
   No `Keywords:` line. Instructive voice, no "you". Read sections 21 to 23 of
   [WRITING.md](../../../WRITING.md) before writing one. Hidden sets (a name that starts with
   `_`) get none.
9. **Never delete a component, and never change how a published component looks or measures,
   under a general approval.** Put it in group C, say what would change, and wait for a clear yes.
10. **Commit only when asked.** Nothing is published in Figma by an agent.

## Tools

The Figma MCP server: `create_session` with the file key before the first file call, then
`use_figma` and `get_screenshot`. Load the `figma-use` skill before `use_figma`. `skillNames` is
`figma-use` for a read, `figma-use,figma-generate-library` for a write to components and
`figma-use,figma-generate-design` for a write to Docs frames.

A `use_figma` call that throws saves nothing. Use that: check the state a script expects and
throw when it differs.

The scripts in [scripts/](./scripts/) are templates. Set the constants at the top and pass the
whole file as the `code` of one `use_figma` call.

| Script                                       | For                                                            |
| -------------------------------------------- | -------------------------------------------------------------- |
| [audit-page.js](./scripts/audit-page.js)     | the component sets of a page: properties, bindings, flags      |
| [detail-dump.js](./scripts/detail-dump.js)   | every layer of chosen sets, when a finding needs a closer look |
| [read-docs.js](./scripts/read-docs.js)       | the four Docs frames as compact text                           |
| [usage.js](./scripts/usage.js)               | where the components of the page are used in the file          |
| [edit-helpers.js](./scripts/edit-helpers.js) | helpers to copy into a write script                            |

## Procedure

### 1. Audit the components

Run `audit-page.js`. For each set it prints the properties with naming flags, the layer tree of
the first variant, every binding of the set's own layers as a pattern over the variants, and
the flags. Read the flag list at the top of the script.

Then look for what a script cannot judge:

- A property the panel should show and does not: an icon that cannot be swapped, a text that
  is not a text property, a nested instance whose properties the docs describe but that is not
  exposed.
- The same thing named two ways on one page (`Passive` and `inactive`), or `Property 1`.
- A set and its use that disagree: an instance that overrides the tokens of its component.
- States that should differ and do not, or two variants that use different tokens for one value.
- A published set with no description, or with a documentation link that has no anchor.

Use `detail-dump.js` only for the sets a finding is about. Use `usage.js` before proposing a
change to a hidden set, or a deletion. Take one screenshot of the component section when the
structure is not clear from the text.

Check every token name against the token source before calling it missing or wrong
(`chassis-tokens/vendor/tokens/source/base/*.json`).

### 2. Read the Docs frames

Run `read-docs.js` with `FULL = false`. Compare each frame with the components:

- **Props:** every value, the default, every property of every published set, no property the
  component does not have.
- **Specs:** every row names a token the layer really binds; layer names are the names of the
  layers; the blocks cover the variants that differ; the numbers are in order.
- **Tokens:** the rows are the component tokens and the shared and context tokens the
  components bind, with the base each has in the token source.
- **Variants:** only compared with the site.

[references/docs-frames.md](./references/docs-frames.md) lists the template leftovers that keep
turning up.

A page may have no Docs section (see the list in the sync skill's
[figma-structure.md](../sync-figma-docs/references/figma-structure.md)). Then the review covers
the components only, and whether to document the page is a group C question.

### 3. Read the site tabs

Read `props.mdx`, `specs.mdx`, `tokens.mdx` and `index.json` of the folder whose `figmaPage` is
the page. Compare `variants.mdx` by counting: the same number of texts as the Variants frame,
each with the same length. Note every place where the site differs from Figma, and which of the
two is right about the component.

### 4. Report

One message, nothing changed yet. Three groups, each item numbered (A1, A2, B1, C1):

- **A. Component fixes I recommend.** Names, removed variables, missing Tokens Studio data, raw
  values, missing properties, layer names, descriptions. For each: what is wrong and what it
  becomes. Say when a fix changes a size or a look.
- **B. Docs fixes.** By frame (Props, Specs, Tokens), then what only the site has wrong.
- **C. Your call.** What needs a decision: a visible change, a deletion, a rename with two good
  answers, a gap in the design, something that belongs to another page. Give a recommendation
  when there is one.

Keep it short: the finding and the fix, not the search. Then ask which groups to apply.

### 5. Apply what was approved

In this order, one write call per step, each with a readback:

1. **Components.** Renames, properties, layer names, descriptions, Tokens Studio data and
   bindings. Return the sizes of all variants before and after; an unexpected change is a
   reason to stop and look.
2. **Props frame**, **3. Specs frame**, **4. Tokens frame.** Use the helpers. Run
   `read-docs.js` with `IDS = true` on the frame first when the ids are not in front of you.
3. **Readback.** `read-docs.js` with `FULL = true` on the frames that changed.

When a fix turns out different from what was reported (a token has another value, a set wraps
after a change), do the sensible thing within what was approved and say so in the report.

### 6. Sync the site

Follow the [sync-figma-docs](../sync-figma-docs/SKILL.md) skill for the format. Write only what
the readback says. Change a tab in place when a few lines differ; rewrite it from the readback
when most of it does. Keep the forms the tab already uses: a nested property is
`header -> has-subtitle` on the site, and a composite value is joined with ", ".

Then, from the repository root:

```sh
node .agents/skills/sync-figma-docs/scripts/check.mjs {component}
pnpm exec prettier --write site/content/figma/{component} CHANGELOG.md
```

Add an entry to `CHANGELOG.md` under today's date when a reader of the site would notice the
change. A page with no site folder gets no entry.

### 7. Close the page

Report what was applied, group by group, then **what differs from the plan**, then what is not
verified: `pnpm site:build` if it was not run, and that Tokens Studio must be run on the page by
the owner. List the open C items.

Update [references/review-log.md](./references/review-log.md): move the page to Done and write
its open items. Then ask whether to go on to the next page.

## Keeping a session small

A page costs a lot of context: an audit, four frames, three tabs, and a readback. The review
of a few pages fills a session.

- One audit call and one Docs read per page. Do not read a frame twice.
- `FULL = true` only for the frames that changed, and only once, for the site.
- `detail-dump.js` only for the sets and the depth a finding needs.
- Screenshots only to check something visible, at a small `maxDimension`.
- Do not retype a whole tab to change four lines.
- Start a new session every three or four pages. The review log carries the state, so the new
  session starts from this skill and that file.
