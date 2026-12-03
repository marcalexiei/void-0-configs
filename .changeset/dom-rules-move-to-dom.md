---
'@marcalexiei/oxlint-config': minor
---

feat!: move the DOM-only unicorn rules from `base` to `dom`

`baseConfig` no longer sets these rules, which only apply to browser code; `domConfig` sets
them instead. Add `domConfig` wherever the code uses the DOM to keep them:

- `unicorn/no-document-cookie`
- `unicorn/prefer-add-event-listener`
- `unicorn/prefer-classlist-toggle`
- `unicorn/prefer-dom-node-append`
- `unicorn/prefer-dom-node-dataset`
- `unicorn/prefer-dom-node-remove`
- `unicorn/prefer-dom-node-text-content`
- `unicorn/prefer-keyboard-event-key`
- `unicorn/prefer-query-selector`
- `unicorn/require-post-message-target-origin`
