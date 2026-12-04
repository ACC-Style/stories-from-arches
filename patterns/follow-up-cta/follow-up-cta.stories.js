import basicHtml from './follow-up-cta.basic.html?raw';
import beveledHtml from './follow-up-cta.beveled.html?raw';
import ruleHtml from './follow-up-cta.rule.html?raw';
import { renderSnippet } from '../../lib/renderSnippet.js';

export default {
  title: 'Patterns/Follow-Up CTA',
  parameters: {
    docs: {
      description: {
        component:
          'Follow-Up CTA family. Variants: basic, beveled, rule. Markup under `patterns/follow-up-cta/`.',
      },
    },
  },
};

export const Basic = {
  name: 'Basic',
  parameters: {
    docs: { source: { code: basicHtml, language: 'html' } },
  },
  render: () => renderSnippet(basicHtml),
};

export const Beveled = {
  name: 'Beveled card',
  parameters: {
    docs: { source: { code: beveledHtml, language: 'html' } },
  },
  render: () => renderSnippet(beveledHtml),
};

export const PageDivider = {
  name: 'Page divider (rule)',
  parameters: {
    docs: { source: { code: ruleHtml, language: 'html' } },
  },
  render: () => renderSnippet(ruleHtml),
};
