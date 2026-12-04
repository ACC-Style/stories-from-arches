import html from './follow-up-cta-beveled.html?raw';
import { renderSnippet } from '../../lib/renderSnippet.js';

export default {
  title: 'Patterns/Follow-Up CTA Beveled',
  parameters: {
    docs: {
      description: {
        component:
          'Pattern `follow-up-cta-beveled`. Markup source: `patterns/follow-up-cta-beveled/follow-up-cta-beveled.html`.',
      },
      source: { code: html, language: 'html' },
    },
  },
  args: { html },
  render: ({ html: snippet }) => renderSnippet(snippet),
};

export const Default = {};
