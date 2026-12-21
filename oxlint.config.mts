import algoan from '@algoan/oxlint-config';
import { defineConfig } from 'oxlint';

export default defineConfig({
  extends: [algoan],
  options: { typeAware: true },
  // Every variant is measured against app/ line by line: app/ and the variants are left as they are
  ignorePatterns: ['app/**', 'variants/**'],
  rules: {
    // Unit conversions and the layout of the report's charts
    'no-magic-numbers': 'off',
  },
  overrides: [
    {
      files: ['bench/src/cli.ts'],
      rules: { 'no-console': 'off' },
    },
    {
      // Walk OpenAPI and AsyncAPI documents of any shape, typed as `Json` (any)
      files: ['bench/src/correctness/**'],
      rules: {
        complexity: 'off',
        'typescript/no-unsafe-argument': 'off',
        'typescript/no-unsafe-assignment': 'off',
        'typescript/no-unsafe-call': 'off',
        'typescript/no-unsafe-member-access': 'off',
        'typescript/no-unsafe-return': 'off',
      },
    },
  ],
});
