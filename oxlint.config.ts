import { baseConfig, disableMaxStatementsConfig } from '@marcalexiei/oxlint-config/base';
import { nodeConfig } from '@marcalexiei/oxlint-config/node';
import { typescriptConfig } from '@marcalexiei/oxlint-config/typescript';
import { vitestConfig } from '@marcalexiei/oxlint-config/vitest';
import { defineConfig } from 'oxlint';

export default defineConfig({
  extends: [baseConfig, typescriptConfig, nodeConfig],
  env: {
    node: true,
  },
  options: {
    reportUnusedDisableDirectives: 'error',
    typeAware: true,
  },
  // the playground lints itself with its own config
  ignorePatterns: ['tests/playground/**', 'packages/oxfmt-config/tests/fixtures/**'],
  overrides: [
    {
      // one rule per entry, so the config files are long by design
      files: ['packages/oxlint-config/src/**'],
      ...disableMaxStatementsConfig,
    },
    {
      // CLI scripts report through the console
      files: ['packages/oxlint-config/scripts/**'],
      rules: { 'no-console': 'off' },
    },
    {
      files: ['**/*.{spec,test}.{ts,tsx}'],
      ...vitestConfig,
    },
  ],
});
