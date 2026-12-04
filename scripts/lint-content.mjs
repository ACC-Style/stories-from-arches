#!/usr/bin/env node
/**
 * Lint filled pattern content against catalog slot min/max/recommended bounds.
 *
 * Usage:
 *   npm run lint-content -- --content fixtures/follow-up-cta.beveled.content.json
 *   npm run lint-content -- --pattern follow-up-cta --variant beveled --file snippet.html
 *   npm run lint-content -- --pattern follow-up-cta --variant beveled --file snippet.html --json
 *
 * Content JSON shape:
 *   { "pattern": "follow-up-cta", "variant": "beveled", "slots": { "title": "...", ... } }
 *
 * Exit codes: 0 = ok (warns allowed), 1 = error (rewrite required), 2 = usage/config
 */

import { readFileSync, existsSync } from 'node:fs';
import { dirname, join, resolve } from 'node:path';
import { fileURLToPath } from 'node:url';
import {
  extractSlotsFromHtml,
  lintSlotMap,
} from '../lib/contentSlots.js';

const root = resolve(dirname(fileURLToPath(import.meta.url)), '..');
const catalog = JSON.parse(readFileSync(join(root, 'catalog.json'), 'utf8'));

function parseArgs(argv) {
  const out = {
    content: null,
    pattern: null,
    variant: null,
    file: null,
    json: false,
  };
  for (let i = 0; i < argv.length; i++) {
    const a = argv[i];
    if (a === '--json') out.json = true;
    else if (a === '--content') out.content = argv[++i];
    else if (a === '--pattern') out.pattern = argv[++i];
    else if (a === '--variant') out.variant = argv[++i];
    else if (a === '--file') out.file = argv[++i];
    else if (a === '--help' || a === '-h') out.help = true;
  }
  return out;
}

function usage() {
  console.log(`lint-content — check slot lengths against catalog.json

  npm run lint-content -- --content fixtures/follow-up-cta.beveled.content.json
  npm run lint-content -- --pattern follow-up-cta --variant beveled --file snippet.html
  npm run lint-content -- --pattern follow-up-cta --variant beveled --file snippet.html --json

Exit: 0 ok/warn, 1 error (rewrite), 2 bad args`);
}

function findPattern(id) {
  return catalog.patterns.find((p) => p.id === id);
}

function resolveVariant(pattern, variantId) {
  if (!pattern.variants?.length) return null;
  if (!variantId) {
    return pattern.variants.find((v) => v.default) || pattern.variants[0];
  }
  return pattern.variants.find((v) => v.id === variantId) || null;
}

const args = parseArgs(process.argv.slice(2));
if (args.help) {
  usage();
  process.exit(0);
}

let patternId = args.pattern;
let variantId = args.variant;
/** @type {Record<string, string|string[]>} */
let slotValues = {};

if (args.content) {
  const abs = resolve(args.content);
  if (!existsSync(abs)) {
    console.error(`Content file not found: ${args.content}`);
    process.exit(2);
  }
  const payload = JSON.parse(readFileSync(abs, 'utf8'));
  patternId = payload.pattern || patternId;
  variantId = payload.variant || variantId;
  slotValues = payload.slots || {};
}

if (!patternId) {
  usage();
  process.exit(2);
}

const pattern = findPattern(patternId);
if (!pattern) {
  console.error(`Unknown pattern id: ${patternId}`);
  process.exit(2);
}

const variant = resolveVariant(pattern, variantId);
if (pattern.variants?.length && !variant) {
  console.error(
    `Unknown variant "${variantId}" for ${patternId}. Options: ${pattern.variants
      .map((v) => v.id)
      .join(', ')}`,
  );
  process.exit(2);
}

if (args.file) {
  const abs = resolve(args.file);
  if (!existsSync(abs)) {
    console.error(`HTML file not found: ${args.file}`);
    process.exit(2);
  }
  const html = readFileSync(abs, 'utf8');
  slotValues = extractSlotsFromHtml(html, pattern.slots);
}

if (!Object.keys(slotValues).length) {
  console.error('No slot values found. Pass --content JSON or --file HTML with data-slot attributes.');
  process.exit(2);
}

const results = lintSlotMap(slotValues, pattern.slots);
const errors = results.filter((r) => r.level === 'error');
const warns = results.filter((r) => r.level === 'warn');
const oks = results.filter((r) => r.level === 'ok');

const report = {
  pattern: patternId,
  variant: variant?.id ?? null,
  summary: {
    ok: oks.length,
    warn: warns.length,
    error: errors.length,
  },
  results,
  rewriteRequired: errors.length > 0,
};

if (args.json) {
  console.log(JSON.stringify(report, null, 2));
} else {
  const label = variant ? `${patternId} / ${variant.id}` : patternId;
  console.log(`lint-content — ${label}\n`);
  for (const r of results) {
    const tag = r.level.toUpperCase().padEnd(5);
    console.log(`  [${tag}] ${r.message}`);
  }
  console.log(
    `\n${errors.length} error(s), ${warns.length} warning(s), ${oks.length} ok`,
  );
  if (errors.length) {
    console.log('\nRewrite required before CMS paste. Use each slot rewriteHint in catalog.json / MDX.');
  } else if (warns.length) {
    console.log('\nWithin hard bounds; tighten toward recommended where possible.');
  } else {
    console.log('\nAll checked slots within recommended bounds.');
  }
}

process.exit(errors.length ? 1 : 0);
