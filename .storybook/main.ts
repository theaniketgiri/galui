import type { StorybookConfig } from '@storybook/react-webpack5';

// Use require for Node.js modules to avoid TypeScript issues
const path = require('path');

const config: StorybookConfig = {
  stories: ['../stories/**/*.stories.@(ts|tsx)'],
  addons: ['@storybook/addon-essentials'],
  framework: {
    name: '@storybook/react-webpack5',
    options: {}
  },
  webpackFinal: async (cfg) => {
    // Ensure resolve exists
    cfg.resolve = cfg.resolve || {};
    cfg.resolve.alias = {
      ...(cfg.resolve.alias || {}),
      'react-native$': 'react-native-web',
      'react-native-ui': path.resolve(__dirname, '../src')
    };
    cfg.resolve.extensions = [...(cfg.resolve.extensions || []), '.web.tsx', '.web.ts', '.tsx', '.ts'];

    // Ensure module and rules exist
    if (!cfg.module) {
      cfg.module = { rules: [] };
    }
    if (!cfg.module.rules) {
      cfg.module.rules = [];
    }

    // Add TypeScript/React loader rule
    cfg.module.rules.push({
      test: /\.(ts|tsx)$/,
      exclude: /node_modules/,
      use: {
        loader: require.resolve('babel-loader'),
        options: {
          presets: [
            require.resolve('@babel/preset-env'),
            [require.resolve('@babel/preset-react'), { runtime: 'automatic' }],
            require.resolve('@babel/preset-typescript')
          ]
        }
      }
    });

    return cfg;
  }
};

export default config;