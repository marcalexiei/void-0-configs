import fs from 'node:fs';
import path from 'node:path';
import process from 'node:process';

import type { OxlintConfig } from 'oxlint';

import { CONFIG_DATA, log, OXLINT_RULES } from './_utils.ts';

type PluginData = (typeof CONFIG_DATA)[number]['plugins'][number];

const srcDir = path.join(import.meta.dirname, '..', 'src');

function ruleName(scope: string, rule: string): string {
  return scope === 'eslint' ? rule : `${scope.replaceAll('_', '-')}/${rule}`;
}

function pluginOf(rule: string): string {
  const [plugin, name] = rule.split('/');
  return name === undefined ? 'eslint' : (plugin ?? '');
}

const knownRules = new Set(OXLINT_RULES.map((rule) => ruleName(rule.scope, rule.value)));

const configModules = new Map(
  await Promise.all(
    fs
      .readdirSync(srcDir)
      .filter((file) => file.endsWith('.ts'))
      .map(async (file) => {
        const moduleExports = (await import(path.join(srcDir, file))) as Record<
          string,
          OxlintConfig
        >;
        return [path.basename(file, '.ts'), moduleExports] as const;
      }),
  ),
);

const errors: Array<string> = [];

function report(message: string, rules: Array<string>): void {
  if (rules.length > 0) {
    errors.push(message);
    log('error', message, rules.join(', '));
  }
}

// every exported config, e.g. both `baseConfig` and `disableMaxStatementsConfig` from base.ts
const namedConfigs = [...configModules].flatMap(([file, moduleExports]) =>
  Object.entries(moduleExports)
    .filter(([exportName]) => exportName !== 'default')
    .map(([exportName, config]) => ({ label: `${file}.ts "${exportName}"`, config })),
);

for (const { label, config } of namedConfigs) {
  const rules = Object.keys(config.rules ?? {});
  const plugins: Array<string> = config.plugins ?? [];

  report(
    `${label} sets rules oxlint does not know:`,
    rules.filter((rule) => !knownRules.has(rule)),
  );
  report(
    `${label} sets rules of plugins missing from its "plugins":`,
    rules.filter((rule) => !plugins.includes(pluginOf(rule))),
  );
}

function checkPlugin(configName: string, configData: OxlintConfig, plugin: PluginData): void {
  const configMessage = `config "${configName}", plugin "${plugin.name}"`;
  const pluginRules = OXLINT_RULES.filter((it) => it.scope === plugin.scope);
  const pluginRuleNames = new Set(pluginRules.map((it) => it.value));

  report(
    `${configMessage} lists rules oxlint does not know in allowMissing or needsOptions:`,
    [...plugin.allowMissing, ...plugin.needsOptions].filter((it) => !pluginRuleNames.has(it)),
  );

  const nameOf = (rule: string): string =>
    plugin.rulePrefix ? `${plugin.rulePrefix}/${rule}` : rule;
  const valueOf = (rule: string): unknown => configData.rules?.[nameOf(rule)];
  const hasOptions = (rule: string): boolean => {
    const value = valueOf(rule);
    return Array.isArray(value) && value.length > 1;
  };

  const unexpectedRules = pluginRules
    .map((it) => it.value)
    .filter((rule) => plugin.needsOptions.includes(rule) && Boolean(valueOf(rule)))
    .filter((rule) => !hasOptions(rule))
    .map((rule) => nameOf(rule));
  const missingRules = pluginRules
    .map((it) => it.value)
    .filter((rule) => !plugin.needsOptions.includes(rule) && !plugin.allowMissing.includes(rule))
    .filter((rule) => !valueOf(rule))
    .map((rule) => nameOf(rule));

  report(`${configMessage} missing rules:`, missingRules);
  report(`${configMessage} rules set without options:`, unexpectedRules);
  if (missingRules.length === 0 && unexpectedRules.length === 0) {
    log('success', configMessage, ' all rules set');
  }
}

for (const config of CONFIG_DATA) {
  const configData = configModules.get(config.name)?.default;
  if (configData) {
    for (const plugin of config.plugins) {
      checkPlugin(config.name, configData, plugin);
    }
  } else {
    report(`config "${config.name}" has no default export`, [config.name]);
  }
}

process.exitCode = errors.length > 0 ? 1 : 0;
