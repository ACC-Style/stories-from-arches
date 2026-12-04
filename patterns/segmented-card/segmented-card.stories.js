import html from './segmented-card.html?raw';
import { renderSnippet } from '../../lib/renderSnippet.js';

export default {
  title: 'Patterns/Segmented Card',
  parameters: {
    docs: {
      description: {
        component:
          'Pattern `segmented-card`. Markup source: `patterns/segmented-card/segmented-card.html`.',
      },
      source: { code: html, language: 'html' },
    },
  },
  args: { html },
  render: ({ html: snippet }) => renderSnippet(snippet),
};

export const Default = {};
