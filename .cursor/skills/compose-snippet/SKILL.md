---
name: compose-snippet
description: >-
  Compose a CMS rich-text HTML snippet from Stories from Arches approved
  patterns. Use when given a content document, content collection, landmark
  list, or request to generate ACC Arches HTML for Sitecore / CMS paste.
---

# Compose CMS snippet

Turn content concepts into an approved Arches HTML snippet for a rich-text zone.

## Steps

1. Parse the content document into zones / landmarks and note intent (choice, quote, listing, follow-up, lockup, accordion, CTA).
2. Load `catalog.json` from the repo root.
3. Select patterns where:
   - `status` is `approved`
   - `placement` is `richtext`
   - `concepts` overlap the zone intent
4. If the pattern lists `variants`, choose one by `whenToUse` and use that variant’s `html`.
5. If no pattern matches, say so. Do not invent markup. Suggest the closest backlog item from `catalog/backlog.md` if useful.
6. Open the pattern’s `.mdx` and the chosen `.html`. Fill each slot:
   - Prefer `recommendedChars`
   - Never below `minChars` or above `maxChars` when those fields are numbers
   - Keep repeatable slots as arrays of the same structure
   - Write into elements marked `data-slot="name"` when present
7. Lint: `npm run lint-content -- --pattern {id} [--variant {v}] --file filled.html`  
   Or author slots JSON and `--content path.json`.  
   - **error** → rewrite using `rewriteHint`, then re-lint  
   - **warn** → prefer tightening toward `recommendedChars`
8. Emit only the filled HTML (+ IIFE when `requiresJs` is true). No CSS. No Storybook chrome. No page shell.

## Checklist

```
- [ ] Pattern status approved and placement richtext
- [ ] Variant chosen when pattern.variants exists
- [ ] Slot lengths: min ≤ length ≤ max; prefer recommended
- [ ] lint-content reports 0 errors
- [ ] No invented utility classes
- [ ] expanded-click-area paired with btn | not-link | btn-link inside relative
- [ ] Headings appropriate for a zone (no extra page h1)
- [ ] Images have alt; no text baked into images
- [ ] requiresJs → IIFE included with unique root ids if needed
```

## Output format

Return a fenced `html` block ready to paste. Briefly name the pattern `id` (and `variant` if any) used per zone. If lint warned, note what you tightened.
