import html from './button-cta.html?raw';
import { renderSnippet } from '../../lib/renderSnippet.js';

export default {
  title: 'Patterns/Button CTA',
  parameters: {
    docs: {
      description: {
        component:
          'Pattern `button-cta`. Markup source: `patterns/button-cta/button-cta.html`.',
      },
      source: { code: html, language: 'html' },
    },
  },
  args: { html },
  render: ({ html: snippet }) => renderSnippet(snippet),
};

export const Default = {};
