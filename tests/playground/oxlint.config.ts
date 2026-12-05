import { baseConfig, disableMaxStatementsConfig } from '@marcalexiei/oxlint-config/base';
import { domConfig } from '@marcalexiei/oxlint-config/dom';
import { nodeConfig } from '@marcalexiei/oxlint-config/node';
import { reactConfig } from '@marcalexiei/oxlint-config/react';
import { reactPerfConfig } from '@marcalexiei/oxlint-config/react-perf';
import { typescriptConfig } from '@marcalexiei/oxlint-config/typescript';
import { vitestConfig } from '@marcalexiei/oxlint-config/vitest';
import { defineConfig } from 'oxlint';
import type { OxlintConfig } from 'oxlint';

// the spread configs carry types oxlint does not export, which a declaration cannot name
export default defineConfig<OxlintConfig>({
  extends: [baseConfig, typescriptConfig],
  globals: {
    console: 'readonly',
  },
  overrides: [
    {
      files: ['fixtures/dom/**'],
      env: { browser: true },
      ...domConfig,
    },
    {
      files: ['fixtures/max-statements-off/**'],
      ...disableMaxStatementsConfig,
    },
    {
      files: ['fixtures/node/**'],
      env: { node: true },
      ...nodeConfig,
    },
    {
      files: ['fixtures/{react,react-valid,react-perf}/**'],
      ...reactConfig,
    },
    {
      files: ['fixtures/react-perf/**'],
      ...reactPerfConfig,
    },
    {
      files: ['**/*.{spec,test}.{ts,tsx}'],
      ...vitestConfig,
    },
  ],
});
