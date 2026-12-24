// ESLint 9 flat config for @const-ui/react. Mirrors the rules of the root
// .eslintrc.json, which ESLint 9 no longer reads.
import js from '@eslint/js'
import importPlugin from 'eslint-plugin-import'
import jsxA11y from 'eslint-plugin-jsx-a11y'
import react from 'eslint-plugin-react'
import reactHooks from 'eslint-plugin-react-hooks'
import storybook from 'eslint-plugin-storybook'
import globals from 'globals'
import tseslint from 'typescript-eslint'

export default tseslint.config(
  { ignores: ['dist', 'node_modules', '.turbo', 'coverage', 'storybook-static'] },
  js.configs.recommended,
  ...tseslint.configs.recommended,
  react.configs.flat.recommended,
  react.configs.flat['jsx-runtime'],
  jsxA11y.flatConfigs.recommended,
  importPlugin.flatConfigs.recommended,
  importPlugin.flatConfigs.typescript,
  ...storybook.configs['flat/recommended'],
  {
    languageOptions: {
      globals: { ...globals.browser },
    },
    plugins: { 'react-hooks': reactHooks },
    settings: {
      react: { version: 'detect' },
      'import/resolver': { typescript: { alwaysTryTypes: true } },
    },
    rules: {
      'react/prop-types': 'off',
      // cmdk styles its input wrapper through this attribute.
      'react/no-unknown-property': ['error', { ignore: ['cmdk-input-wrapper'] }],
      // Stories live in this library package while the Storybook framework
      // (@storybook/react-vite) is installed in apps/docs, so stories import
      // the renderer types from @storybook/react.
      'storybook/no-renderer-packages': 'off',
      'react-hooks/rules-of-hooks': 'error',
      'react-hooks/exhaustive-deps': 'warn',
      '@typescript-eslint/no-unused-vars': ['error', { argsIgnorePattern: '^_' }],
      'import/order': [
        'error',
        {
          groups: ['builtin', 'external', 'internal', 'parent', 'sibling', 'index'],
          'newlines-between': 'always',
          alphabetize: { order: 'asc', caseInsensitive: true },
        },
      ],
    },
  },
  {
    // Tests and their setup legitimately use loose types for DOM shims.
    files: ['**/*.test.tsx', 'vitest.setup.ts'],
    rules: { '@typescript-eslint/no-explicit-any': 'off' },
  },
)
