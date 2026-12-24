import tsPlugin from '@typescript-eslint/eslint-plugin';
import prettierRecommended from 'eslint-plugin-prettier/recommended';
import react from 'eslint-plugin-react';

export default [
  { ignores: ['dist/'] },
  {
    ...react.configs.flat.recommended,
    files: ['**/*.{js,jsx,ts,tsx}'],
    settings: { react: { version: 'detect' } },
  },
  // Turns off the rules that the automatic JSX runtime makes unnecessary.
  react.configs.flat['jsx-runtime'],
  ...tsPlugin.configs['flat/recommended'],
  // Last, so eslint-config-prettier can turn off conflicting rules; sets prettier/prettier to error.
  prettierRecommended,
];
