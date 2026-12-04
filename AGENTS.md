# Agent guide — Stories from Arches

This repository is a **pattern catalog**. Your job is to match content concepts to approved rich-text patterns and emit a filled HTML snippet for a CMS rich-text zone.

## Workflow

1. **Read the content document.** Group landmarks into concepts: choice, quote, listing, follow-up, steps, lockup, accordion, CTA.
2. **Open [`catalog.json`](catalog.json).** Filter to `status: "approved"` and `placement: "richtext"`. Match `concepts` to the content.
3. **If the pattern has `variants`**, pick one using each variant’s `whenToUse` (e.g. Follow-Up CTA: `basic` | `beveled` | `rule`). Use that variant’s `html` path.
4. **Open the pattern MDX** under `patterns/{id}/`. Honor **When to use**, **When not to use**, **Slots**, and **Rules**.
5. **Fill slots** in the HTML. Keep every Arches utility class. Prefer writing to `data-slot="…"` nodes. Stay within `recommendedChars`; never exceed `maxChars` or fall under `minChars` when set.
6. **Lint** before paste: `npm run lint-content -- --pattern {id} [--variant {v}] --file filled.html` or pass a slots JSON via `--content`. On **error**, rewrite using `rewriteHint`. On **warn**, prefer a tighter rewrite toward `recommendedChars`.
7. **Return the snippet.** If `requiresJs` is true, ship the IIFE with the HTML. Do not include Arches CSS in the paste.

## Slot bounds

| Field | Meaning |
|-------|---------|
| `minChars` | Hard floor — shorter/empty → lint **error** → rewrite longer |
| `recommendedChars` | Authoring target — outside → lint **warn** |
| `maxChars` | Hard ceiling — longer → lint **error** → rewrite shorter |
| `rewriteHint` | How to fix when out of bounds |

See `catalog.slotSchema` and `npm run lint-content -- --help`.

## Hard rules

- Use only `approved` + `richtext` patterns for CMS rich-text output.
- Patterns with `placement: page` or `chrome` are documentation only for this catalog — not paste targets for rich-text zones.
- One pasteable root should carry `data-component` when the HTML provides it.
- Expanded click targets must use `btn`, `not-link`, or `btn-link` inside a `relative` wrapper.
- Prose sits in `reading-typography`. No second page-level `h1` inside a rich-text zone.
- CSS comes from Arches on the host site; never copy `acc_boot` / `acc_uc` into the snippet.

## Skill

For the full compose checklist, use [`.cursor/skills/compose-snippet/SKILL.md`](.cursor/skills/compose-snippet/SKILL.md).

## Principles

Approved UX rules: [`docs/principles.mdx`](docs/principles.mdx).
