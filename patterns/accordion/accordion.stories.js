import html from './accordion.html?raw';
import { renderSnippet } from '../../lib/renderSnippet.js';

export default {
  title: 'Patterns/Accordion',
  parameters: {
    docs: {
      description: {
        component:
          'Pattern `accordion`. Markup source: `patterns/accordion/accordion.html`. Includes vanilla IIFE.',
      },
      source: { code: html, language: 'html' },
    },
  },
  args: { html },
  render: ({ html: snippet }) => renderSnippet(snippet),
};

export const Default = {};
