---
'@marcalexiei/oxlint-config': minor
---

feat!: support oxlint >= 1.96 and oxlint-tsgolint >= 7.0.2008

The configs now set rules that only oxlint 1.96 knows, and older releases reject the config, so
the `oxlint` peer range moves from `>=1.94.0 <2` to `>=1.96.0 <2`. `oxlint-tsgolint` moves from
`>=7.0.2007 <8` to `>=7.0.2008 <8`, the minimum oxlint 1.96 accepts: bump both together.

The `typescript` config now sets `typescript/no-unsafe-class-instance-assignment` to `error`.
