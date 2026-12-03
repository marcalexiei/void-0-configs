---
'@marcalexiei/oxlint-config': patch
---

docs: fix README recipes

- The `node/no-top-level-await` recipe also turns off `unicorn/prefer-top-level-await`, which
  rejected every alternative to top-level `await`.
- The Vitest override also matches `.spec.tsx` and `.test.tsx` files.
- The `lint:ci` script adds `--deny-warnings`, so a committed `it.only` fails CI.
