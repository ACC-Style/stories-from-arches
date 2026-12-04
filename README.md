# Stories from Arches

Approved ACC Arches UI patterns as Storybook stories. Humans browse the catalog; AI agents read the same files and emit CMS rich-text HTML snippets.

Visual CSS is **not** shipped in snippets. Preview loads Arches 5.0.0 from the ACC CDN (`acc_boot.css` + `acc_uc.css`). Output is HTML plus an optional vanilla IIFE when a pattern needs behavior.

## Quick start

```bash
npm install
npm run storybook
```

Open http://localhost:6006

```bash
npm run build-storybook   # static site → storybook-static/
npm run check-catalog     # validate catalog.json ↔ pattern files
npm run lint-content -- --content fixtures/follow-up-cta.beveled.content.json
```

Slot bounds live on each pattern in [`catalog.json`](catalog.json) (`minChars` / `recommendedChars` / `maxChars`). Lint filled HTML (`data-slot`) or a slots JSON file; **errors** require a rewrite before CMS paste.

## For humans

1. Open Storybook and browse **Patterns**.
2. Read **When to use** / **When not to use** on the Docs tab.
3. Copy the **CMS snippet** (or the matching `.html` file under `patterns/`).
4. Paste into a Sitecore / CMS rich-text zone. Do not paste page shells or chrome.

Only patterns with `status: approved` and `placement: richtext` are safe for rich-text paste.

## For AI agents

1. Read the content document; group concepts (choice, quote, listing, follow-up, …).
2. Open [`catalog.json`](catalog.json). Use a pattern only when `status` is `approved` and `placement` is `richtext`.
3. Open that pattern’s MDX for slots, rules, and limits.
4. If the pattern has `variants`, pick one via `whenToUse` and use that HTML file.
5. Fill slots (`data-slot` when present). Prefer `recommendedChars`; never break `minChars`/`maxChars`.
6. Run `npm run lint-content` and rewrite on errors.
7. Return the filled snippet. If `requiresJs` is true, include the IIFE with the HTML.

See [`AGENTS.md`](AGENTS.md) and [`.cursor/skills/compose-snippet/SKILL.md`](.cursor/skills/compose-snippet/SKILL.md).

## Pattern layout

```
patterns/<id>/
  <id>.html          ← single source of markup (CMS snippet)
  <id>.stories.js    ← imports HTML with ?raw
  <id>.mdx           ← Status, Placement, Concepts, When to use, …
```

## Sources

- [Arches boot_acc docs](https://assets.acc.org/Arches/Latest/docs/boot_acc/)
- [PrototypingACCorg](https://acc-style.github.io/PrototypingACCorg/)

Remaining patterns to story: [`catalog/backlog.md`](catalog/backlog.md).
