import fs from 'node:fs';
import path from 'node:path';
import process from 'node:process';

import { CONFIG_DATA, log, OXLINT_RULES } from './_utils.ts';

/**
 * ```shell
 * pnpm --filter="@marcalexiei/oxlint-config" run rules:write unicorn
 * ```
 */
function writeRules(pluginScope: string | undefined): boolean {
  const pluginScopes = new Set(OXLINT_RULES.map((it) => it.scope));

  if (!pluginScope) {
    log('error', 'missing plugin scope');
    return false;
  }

  if (!pluginScopes.has(pluginScope)) {
    log(
      'error',
      'invalid plugin scope: ',
      pluginScope,
      '\n',
      'allowed values:',
      [...pluginScopes].join(', '),
    );
    return false;
  }

  const plugin = CONFIG_DATA.flatMap((it) => it.plugins).find((it) => it.scope === pluginScope);
  const skippedRules = new Set([...(plugin?.allowMissing ?? []), ...(plugin?.needsOptions ?? [])]);
  const rulePrefix = plugin ? plugin.rulePrefix : pluginScope.replaceAll('_', '-');

  const rules = Object.fromEntries(
    OXLINT_RULES.filter((it) => it.scope === pluginScope && !skippedRules.has(it.value)).map(
      (it) => [rulePrefix ? `${rulePrefix}/${it.value}` : it.value, 'error'],
    ),
  );

  const outputFilePath = path.join(import.meta.dirname, '..', 'generated-rules.json');

  fs.writeFileSync(outputFilePath, JSON.stringify(rules, null, 2));

  log('success', `${pluginScope} rules available in ${outputFilePath}`);
  return true;
}

process.exitCode = writeRules(process.argv[2]) ? 0 : 1;
