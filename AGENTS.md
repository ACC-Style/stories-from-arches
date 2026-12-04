# Agent guide — Stories from Arches

This repository is a **pattern catalog**. Your job is to match content concepts to approved rich-text patterns and emit a filled HTML snippet for a CMS rich-text zone.

## Workflow

1. **Read the content document.** Group landmarks into concepts: choice, quote, listing, follow-up, steps, lockup, accordion, CTA.
2. **Open [`catalog.json`](catalog.json).** Filter to `status: "approved"` and `placement: "richtext"`. Match `concepts` to the content.
3. **Open the pattern MDX** at the path implied by `html` (same folder, `.mdx`). Honor **When to use**, **When not to use**, **Slots**, and **Rules**.
4. **Fill the HTML** from the `html` path. Keep every Arches utility class. Replace slot text and URLs only. Do not invent classes or bake text into images.
5. **Return the snippet.** If `requiresJs` is true, ship the IIFE with the HTML. Do not include Arches CSS in the paste.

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
