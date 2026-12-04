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
      'html',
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

    if (pattern.html) {
      const htmlAbs = join(root, pattern.html);
      if (!existsSync(htmlAbs)) {
        errors.push(`${id}: html path missing → ${pattern.html}`);
      }

      const dir = dirname(htmlAbs);
      const base = pattern.id;
      const mdx = join(dir, `${base}.mdx`);
      const stories = join(dir, `${base}.stories.js`);

      if (!existsSync(mdx)) {
        errors.push(`${id}: missing MDX → ${base}.mdx`);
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
        errors.push(`${id}: missing stories → ${base}.stories.js`);
      }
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
