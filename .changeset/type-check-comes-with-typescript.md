---
'@marcalexiei/oxlint-config': minor
---

feat!: turn on `typeAware` and `typeCheck` from the `typescript` config

`typescriptConfig` now sets `options.typeAware` and `options.typeCheck`, which oxlint merges
into the config that extends it, so your own config no longer has to set `typeAware`.

`typeCheck` is new: `oxlint` now also reports the errors of the TypeScript compiler, so code
that only `tsc` rejected before now fails lint as well. Set `options.typeCheck` to `false` in
your own config to keep that in a separate `tsc` run.
