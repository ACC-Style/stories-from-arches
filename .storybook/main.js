/** @type { import('@storybook/html-vite').StorybookConfig } */
const config = {
  stories: [
    '../docs/**/*.mdx',
    '../patterns/**/*.mdx',
    '../patterns/**/*.stories.@(js|jsx|mjs|ts|tsx)',
  ],
  addons: ['@storybook/addon-essentials'],
  framework: {
    name: '@storybook/html-vite',
    options: {},
  },
  staticDirs: ['../static'],
  core: {
    disableTelemetry: true,
  },
};

export default config;
