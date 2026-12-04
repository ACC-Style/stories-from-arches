/**
 * Shared slot length helpers for catalog linting and agent rewrite guidance.
 */

/**
 * @typedef {{ name: string, minChars?: number|null, maxChars?: number|null, recommendedChars?: number|null, repeatable?: boolean, rewriteHint?: string|null }} SlotDef
 */

/**
 * Count characters the way authors expect: trim ends, collapse internal whitespace to single spaces.
 * @param {unknown} value
 */
export function normalizeSlotText(value) {
  return String(value ?? '')
    .replace(/\s+/g, ' ')
    .trim();
}

/**
 * @param {string} text
 * @param {SlotDef} slot
 * @returns {{ ok: boolean, level: 'ok'|'warn'|'error', code: string, message: string, length: number, slot: string }}
 */
export function lintSlotValue(text, slot) {
  const normalized = normalizeSlotText(text);
  const length = normalized.length;
  const name = slot.name;
  const min = slot.minChars ?? null;
  const max = slot.maxChars ?? null;
  const recommended = slot.recommendedChars ?? null;

  if (max === null && min === null && recommended === null) {
    return {
      ok: true,
      level: 'ok',
      code: 'unchecked',
      message: `${name}: length ${length} (no char bounds)`,
      length,
      slot: name,
    };
  }

  if (length === 0) {
    return {
      ok: false,
      level: 'error',
      code: 'empty',
      message: `${name}: empty — needs copy${slot.rewriteHint ? ` (${slot.rewriteHint})` : ''}`,
      length,
      slot: name,
    };
  }

  if (min != null && length < min) {
    return {
      ok: false,
      level: 'error',
      code: 'below_min',
      message: `${name}: ${length} chars < min ${min} — rewrite longer${slot.rewriteHint ? `; ${slot.rewriteHint}` : ''}`,
      length,
      slot: name,
    };
  }

  if (max != null && length > max) {
    return {
      ok: false,
      level: 'error',
      code: 'above_max',
      message: `${name}: ${length} chars > max ${max} — rewrite shorter${slot.rewriteHint ? `; ${slot.rewriteHint}` : ''}`,
      length,
      slot: name,
    };
  }

  // Over recommended → warn (still under max). Under recommended is fine if ≥ min.
  if (recommended != null && length > recommended) {
    return {
      ok: true,
      level: 'warn',
      code: 'above_recommended',
      message: `${name}: ${length} chars > recommended ${recommended} (max ${max ?? '—'}) — prefer a tighter rewrite`,
      length,
      slot: name,
    };
  }

  return {
    ok: true,
    level: 'ok',
    code: 'within_bounds',
    message: `${name}: ${length} chars (min ${min ?? '—'} / rec ${recommended ?? '—'} / max ${max ?? '—'})`,
    length,
    slot: name,
  };
}

/**
 * Extract slot text from HTML that uses data-slot="name".
 * Repeatable slots return string[].
 * @param {string} html
 * @param {SlotDef[]} slotDefs
 */
export function extractSlotsFromHtml(html, slotDefs) {
  /** @type {Record<string, string|string[]>} */
  const out = {};
  for (const slot of slotDefs) {
    const re = new RegExp(
      `data-slot=["']${slot.name}["'][^>]*>([\\s\\S]*?)</`,
      'gi',
    );
    const matches = [];
    let m;
    while ((m = re.exec(html)) !== null) {
      matches.push(normalizeSlotText(m[1].replace(/<[^>]+>/g, '')));
    }
    if (slot.repeatable) {
      out[slot.name] = matches;
    } else {
      out[slot.name] = matches[0] ?? '';
    }
  }
  return out;
}

/**
 * @param {Record<string, string|string[]>} values
 * @param {SlotDef[]} slotDefs
 */
export function lintSlotMap(values, slotDefs) {
  /** @type {ReturnType<typeof lintSlotValue>[]} */
  const results = [];
  for (const slot of slotDefs) {
    if (slot.maxChars == null && slot.minChars == null && !slot.recommendedChars) {
      // Still allow unchecked URL-like slots to skip when empty-ish
      const raw = values[slot.name];
      if (raw === undefined) continue;
    }
    const raw = values[slot.name];
    if (slot.repeatable) {
      const list = Array.isArray(raw) ? raw : raw != null && raw !== '' ? [raw] : [];
      if (list.length === 0) {
        results.push(
          lintSlotValue('', { ...slot, name: `${slot.name}[0]` }),
        );
        continue;
      }
      list.forEach((item, i) => {
        results.push(lintSlotValue(item, { ...slot, name: `${slot.name}[${i}]` }));
      });
    } else {
      results.push(lintSlotValue(raw ?? '', slot));
    }
  }
  return results;
}
