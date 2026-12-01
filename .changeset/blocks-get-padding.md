---
'@marcalexiei/oxlint-config': minor
---

feat!: support oxlint >= 1.96

The `vitest` config now sets four padding rules to `error`, all fixed by `oxlint --fix`:
`vitest/padding-around-after-each-blocks`, `vitest/padding-around-before-all-blocks`,
`vitest/padding-around-before-each-blocks` and `vitest/padding-around-describe-blocks`.
1.96 is the first release that knows them and older ones reject the config, so the `oxlint`
peer range moves from `>=1.95.0 <2` to `>=1.96.0 <2`.
