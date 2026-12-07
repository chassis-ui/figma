# Documentation Style Guide

How to write for the Chassis Figma libraries: the pages of the site (`site/content/**`) and the text inside the Figma files. It follows the language and voice of the [chassis-ui/css guide](https://github.com/chassis-ui/css/blob/main/WRITING.md), as the [chassis-ui/tokens guide](https://github.com/chassis-ui/tokens/blob/main/WRITING.md) adapted them, and adds what is particular to Figma.

**The guide is the reference, not the existing pages.** Most pages predate it and break several of its rules. Don't copy a convention from a page because the page does it; check it here. Migrate a page when editing it, and don't gate unrelated pull requests on the migration.

## How this guide is organized

- **Language (§1–6)** — voice, tone, vocabulary, names and code references in prose.
- **Accuracy (§7–8)** — names that must exist in the Figma files, values that stay out, counts, versions, and plans.
- **Structure (§9–12)** — frontmatter, the section order of a guide, headings.
- **Components and conventions (§13–17)** — component tabs, tables, callouts, best-practice and troubleshooting entries, cross-references.
- **Code blocks and doc length (§18–20)** — language tags, what a block holds, when to split a guide.
- **Text in the Figma files (§21–23)** — component descriptions, documentation links and property names in `cx.components.UI`.
- **Lint checklist** — what to verify before opening a pull request.
- **What's not in this guide (yet)** — the areas with no rule here.
- **Appendix A** — MDX component reference.

The language and accuracy rules also apply to the repository docs (`README.md`, `.github/CONTRIBUTING.md`, `CHANGELOG.md`) and to the skills in `.agents/skills/`. The structure rules are for the guides of the site only.

---

## Language

### 1. Voice by doc type

The right prose voice depends on what the reader is doing: following steps in Figma, or looking up a component. There are two conventions, and mixing them in the wrong context produces prose that either feels like a marketing page or sounds robotic.

| Doc type                                                                                      | Voice       | Second-person `you/your` | First-person `we/our` |
| --------------------------------------------------------------------------------------------- | ----------- | ------------------------ | --------------------- |
| Guides (`site/content/docs/**/*.mdx`)                                                         | Tutorial    | ✓ Appropriate            | ✗ Avoid               |
| Component tabs (`site/content/figma/<component>/*.mdx`) and the `description` of `index.json` | Instructive | ✗ Avoid                  | ✗ Avoid               |
| Text in the Figma files ([§21](#21-component-descriptions), and the Docs section of a page)   | Instructive | ✗ Avoid                  | ✗ Avoid               |

---

**Tutorial voice** (the guides) allows second-person "you"/"your": they read naturally in a guide where the reader adds a library to a file, switches a Mode, or publishes an update. Reference parts inside a guide (a table of Variables, a list of what a Collection holds) still read better without a pronoun.

**Good:** "After you update the libraries in a file, download the skill again."

**Bad (still avoid even in guides):** "We've now published the libraries. Our next step is to enable them for the team."

---

**Instructive voice** (the component tabs and the text in the Figma files) avoids `you`, `your`, `yours`, `we`, `our`, `ours`, and `us` in prose: the reader is consulting a tab to find a property or a token, not following a guided procedure. Removing the narrator keeps the prose on the component and reads as reference documentation rather than marketing copy.

**Good:** "`has-icon` shows the icon of the badge, and `icon-instance` sets which icon it is."

**Bad:** "You can turn on `has-icon` to show your icon, and we swap it through `icon-instance`."

The Variants, Props, Specs and Tokens tabs repeat the Docs section of the component's page in Figma word for word ([§13](#13-component-tabs)), so their voice is set where that text is written, in Figma. `guidelines.mdx` and the `description` of `index.json` are written here.

**Imperative vs descriptive.** Both are correct instructive voice: imperative ("Use for notification counts") for what the designer does; descriptive ("`has-icon` shows the icon") for what the component does. A typical paragraph mixes both.

**Exceptions:** direct quotes keep their original voice; callouts may use imperative voice as direct guidance; prompts and other text in code blocks aren't prose and are unaffected.

**First-person plural is discouraged across all doc types.** "We"/"us"/"our" imply a narrator who is neither the libraries nor the reader, and there's always a clearer alternative ("the previous step" instead of "what we published"). Universal imperative steps ("Select the frame") don't need a pronoun at all.

### 2. Every heading earns its paragraph

In a guide, every `##`, `###`, and `####` heading must be followed by at least one explanatory sentence before any numbered list, code block, table, bullet list, or sub-heading, naming what the section is about and why it matters. A bare heading followed by steps tells readers _what_ to click but not _when to reach for it_.

**Floor:** one full sentence is enough. Don't pad.

**Exception:** `## Best practices`, `## Troubleshooting`, and `## Next steps` may go directly into their entries. Their names say what follows, and a sentence there is filler.

**Good:**

```mdx
## Collections

The Variables of `cx.tokens.MAIN` are in the Collections `brand`, `theme` and `app`. The Mode of each Collection sets one side of a design, and the three change apart from each other.

<CxTable>
| Collection | Its Mode sets |
| --- | --- |
| `theme` | The light or the dark colors |
</CxTable>
```

**Bad:**

```mdx
## Collections

<CxTable>
| Collection | Its Mode sets |
| --- | --- |
| `theme` | The light or the dark colors |
</CxTable>
```

**Anti-pattern: container phrases.** Intro sentences starting with "The following…" or "Below is…" announce content without describing it. State what the content does instead. **Bad:** "The following steps show how to switch themes." **Good:** "A Mode set on a page applies to every frame of the page." Exception: a colon-terminated sentence introducing a bullet list is fine, since the colon signals enumeration rather than vague pointing.

**Anti-pattern: label paragraphs.** A bold label on its own line (`**Results**:`, `**Common use cases**:`, `**Do**`) is a heading in disguise. Promote it to a real heading with an intro sentence, or fold it into the paragraph.

In a component tab, a heading and its paragraph come from Figma together, and a heading of `<CxProp>` or `<CxSpec>` is followed by its values; their format is fixed in [§13](#13-component-tabs).

### 3. Describe behavior, not benefits

Documentation explains what a component, a property or a Variable does and what Figma does with it; it does not sell the libraries. Skip adjectives like "comprehensive", "powerful", "seamless", "intelligent", "enterprise-ready". State the behavior and let it demonstrate the value.

**Good:** "A Variable of the `app` Collection references Variables of the `theme` and `brand` Collections, so one component follows the Mode of all three."

**Bad:** "Our powerful theming system enables seamless brand switching with unmatched flexibility."

**Exception:** the frontmatter `description` field may include a light positioning phrase (it's the meta description of the page) under 160 characters and free of superlatives. **Use-case lists are permitted**: "for a screen, a modal, a form or a dashboard" names concrete use cases rather than qualitative adjectives.

**Generic advice is not documentation.** A guideline that would be true of any Figma library ("follow naming conventions", "test thoroughly", "refresh Figma") says nothing about Chassis. Keep a guideline only when it names a component, a property, a Variable, a Collection, or a setting of Figma.

### 4. Active voice over passive where natural

Prefer active voice, with the actor named: the designer, Figma, the component, the property, Tokens Studio, the agent. Passive is acceptable when the subject is genuinely unknown or unimportant.

**Good:** "The agent builds the sections inside an auto-layout frame and ends with a report."

**Bad (when avoidable):** "The sections are built inside an auto-layout frame, and a report is produced when the build has been completed."

### 5. Vocabulary

The project has one word for each concept. Using a synonym makes the reader wonder whether it's a second concept. Most of these words are Figma's own, and a designer searches the Figma help for them.

| Use                      | For                                                                                                                                                | Not                                                               |
| ------------------------ | -------------------------------------------------------------------------------------------------------------------------------------------------- | ----------------------------------------------------------------- |
| library                  | A Figma file whose components, Variables and styles other files use: `cx.components.UI`, `cx.tokens.MAIN`. Together, "the Chassis Figma libraries" | kit, design system file, "the Chassis Figma library" for them all |
| page                     | A page of a Figma file. Every component is a page of `cx.components.UI`                                                                            | file (a component is not a file of its own)                       |
| component                | What a designer takes from the Assets panel, and what a folder of `site/content/figma/` documents                                                  | element, widget, symbol                                           |
| component set            | The variants of one component as Figma groups them. A description and a documentation link belong to it ([§21](#21-component-descriptions))        | master component, variant group                                   |
| instance                 | A component placed in a design, still linked to its library                                                                                        | copy, symbol                                                      |
| variant                  | One member of a component set, and a property of the type `variant` with its values                                                                | version, option                                                   |
| property                 | A setting of a component, of the type `variant`, `boolean`, `text`, `instance-swap` or `slot`                                                      | prop (the tab is named Props; the prose says property), option    |
| slot                     | A property of the type `slot`: the place where a component takes instances as its content                                                          | container, content area                                           |
| Asset                    | A component that is a content layer of other components (text, icon, background), such as Label Asset. Capitalized                                 | asset component, asset                                            |
| asset                    | An image or an icon exported for chassis-ui/assets. Lowercase. The Assets panel is Figma's and keeps its capital                                   | Asset                                                             |
| Variable                 | A variable of a Figma file, written as a slash path. Capitalized                                                                                   | token (for what a layer is bound to in Figma)                     |
| token                    | A design token of the token source, written as a dot path. The Specs and Tokens tabs list tokens                                                   | Variable (outside Figma)                                          |
| Collection, Mode         | A set of Variables and one of its columns of values: the Collections `brand`, `theme` and `app`, the `dark` Mode. Capitalized                      | variable collection, variable mode, group, option                 |
| brand, theme, app        | A Mode of the Collection of that name. `light` and `dark` are themes                                                                               | theme (for a brand or an app), color mode, platform               |
| text style, effect style | The styles of `cx.tokens.MAIN`: `font/*` for text, the shadows for effects                                                                         | font style, typography style, typography variable                 |
| Docs section             | The section named `Docs` of a component's page in Figma, with the frames Variants, Props, Specs and Tokens                                         | documentation frame, spec page                                    |
| tab                      | One page of a component on the site: Variants, Props, Specs, Tokens, Guidelines                                                                    | sub-page, section                                                 |
| guide                    | A page of `site/content/docs/`                                                                                                                     | article, tutorial, doc                                            |

**Variable, Collection and Mode are capitalized** as in the docs of chassis-ui/tokens, which describe how these libraries get them. A label of Figma's interface keeps Figma's spelling (**Edit variable**), and so does Dev Mode.

**A Variable is not a token.** The token `color.context.default.fg-solid` of the token source becomes the Variable `color/context/default/fg-solid` in `cx.tokens.MAIN`. Write "Variable" for what a designer binds a layer to, and "token" for what the Specs and Tokens tabs list and what the build of chassis-ui/tokens reads.

Product names keep their spelling: Figma, Figma Community, Dev Mode, the Figma agent, the Figma MCP server, Tokens Studio, Chassis Tokens, Chassis CSS, Chassis Icons, Chassis Assets.

Write in American English (`color`, `behavior`, `customize`), which is the spelling of the names in the libraries and of the other Chassis docs.

### 6. Names and code references in prose

A name is written as Figma has it, so that a search in Figma finds it. Which form it takes depends on what it names.

| Referring to                                     | Form                                                                  | Example                                                |
| ------------------------------------------------ | --------------------------------------------------------------------- | ------------------------------------------------------ |
| A library                                        | The name of the file, in backticks                                    | `` `cx.components.UI` ``                               |
| A page, a component, a component set, an Asset   | Plain text, capitalized as in Figma                                   | Alert Window, Accordion Item, Label Asset              |
| A property or a slot                             | In backticks, as the component has it                                 | `` `has-icon` ``, `` `icon-instance` ``, `` `items` `` |
| A value of a property                            | In backticks                                                          | `` `medium` ``, `` `true` ``                           |
| A Variable or a style                            | Slash path, in backticks                                              | `` `color/context/primary/fg-subtle` ``                |
| A group of Variables or styles                   | Slash path with `*`                                                   | `` `color/context/*` ``, `` `font/*` ``                |
| A Collection or a Mode                           | In backticks, with the word after it                                  | the `` `theme` `` Collection, the `` `dark` `` Mode    |
| A token                                          | Dot path, in backticks                                                | `` `color.context.default.fg-solid` ``                 |
| A label of the interface of Figma or of a plugin | Bold, as the interface shows it, with `›` between the steps of a menu | **Add skill**, **Add context** › **Skills**            |
| A file of this repository                        | Path from the repository root, in backticks                           | `` `site/data/sidebar.yml` ``                          |
| Another Chassis repository                       | Its GitHub name, never a local folder name                            | chassis-ui/website-assets                              |

**Placeholders** go in angle brackets, lowercase: `` `site/content/figma/<component>/` ``, `` `figma/switch/<collection>/mode-<n>` ``. Square brackets are the variant placeholder of the Specs and Tokens tabs (`size.badge.[size]-main`), where Figma writes them, and braces are token references; don't use either for anything else.

**No quotes around a label.** Write click **Publish**, not click "Publish" and not click `Publish`.

---

## Accuracy

### 7. Names are facts

A designer reads a name on a page and looks for it in Figma. Every library, page, component, property, value, slot, Variable, style, Collection and Mode that a page names must exist in the Figma files, as written. Don't write a name from memory, don't extend a scale by analogy, and don't invent an example component.

**When a page and the library disagree, the library is right.** Before adding a name, find it in Figma: in the Assets panel, in the properties of an instance, in the Variables of `cx.tokens.MAIN`. With the Figma MCP server, `get_metadata` lists the pages of a file, and `componentPropertyDefinitions` of a component set has its properties, their values and their defaults.

**The component tabs are synced, not typed.** Their names come from the Docs section of the component's page through the [`sync-figma-docs`](.agents/skills/sync-figma-docs/SKILL.md) skill, which writes only what it read from Figma in that run. Don't correct a name in a tab by hand: correct it in Figma, then sync.

**The libraries are `cx.components.UI` and `cx.tokens.MAIN`.** Every component is a page of `cx.components.UI`, and the Variables and styles are in `cx.tokens.MAIN`. The names `cx.comp.*` and `cx.asset.*` belong to older libraries with one file per component: a page that still describes them is out of date, and no convention comes from it.

**Unpublished names stay out.** A component whose name starts with `_` is a private part of another component, and one whose name ends in `- DEPRECATED` is on its way out. Neither is named in a guide.

**Figma's interface changes.** Write a label as Figma shows it today, and link the article of the Figma help that the steps follow, so a reader with newer menus has somewhere to go. A requirement that is Figma's (a plan, a seat, a feature that is not on every plan) is stated with that link, not from memory.

**Facts of the other Chassis projects stay in their docs.** How Tokens Studio exports the Variables is a page of the Chassis Tokens docs, and what the build of chassis-ui/assets does with an exported image is a page of the Chassis Assets docs. Link the page; a second description here goes out of date.

### 8. Values, counts, versions, and plans

A page that states a value or a number makes a promise the next publish of the libraries can break.

**Values belong to a brand.** A color, a font family, a radius or a size in pixels is what a Variable holds in one Mode today, and the next brand holds another. In a guide, name the Variable and say what it is for; don't write its value. The Tokens tab of a component shows what the Docs section in Figma shows, references and raw values included, and gets them through the sync.

**Name a color by its context, never by its hue.** The colors of Chassis are the contexts (`default`, `alternate`, `primary`, `secondary`, `neutral`, `danger`, `success`, `warning`, `info`, `black`, `white`), and the hue of a context changes with the brand and the theme. Write "`color/context/success/base-color`" or "the success color", not "green".

**No counts.** Don't count components, pages, Variables or Modes ("37 components", "three publishing iterations"); name the things or their pattern instead.

**The site has no version.** It is deployed, not released, and `CHANGELOG.md` is a log by date. Don't type a version of the site, of Figma, or of a plugin; write "Node.js 22.12 or later" where a tool needs one.

**Modes are examples.** Which brands and apps the libraries hold is their configuration, and a team that makes the libraries its own changes it. Name `light` and `dark` freely; say "a brand" and "an app" in a definition, and name one only as an example.

**Nothing planned is described as present.** A component, a page or a library that does not exist yet is not named as if a designer could use it, and a component without a folder in `site/content/figma/` is not linked.

---

## Structure

### 9. Frontmatter

Every guide starts with YAML frontmatter. The fields every guide has:

```yaml
---
title: Page Title
description: One-sentence summary, under 160 characters.
toc: true
---
```

Optional fields and their accepted values:

| Field       | Values                                    | Effect                                                                                             |
| ----------- | ----------------------------------------- | -------------------------------------------------------------------------------------------------- |
| `aliases`   | A path or a list of paths                 | Redirects old URLs to the page. `getting-started/introduction.mdx` uses it for `/getting-started`. |
| `added`     | `version` (string), `showBadge` (boolean) | Marks the version that introduced the page's subject. No guide uses it: the site has no version.   |
| `sections`  | List of `{title, description, slug}`      | Renders the cards of an index page. No guide uses it yet.                                          |
| `thumbnail` | A path                                    | The image of the page in social cards. No guide uses it yet.                                       |

The schema is `docsSchema` of `@chassis-ui/docs`, which `site/src/content.config.ts` gives to the `docs` collection. Every field of it is optional and a key it does not know is dropped, so a missing or misspelled field is not an error: the page renders without it.

`description` is the lead paragraph of the page and its meta description. It follows the body rules for behavior over benefits ([§3](#3-describe-behavior-not-benefits)): start with what the page covers, not with "Comprehensive guide to" or "Learn how to".

**Titles.** Page titles are in title case, because `site/data/sidebar.yml` finds a page by the slug of its sidebar title: the entry `Using the Figma Agent` loads `using-the-figma-agent.mdx`. A new guide needs a sidebar entry whose slug is its file name, and its `title` is the same words, so the sidebar, the page and the links to it use one name.

**Component tabs have no frontmatter.** The title, description and `toc` of every tab of a component come from its `index.json`, which also names the component's page in Figma as `figmaPage`; [component-mapping.md](.agents/skills/sync-figma-docs/references/component-mapping.md) describes the file. Its `description` is one sentence on what the component is, under 160 characters, in instructive voice.

### 10. Section order of a guide

A guide follows the order in which a designer does the work. Skip sections that don't apply; don't reorder them.

```text
## Introduction              (what the guide covers and when to reach for it)
## Prerequisites             (the plan, the access and the libraries that the steps need)
## <one section per task>    (in the order the designer performs them)
## Best practices            (see §16)
## Troubleshooting           (see §16)
## Next steps                (always last)
```

**Name a task section after the task**, as a gerund or a noun phrase: `## Adding the skill`, `## Switching a Mode`. A guide that describes a library rather than a procedure, as `getting-started/tokens-library.mdx` does, orders its sections by the structure it describes, such as one section per Collection, between `## Introduction` and `## Best practices`.

**A procedure is a numbered list**: one action per step, in the imperative, with the labels of Figma in bold ([§6](#6-names-and-code-references-in-prose)). What Figma does in response is a sentence after the step or after the list, not a step of its own.

**`## Next steps` links the guides that come next**, each with a phrase on what it covers. Links to the Figma help, to the other Chassis docs and to a repository go where the text needs them, not into a closing list.

**Canonical section names.** Older guides use variants like "Overview", "Before You Start", "Getting Started", "Related Documentation", "Resources" and "Getting Help". Going forward, **use `## Introduction`, `## Prerequisites`, and `## Next steps`**.

**The component index is generated.** `getting-started/component-libraries.mdx` lists every folder of `site/content/figma/` from code, so a new component needs no line in it and no prose there names a component.

The sections of a component tab are those of the Docs section in Figma, in its order ([§13](#13-component-tabs)).

### 11. Heading hierarchy

Don't skip levels. `##` → `###` → `####`, never `##` → `####`. Use `####` sparingly: three levels of nesting usually signals a section that wants to be promoted to its own `###` or split into a sibling guide.

### 12. Heading length, case, and punctuation

**Length.** Keep `##` and `###` headings under **~25 characters**: the table of contents is a narrow column, and a longer title wraps, which makes it hard to scan. **Good:** `Adding the skill`, `Hide from publishing`. **Bad:** `Combining brand and theme switches in one component`. Shorten it and push the longer phrasing into the intro paragraph.

**Sentence case, no trailing punctuation.** Capitalize only the first word, proper nouns, and the capitalized words of [§5](#5-vocabulary) (`### Switching a Mode`, `### Text Assets`, not `### Before You Start`); no `.`, `:`, `?`, or `!` at the end. Write "and", not `&`. Fix title-case slips when editing a guide; the slug of a heading does not change with its case, so no link breaks.

**Code in headings.** A heading that names a library, a Variable or a property keeps its spelling without backticks (`### cx.tokens.MAIN`), so the anchor stays readable.

**The headings of a component tab are Figma's.** They are copied word for word with the rest of the Docs section, title case included, and the Props and Specs tabs have heading formats of their own (`### size: variant`, `### 1. Badge`). This section is for the guides.

---

## Components and conventions

### 13. Component tabs

The Variants, Props, Specs and Tokens tabs of a component say what the Docs section of its page in `cx.components.UI` says: Figma is the source, and the MDX files follow it. Their format (definition lists, variant indicators, the `<CxVariant>`, `<CxProp>`, `<CxSpec>` and `<CxToken>` blocks, token flags) is fixed in [mdx-format.md](.agents/skills/sync-figma-docs/references/mdx-format.md), and it is not repeated here.

- **Change the wording in Figma, then sync.** Text is copied from Figma word for word, including its punctuation. A sentence that breaks [§1](#1-voice-by-doc-type) or [§3](#3-describe-behavior-not-benefits) is fixed in the Docs section, where the next sync would bring it back otherwise.
- **Use the skill, also for a new component.** [`sync-figma-docs`](.agents/skills/sync-figma-docs/SKILL.md) reads the frames, writes the tabs, and creates the folder and the `index.json` of a component that has none.
- **Check a tab after any edit**: `node .agents/skills/sync-figma-docs/scripts/check.mjs <component>`.
- **`guidelines.mdx` is not synced.** The components that have one hold a tab written here, in instructive voice, under the language and accuracy rules of this guide.
- **Pictures come from chassis-ui/website-assets.** `<CxVariant>` and `<ExampleImage>` take the name of a picture that a release of it holds, in a `light` and a `dark` folder; [CONTRIBUTING.md](.github/CONTRIBUTING.md#changing-the-pages) has the steps. Never invent a name.

### 14. Tables

Every table is a Markdown table wrapped in `<CxTable>`, which makes it scroll on a narrow viewport and gives it its styling. Write the table directly inside the tags, with no blank line between a tag and the table.

Name the columns after what the table maps: `Collection` and `Its Mode sets`, `Variable` and `Scope`. Columns that say the same in every row move into the intro sentence of the table. A cell is a phrase with no trailing period.

The token tables of a Tokens tab have their own columns and flags, taken from Figma ([§13](#13-component-tabs)).

### 15. Callouts

Use `<Callout>` for asides that interrupt the reading flow but are important enough to highlight. Types and intent:

- **`<Callout type="info">`** — helpful but non-essential context: where the steps come from, an alternative, a related guide.
- **`<Callout type="warning">`** — real gotchas: a step that detaches instances, a publish that reaches every file of a team, an override that an update removes.
- **`<Callout name="tokens-docs" />`** — named callouts reuse the content of `site/content/callouts/<name>.md`. The four there (`assets-docs`, `css-docs`, `icons-docs`, `tokens-docs`) send the reader to the docs of another Chassis project. No page uses one yet: open its link before the first use.

**Good info:** "The steps follow Figma's help article on custom skills. If Figma's menus have changed, follow the article."

**Bad warning (this should be prose, not a callout):** "Note that Variables can be customized per brand."

**No `title` attribute.** `<Callout>` has no `title` prop and ignores one. Titles like "Important" and "Sync Before Publish" add nothing; when a callout needs a lead-in, start its body with a bold phrase.

**No emoji** in headings or prose, and no emoji as a substitute for a callout (`⚠️`). The one exception is `✅` and `❌` as markers of the entries of a `## Best practices` section ([§16](#16-best-practices-and-troubleshooting)).

In a component tab, a callout is a `Spec Callout` of the Docs section in Figma, with its text ([§13](#13-component-tabs)).

### 16. Best practices and troubleshooting

Both sections are lists of entries that a reader scans, and each entry has a fixed shape.

**An entry of `## Best practices`** is a list item: `✅` or `❌`, a bold imperative phrase, a colon, and one or two sentences that name a component, a property, a Variable or a setting of Figma ([§3](#3-describe-behavior-not-benefits)). No `**Do**` and `**Don't**` labels above the items: the marker says which it is.

**Good:**

```mdx
- ✅ **Bind colors to context Variables**: use `color/context/*` in a design. The `color/base/*` Variables of the `brand` Collection are the source of the others, and a design does not use them directly.
```

**Bad:**

```mdx
- ✅ **Follow naming conventions** for consistency
```

**An entry of `## Troubleshooting`** is a `###` heading that names the symptom in a few words, followed by what the designer sees, the cause, and the fix in imperative voice. When Figma shows a message, quote it as Figma shows it, so a search for the message finds the page.

**Good:**

```mdx
### Layer ignores the Mode

A layer keeps its color when the Mode of the `theme` Collection changes. The layer has a fixed value instead of a Variable. Select the layer, and bind its fill to a Variable of `cx.tokens.MAIN`.
```

**Bad:**

```mdx
### Design Doesn't Update When Changing Modes?

**Problem**: Something may be wrong with your variables.

**Solutions**:

- Refresh Figma
- Contact your team admin
```

One cause per entry. A symptom with two causes gets two entries, or one entry whose body names both; a list of things to try ("Refresh Figma", "Close and reopen the file") is not a fix. No `---` between entries: the headings separate them.

### 17. Cross-references

**To a guide of this site.** Use the `[[docsref:/path/to/guide/]]` token inside Markdown link syntax, with the trailing slash that every page of the site is served with. The build resolves it against the docs path of the site and fails when the page does not exist. Append a heading slug to link a section:

```mdx
[Library Setup]([[docsref:/getting-started/library-setup/]])
[how the Variables are synced]([[docsref:/getting-started/tokens-library/#sync-with-chassis-tokens]])
```

A relative link such as `./library-setup` does not resolve.

**To a component tab.** The tabs are under the same docs path, in `components/<component>/<tab>/`, so the same token links them. Link the Variants tab unless the sentence is about another one:

```mdx
[Badge]([[docsref:/components/badge/variants/]])
```

**Within the same guide.** Use plain `#anchor` links. IDs are generated from the heading text by slugifying (`### Hide from publishing` becomes `#hide-from-publishing`). Don't create two headings with the same slug in a guide, and re-verify anchors after renaming a heading: the build checks the page of a link, not its anchor.

**Configuration values.** `[[config:<key>]]` prints a value of `site/config.yml`, in prose, links, and code blocks: `[[config:repo]]`.

**Other Chassis docs.** Use a standard Markdown link with the full URL, such as `https://chassis-ui.com/tokens/docs/getting-started/figma-variables/`. What the tokens, the icons and the assets are belongs to their docs ([§7](#7-names-are-facts)).

**External references.** Standard Markdown links. Prefer the Figma help (`help.figma.com`) and the docs of Tokens Studio over blog posts and videos.

**Repositories and their files.** Name a Chassis repository by its GitHub name and link it there: [chassis-ui/mcp](https://github.com/chassis-ui/mcp). From a guide, link a file on GitHub; from a repository doc, use a relative link: `[CONTRIBUTING.md](.github/CONTRIBUTING.md)`.

**From Figma to the site.** The link of a component set to its page of the site is in [§22](#22-documentation-links).

---

## Code blocks and doc length

### 18. Fenced code language tags

Always tag fenced code blocks: the toolbar of a block shows its language, and an untagged block tells the reader nothing about what it holds. Conventions in use:

| Block kind                                     | Language tag           | Notes                                                            |
| ---------------------------------------------- | ---------------------- | ---------------------------------------------------------------- |
| Layer trees, chains of Variables, folder trees | ` ```text `            | Anything that is not code.                                       |
| Prompts for the Figma agent                    | ` ```text `            | One prompt per block, so that the copy button copies one prompt. |
| Shell commands                                 | ` ```bash `            | No `$` prompt.                                                   |
| Token sets, `index.json`                       | ` ```json `            |                                                                  |
| MDX/Markdown                                   | ` ```mdx ` / ` ```md ` | When this guide or a meta-doc shows authoring patterns.          |

Introduce each block with a sentence that says what it shows, and keep these three kinds apart:

- **A layer tree** shows layers as the Layers panel does, with the names they have in the file, and what a layer is bound to after an arrow: `Logo Light → Visibility: figma/switch/theme/mode-1`.
- **A chain of Variables** starts at the Variable a designer binds, with one Variable per line and its Collection after it, down to the Variable that holds the value. It ends at the name, not at a value ([§8](#8-values-counts-versions-and-plans)).
- **A prompt** is text the reader can paste as it is. Start it with the name of the skill when the prompt calls one: `/chassis-ui-design`.

Steps in the interface of Figma are a numbered list ([§10](#10-section-order-of-a-guide)), never a code block.

### 19. Inline code vs code blocks

- **Inline backticks** for a single name: a library, a property, a value, a Variable, a file path. `` `cx.tokens.MAIN` ``, `` `has-icon` ``, `` `font/button/medium` ``.
- **Fenced blocks** for anything that spans several lines, or for a single line that the reader will copy: a prompt, a command.

A component, a page and an Asset are plain text, and a label of Figma is bold ([§6](#6-names-and-code-references-in-prose)): backticks are for what a designer types or reads as a name of a property, a Variable or a file.

### 20. Document length and splitting

A guide is too long when a `##` section has more than three `###` sub-sections on distinct topics, the guide exceeds ~600 lines of MDX, or the table of contents requires scrolling to see all top-level sections. Split along the natural axis: **by task** (updating a library and publishing a change of one are two guides) or **by library**. Sections that are lists are the exception: the entries of `## Troubleshooting` and a catalog of Assets are scanned, not read, so many `###` sub-sections there are fine. Don't split for size alone: a 700-line guide that reads end-to-end beats three 200-line stubs that force the reader to chase context across pages.

A component tab is as long as the Docs section it is synced from.

---

## Text in the Figma files

### 21. Component descriptions

Every published component set of `cx.components.UI` has a description. It is not the text of the Docs section. The Docs section is read as a page; a description is read in passing, in four places:

- the Assets panel, when a designer hovers over a component;
- the Design panel, when an instance is selected;
- Dev Mode, next to the properties;
- the search of the Assets panel and the Figma MCP server, which both match the description as well as the name.

A description has two lines:

1. **What the component is**, in one sentence. When the name lacks the word a designer would search for, the sentence has it: "dialog" for Alert Window, "collapsible" for Accordion.
2. **What the properties don't show**: the slot to fill, the component it belongs in, a property to set together with another.

**Good:**

```
A stack of collapsible sections, with a border and rounded corners, or flush.
Put Accordion Item instances in the items slot, and set flush on each item to match.
```

**Bad:**

```
Complete accordion system that manages multiple collapsible sections with coordinated
behavior and consistent visual treatment.
Keywords: collapse, expand, disclosure, FAQ
```

The rules:

- **No list of keywords.** Figma has no field for keywords, and a `Keywords:` line reads as if it had one. A search word goes in the first sentence or nowhere.
- **No text copied from the Docs section.** The long explanation stays there, and on the page the documentation link opens.
- **Describe behavior, not benefits**, as in the css guide: no "comprehensive", "flexible" or "seamless".
- **Write names as the file has them**: `has-icon-start`, `items`, Accordion Item. A name in a description that the component no longer has is a bug.
- A component whose name starts with `_` is not published and needs no description.

Change the description when a property, a slot or the component's name changes, in the same change.

### 22. Documentation links

A component set links to its page of the site when it has one:

```
https://chassis-ui.com/figma/docs/components/<folder>/variants/#<set>
```

- `<folder>` is the folder of the component in `site/content/figma/`, the one whose `index.json` names the Figma page in `figmaPage`.
- `variants` is the first tab of a component, the one the component cards of the site link to.
- `#<set>` is the anchor of the heading named like the set (`#alert-window` for Alert Window). Leave it out when the page has no such heading: the link then opens the top of the page.

A component without a page of the site has no link. A link to a missing page is worse than none. Figma takes one link per component set.

### 23. Property names

A property is named by its type, so that a developer who reads it in Dev Mode writes the same word in code.

- **A variant property** is lowercase and takes the name of the CSS class and the React prop it stands for: `context`, `size`, `state`, `type`. That holds for a variant with the values `true` and `false` too.
- **A boolean property** starts with `has-` or `is-`: `has-icon-start`, `is-dropdown`.
- **An instance swap** is named after its boolean, with `-instance` at the end: `icon-start-instance` for `has-icon-start`.
- **Values** are lowercase: `true`, `large`, never `True` or `Large`.

**Good:** `flush` with the values `false` and `true`, the name Chassis CSS and the React components give it.

**Bad:** `is-flush` for the same variant, or `Color` with the values `True` and `False`.

Before a true/false variant gets a prefix, look up its name in Chassis CSS and in the React components. The prefix is for boolean properties only.

---

## Lint checklist

Before opening a pull request with a change to a page, verify:

- [ ] **Voice check ([§1](#1-voice-by-doc-type)):**
  - _Guides:_ "you/your" are acceptable; confirm "we/us/our" are absent.
  - _Component tabs, `index.json` and text in Figma:_ No second-person or first-person plural in prose. Quick check: `grep -niE "\b(you|your|yours|we|our|ours|us)\b" <file>` returns nothing relevant.
- [ ] Every `##`/`###`/`####` heading of a guide has an explanatory sentence before the next block ([§2](#2-every-heading-earns-its-paragraph)).
- [ ] No container phrases ("The following…", "Below is…") and no bold label paragraphs ([§2](#2-every-heading-earns-its-paragraph)).
- [ ] No marketing adjectives and no generic advice in prose ([§3](#3-describe-behavior-not-benefits)).
- [ ] Project vocabulary: library, component set, property, slot, Asset, Variable, Collection, Mode ([§5](#5-vocabulary)).
- [ ] Names take the form of what they name: a library and a Variable in backticks, a component in plain text, a label of Figma in bold; placeholders in angle brackets ([§6](#6-names-and-code-references-in-prose)).
- [ ] Every library, page, component, property, value, slot, Variable, style, Collection and Mode exists in the Figma files as written ([§7](#7-names-are-facts)).
- [ ] No page speaks of `cx.comp.*` or `cx.asset.*` files ([§7](#7-names-are-facts)).
- [ ] Steps in Figma's interface link the article of the Figma help they follow ([§7](#7-names-are-facts)).
- [ ] No values of Variables in a guide, no color named by its hue, no counts, no version typed by hand, nothing planned described as present ([§8](#8-values-counts-versions-and-plans)).
- [ ] Frontmatter `description` is under 160 characters and describes the page ([§9](#9-frontmatter)).
- [ ] A new guide has an entry in `site/data/sidebar.yml` whose slug is its file name, and the same title ([§9](#9-frontmatter)).
- [ ] The sections of a guide are in the standard order, with the canonical names ([§10](#10-section-order-of-a-guide)).
- [ ] Heading levels don't skip (`##` → `####`) ([§11](#11-heading-hierarchy)).
- [ ] All `##` / `###` headings of a guide under ~25 characters, sentence case, no trailing punctuation, no `&` ([§12](#12-heading-length-case-and-punctuation)).
- [ ] A component tab was changed through the `sync-figma-docs` skill, and `check.mjs` passes for the component ([§13](#13-component-tabs)).
- [ ] Every table is wrapped in `<CxTable>` ([§14](#14-tables)).
- [ ] Callouts have no `title`, and there is no emoji outside `## Best practices` ([§15](#15-callouts)).
- [ ] Best-practice entries name something of the libraries, and troubleshooting entries give the symptom, the cause and the fix ([§16](#16-best-practices-and-troubleshooting)).
- [ ] Cross-references use `[[docsref:/.../]]` for the pages of this site and Markdown links for the rest ([§17](#17-cross-references)).
- [ ] All fenced code blocks have a language tag ([§18](#18-fenced-code-language-tags)).
- [ ] A component description has two lines and no keywords, and a documentation link opens a page that exists ([§21](#21-component-descriptions), [§22](#22-documentation-links)).
- [ ] A variant property has the name of its CSS class or React prop, and only a boolean property starts with `has-` or `is-` ([§23](#23-property-names)).
- [ ] `pnpm site:lint:prettier` and `pnpm site:build` pass. The build fails on a `[[docsref:]]` link to a missing page and on a sidebar entry without a page.

---

## What's not in this guide (yet)

These conventions haven't been formalized here. To propose one: write the section, apply it to at least one page in the same pull request as evidence, and link contested proposals in an issue for discussion before merging.

Currently unwritten:

- **The Docs section of a component page in Figma**: what the text of the Variants, Props, Specs and Tokens frames says and how long it is. The language and accuracy rules above apply to it; its content has no rule yet.
- **The doc pages of the Figma files**: Getting started, Contributing and Changelog.
- **The `guidelines.mdx` tab**: its sections, and the form of its do and don't entries.
- **The version of the libraries**: how a page names a version of `cx.components.UI` or `cx.tokens.MAIN`, and how it relates to a release of the tokens. The existing guides disagree on it.
- **Screenshots of Figma in a guide**: when to embed one, alt text, where the file is kept. No guide has one. The pictures of the component tabs are covered ([§13](#13-component-tabs)).
- **Keyboard shortcuts and layer names in prose**: the existing guides write both in several ways.
- **Embedding a Figma file** with `<Embed>` ([Appendix A](#appendix-a--mdx-component-reference)).
- Conventions for the entries of `CHANGELOG.md` beyond what [CONTRIBUTING.md](.github/CONTRIBUTING.md#deploying-the-site) says.

---

## Appendix A — MDX component reference

The components come from two places: [`@chassis-ui/docs`](https://www.npmjs.com/package/@chassis-ui/docs), which every Chassis site uses, and `site/src/components/shortcodes/` of this repository. Both are imported automatically; a page needs no `import` line for them.

### `<CxTable>`

Wraps a Markdown table in a responsive scroll container and gives the table its styling. Use for every table ([§14](#14-tables)).

| Prop    | Type     | Default | Purpose                                   |
| ------- | -------- | ------- | ----------------------------------------- |
| `class` | `string` | `table` | CSS class applied to the inner `<table>`. |

### `<Callout>`

Highlighted aside. See [§15](#15-callouts) for when to use each type.

| Prop     | Type                              | Default  | Purpose                                                                                     |
| -------- | --------------------------------- | -------- | ------------------------------------------------------------------------------------------- |
| `type`   | `'info' \| 'warning' \| 'danger'` | `'info'` | Visual treatment.                                                                           |
| `name`   | `string`                          | —        | Render a shared callout from `site/content/callouts/<name>.md`. Overrides the slot content. |
| `class`  | `string`                          | —        | Classes added to the callout wrapper.                                                       |
| _(slot)_ | MDX content                       | —        | Inline callout body. Ignored when `name` is set.                                            |

### Text tokens

Replaced at build time in prose, link targets, code blocks, and frontmatter.

| Token                  | Replaced with                                              | Example                                                        |
| ---------------------- | ---------------------------------------------------------- | -------------------------------------------------------------- |
| `[[docsref:/<path>/]]` | The URL of a page of this site, with an optional `#anchor` | `[[docsref:/getting-started/tokens-library/#variable-scopes]]` |
| `[[config:<key>]]`     | A value of `site/config.yml`; nested keys with dots        | `[[config:repo]]`                                              |

### Components of the component tabs

These are the site's own, and [mdx-format.md](.agents/skills/sync-figma-docs/references/mdx-format.md) says how each is written. `<CxVariant>` and `<ExampleImage>` find the pictures of a component from the URL of its tab, so they work in a component tab only.

| Component          | Props                                    | Purpose                                                                             |
| ------------------ | ---------------------------------------- | ----------------------------------------------------------------------------------- |
| `<CxVariant>`      | `img`, `alt`, `wide`, `large`, `neutral` | One variant: its picture, in light and dark, next to its heading and description.   |
| `<ExampleImage>`   | `img`, `alt`, `neutral`                  | The picture of a section, in light and dark.                                        |
| `<CxProp>`         | —                                        | Wraps the properties of a Props tab, and sets apart the type in `### name: type`.   |
| `<CxSpec>`         | —                                        | Wraps the numbered elements of a Specs tab and their variant indicators.            |
| `<CxToken>`        | —                                        | Wraps the token tables of a Tokens tab, so that the flags become icons.             |
| `<SpecsLegend />`  | —                                        | The legend of a Specs tab: brackets, full emphasis, dimmed values.                  |
| `<TokensLegend />` | `scope`                                  | The legend of the token flags. `scope` names the components a shared token affects. |

### `<Embed>`

Embeds a Figma file in a page, from its URL or its file key, with `nodeId`, `theme`, `width` and `height` among its props (`site/src/components/shortcodes/Embed.astro` lists them). No page uses it yet. Propose a convention here ([What's not in this guide](#whats-not-in-this-guide-yet)) before the first use.

### Other components

`@chassis-ui/docs` also provides `<Example>`, `<ResizableExample>`, `<ScssDocs>`, `<JsDocs>`, `<AddedIn>`, `<DeprecatedIn>`, `<InFigma>`, and `<CSSOnly>`, which the Chassis CSS docs use. The pages of this site don't use them; their props are in Appendix A of the chassis-ui/css guide. Propose a convention here before the first use.
