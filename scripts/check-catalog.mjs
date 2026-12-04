import { readFileSync, existsSync } from 'node:fs';
import { dirname, join, resolve } from 'node:path';
import { fileURLToPath } from 'node:url';

const root = resolve(dirname(fileURLToPath(import.meta.url)), '..');
const catalogPath = join(root, 'catalog.json');
const requiredHeadings = [
  'Status',
  'Placement',
  'Concepts',
  'When to use',
  'When not to use',
  'Slots',
  'Rules',
  'CMS snippet',
  'Preview',
  'Sources',
];

const catalog = JSON.parse(readFileSync(catalogPath, 'utf8'));
const errors = [];

function validateSlots(patternId, slots) {
  if (!Array.isArray(slots)) {
    errors.push(`${patternId}: slots must be an array`);
    return;
  }
  for (const slot of slots) {
    if (!slot?.name) {
      errors.push(`${patternId}: slot missing name`);
      continue;
    }
    const label = `${patternId}.${slot.name}`;
    const min = slot.minChars;
    const max = slot.maxChars;
    const rec = slot.recommendedChars;
    if (min != null && max != null && min > max) {
      errors.push(`${label}: minChars (${min}) > maxChars (${max})`);
    }
    if (rec != null && max != null && rec > max) {
      errors.push(`${label}: recommendedChars (${rec}) > maxChars (${max})`);
    }
    if (rec != null && min != null && rec < min) {
      errors.push(`${label}: recommendedChars (${rec}) < minChars (${min})`);
    }
  }
}

if (!Array.isArray(catalog.patterns)) {
  errors.push('catalog.json must have a "patterns" array');
} else {
  for (const pattern of catalog.patterns) {
    const id = pattern.id || '(missing id)';
    for (const key of [
      'id',
      'title',
      'status',
      'placement',
      'concepts',
      'slots',
      'requiresJs',
      'sources',
    ]) {
      if (pattern[key] === undefined || pattern[key] === null) {
        errors.push(`${id}: missing "${key}"`);
      }
    }

    if (pattern.status && !['draft', 'approved'].includes(pattern.status)) {
      errors.push(`${id}: status must be draft|approved`);
    }
    if (
      pattern.placement &&
      !['richtext', 'page', 'chrome'].includes(pattern.placement)
    ) {
      errors.push(`${id}: placement must be richtext|page|chrome`);
    }

    validateSlots(id, pattern.slots);

    const htmlPaths = [];
    if (pattern.html) htmlPaths.push(pattern.html);
    if (Array.isArray(pattern.variants)) {
      for (const variant of pattern.variants) {
        if (!variant.id) errors.push(`${id}: variant missing id`);
        if (!variant.html) {
          errors.push(`${id}: variant ${variant.id || '?'} missing html`);
        } else {
          htmlPaths.push(variant.html);
        }
        if (!variant.whenToUse) {
          errors.push(`${id}: variant ${variant.id || '?'} missing whenToUse`);
        }
      }
    }

    if (!pattern.html && !pattern.variants?.length) {
      errors.push(`${id}: needs html and/or variants[].html`);
    }

    for (const rel of htmlPaths) {
      const htmlAbs = join(root, rel);
      if (!existsSync(htmlAbs)) {
        errors.push(`${id}: html path missing → ${rel}`);
      }
    }

    const dir = join(root, 'patterns', id);
    const mdx = join(dir, `${id}.mdx`);
    const stories = join(dir, `${id}.stories.js`);

    if (!existsSync(mdx)) {
      errors.push(`${id}: missing MDX → patterns/${id}/${id}.mdx`);
    } else {
      const mdxText = readFileSync(mdx, 'utf8');
      for (const heading of requiredHeadings) {
        const re = new RegExp(`^##\\s+${heading}\\s*$`, 'm');
        if (!re.test(mdxText)) {
          errors.push(`${id}: MDX missing ## ${heading}`);
        }
      }
    }

    if (!existsSync(stories)) {
      errors.push(`${id}: missing stories → patterns/${id}/${id}.stories.js`);
    }
  }
}

if (errors.length) {
  console.error('check-catalog failed:\n');
  for (const e of errors) console.error(`  • ${e}`);
  process.exit(1);
}

console.log(
  `check-catalog ok — ${catalog.patterns.length} pattern(s) validated.`,
);
