import { defineConfig } from 'oxlint';
import type { OxlintConfig } from 'oxlint';

// the source, not the build, so linting works before anything is built
import { baseConfig, disableMaxStatementsConfig } from './packages/oxlint-config/src/base.ts';
import { nodeConfig } from './packages/oxlint-config/src/node.ts';
import { typescriptConfig } from './packages/oxlint-config/src/typescript.ts';
import { vitestConfig } from './packages/oxlint-config/src/vitest.ts';

// the spread configs carry types oxlint does not export, which a declaration cannot name
export default defineConfig<OxlintConfig>({
  extends: [baseConfig, typescriptConfig, nodeConfig],
  env: {
    node: true,
  },
  options: {
    reportUnusedDisableDirectives: 'error',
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
