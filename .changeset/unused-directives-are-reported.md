---
'@marcalexiei/oxlint-config': minor
---

feat!: report unused disable directives from the `base` config

`baseConfig` now sets `options.reportUnusedDisableDirectives` to `error`, which oxlint merges
into the config that extends it, so your own config no longer has to set it. An
`oxlint-disable` comment that suppresses nothing now fails lint: remove it, or lower the
option to `warn` or `off` in your own config.
