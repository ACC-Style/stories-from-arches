import html from './photo-text-lockup.html?raw';
import { renderSnippet } from '../../lib/renderSnippet.js';

export default {
  title: 'Patterns/Photo Text Lockup',
  parameters: {
    docs: {
      description: {
        component:
          'Pattern `photo-text-lockup`. Markup source: `patterns/photo-text-lockup/photo-text-lockup.html`.',
      },
      source: { code: html, language: 'html' },
    },
  },
  args: { html },
  render: ({ html: snippet }) => renderSnippet(snippet),
};

export const Default = {};
