import { spawn } from 'node:child_process';

import { describe, expect, it } from 'vitest';

interface Diagnostics {
  code: string;
  filename: string;
  labels?: Array<{ span: { offset: number } }>;
}

// oxlint's output order varies between files and releases
function normalizeDiagnostics(diagnostics: Array<Diagnostics>): void {
  diagnostics.sort(
    (one, two) =>
      one.filename.localeCompare(two.filename) ||
      (one.labels?.[0]?.span.offset ?? 0) - (two.labels?.[0]?.span.offset ?? 0) ||
      one.code.localeCompare(two.code),
  );
}

async function run(fixturePath: string): Promise<{
  code: number;
  stdout: string;
  stderr: string;
  diagnostics: Array<Diagnostics>;
}> {
  return new Promise((resolve, reject) => {
    const proc = spawn('pnpm', ['oxlint', '--format=json', fixturePath]);

    let stdout = '';
    let stderr = '';

    proc.stdout.on('data', (data) => {
      stdout += data;
    });
    proc.stderr.on('data', (data) => {
      stderr += data;
    });

    proc.on('close', (code) => {
      try {
        const { diagnostics } = JSON.parse(stdout) as { diagnostics: Array<Diagnostics> };
        normalizeDiagnostics(diagnostics);

        resolve({ code: code as number, diagnostics, stderr, stdout });
      } catch (error) {
        reject(new Error(`oxlint did not print JSON:\n${stderr || stdout}`, { cause: error }));
      }
    });

    proc.on('error', reject);
  });
}

describe('config', () => {
  it('base', async () => {
    const { code, diagnostics } = await run('./fixtures/base');

    expect(code).toBe(1);
    expect(diagnostics).toMatchSnapshot();
  });

  it('async-await', async () => {
    const { code, diagnostics } = await run('./fixtures/async-await');

    expect(code).toBe(1);
    expect(diagnostics).toMatchSnapshot();
  });

  it('typescript', async () => {
    const { code, diagnostics } = await run('./fixtures/typescript');

    expect(code).toBe(1);
    expect(diagnostics).toMatchSnapshot();
  });

  it('dom', async () => {
    const { code, diagnostics } = await run('./fixtures/dom');

    expect(code).toBe(1);
    expect(diagnostics).toMatchSnapshot();
  });

  it('max-statements-off', async () => {
    const { code, diagnostics } = await run('./fixtures/max-statements-off');

    expect(code).toBe(0);
    expect(diagnostics).toStrictEqual([]);
  });

  it('import-no-cycle', async () => {
    const { code, diagnostics } = await run('./fixtures/import-no-cycle');

    expect(code).toBe(1);
    expect(diagnostics).toMatchSnapshot();
  });

  it('import-type', async () => {
    const { code, diagnostics } = await run('./fixtures/import-type');

    expect(code).toBe(1);
    expect(diagnostics).toMatchSnapshot();
  });

  it('type-aware', async () => {
    const { code, diagnostics } = await run('./fixtures/type-aware');

    expect(code).toBe(1);
    expect(diagnostics).toMatchSnapshot();
  });

  it('type-check', async () => {
    const { code, diagnostics } = await run('./fixtures/type-check');

    expect(code).toBe(1);
    expect(diagnostics).toMatchSnapshot();
  });

  it('node', async () => {
    const { code, diagnostics } = await run('./fixtures/node');

    expect(code).toBe(1);
    // the CommonJS fixture also trips base and typescript rules, which other tests cover
    expect(
      diagnostics.filter((diagnostic) => diagnostic.code.startsWith('node(')),
    ).toMatchSnapshot();
  });

  it('oxc', async () => {
    const { code, diagnostics } = await run('./fixtures/oxc');

    expect(code).toBe(1);
    expect(diagnostics).toMatchSnapshot();
  });

  it('promise', async () => {
    const { code, diagnostics } = await run('./fixtures/promise');

    expect(code).toBe(1);
    expect(diagnostics).toMatchSnapshot();
  });

  it('react', async () => {
    const { code, diagnostics } = await run('./fixtures/react');

    expect(code).toBe(1);
    expect(diagnostics).toMatchSnapshot();
  });

  it('react-perf', async () => {
    const { code, diagnostics } = await run('./fixtures/react-perf');

    expect(code).toBe(1);
    expect(diagnostics).toMatchSnapshot();
  });

  it('react-valid', async () => {
    const { code, diagnostics } = await run('./fixtures/react-valid');

    expect(code).toBe(0);
    expect(diagnostics).toStrictEqual([]);
  });

  it('reported-once', async () => {
    const { code, diagnostics } = await run('./fixtures/reported-once');

    expect(code).toBe(1);
    expect(diagnostics).toMatchSnapshot();
  });

  it('tuned-valid', async () => {
    const { code, diagnostics } = await run('./fixtures/tuned-valid');

    expect(code).toBe(0);
    expect(diagnostics).toStrictEqual([]);
  });

  it('vitest', async () => {
    const { code, diagnostics } = await run('./fixtures/vitest');

    expect(code).toBe(1);
    expect(diagnostics).toMatchSnapshot();
  });

  it('vitest-valid', async () => {
    const { code, diagnostics } = await run('./fixtures/vitest-valid');

    expect(code).toBe(0);
    expect(diagnostics).toStrictEqual([]);
  });
});
