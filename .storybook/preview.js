/** @type { import('@storybook/html').Preview } */
const preview = {
  parameters: {
    layout: 'padded',
    controls: {
      matchers: {
        color: /(background|color)$/i,
        date: /Date$/i,
      },
    },
    options: {
      storySort: {
        order: ['Introduction', 'Principles', 'Patterns'],
      },
    },
  },
};

export default preview;
