import html from './linked-icon-grid.html?raw';
import { renderSnippet } from '../../lib/renderSnippet.js';

export default {
  title: 'Patterns/Linked Icon Grid',
  parameters: {
    docs: {
      description: {
        component:
          'Pattern `linked-icon-grid`. Markup source: `patterns/linked-icon-grid/linked-icon-grid.html`.',
      },
      source: { code: html, language: 'html' },
    },
  },
  args: { html },
  render: ({ html: snippet }) => renderSnippet(snippet),
};

export const Default = {};
