---
'@marcalexiei/oxlint-config': patch
---

fix: report each problem once when `base` and `typescript` are combined

- `typescript` turns off `unicorn/prefer-includes`, `unicorn/prefer-array-find`,
  `unicorn/no-this-assignment` and `unicorn/no-static-only-class`, which duplicate
  `typescript/prefer-includes`, `typescript/prefer-find`, `typescript/no-this-alias` and
  `typescript/no-extraneous-class`, and `typescript/no-var-requires`, which duplicates
  `typescript/no-require-imports`.
- `base` drops `isNaN`, `isFinite` and `Math.pow` from `no-restricted-properties`:
  `unicorn/prefer-number-properties` and `prefer-exponentiation-operator` already report them.
