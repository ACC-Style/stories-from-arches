import html from './scannable-quote.html?raw';
import { renderSnippet } from '../../lib/renderSnippet.js';

export default {
  title: 'Patterns/Scannable Quote',
  parameters: {
    docs: {
      description: {
        component:
          'Pattern `scannable-quote`. Markup source: `patterns/scannable-quote/scannable-quote.html`.',
      },
      source: { code: html, language: 'html' },
    },
  },
  args: { html },
  render: ({ html: snippet }) => renderSnippet(snippet),
};

export const Default = {};
