import type { OxlintConfig } from 'oxlint';

const domConfig: OxlintConfig = {
  plugins: ['unicorn'],

  rules: {
    // https://oxc.rs/docs/guide/usage/linter/rules/unicorn/no-document-cookie.html
    'unicorn/no-document-cookie': 'error',

    // https://oxc.rs/docs/guide/usage/linter/rules/unicorn/prefer-add-event-listener.html
    'unicorn/prefer-add-event-listener': 'error',

    // https://oxc.rs/docs/guide/usage/linter/rules/unicorn/prefer-classlist-toggle.html
    'unicorn/prefer-classlist-toggle': 'error',

    // https://oxc.rs/docs/guide/usage/linter/rules/unicorn/prefer-dom-node-append.html
    'unicorn/prefer-dom-node-append': 'error',

    // https://oxc.rs/docs/guide/usage/linter/rules/unicorn/prefer-dom-node-dataset.html
    'unicorn/prefer-dom-node-dataset': 'error',

    // https://oxc.rs/docs/guide/usage/linter/rules/unicorn/prefer-dom-node-remove.html
    'unicorn/prefer-dom-node-remove': 'error',

    // https://oxc.rs/docs/guide/usage/linter/rules/unicorn/prefer-dom-node-text-content.html
    'unicorn/prefer-dom-node-text-content': 'error',

    // https://oxc.rs/docs/guide/usage/linter/rules/unicorn/prefer-keyboard-event-key.html
    'unicorn/prefer-keyboard-event-key': 'error',

    // https://oxc.rs/docs/guide/usage/linter/rules/unicorn/prefer-modern-dom-apis.html
    'unicorn/prefer-modern-dom-apis': 'error',

    // https://oxc.rs/docs/guide/usage/linter/rules/unicorn/prefer-query-selector.html
    'unicorn/prefer-query-selector': 'error',

    // https://oxc.rs/docs/guide/usage/linter/rules/unicorn/require-post-message-target-origin.html
    'unicorn/require-post-message-target-origin': 'error',
  },
};

export { domConfig, domConfig as default };
