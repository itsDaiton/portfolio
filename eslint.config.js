import { defineConfig, globalIgnores } from 'eslint/config';
import prettier from 'eslint-config-prettier';
import reactHooks from 'eslint-plugin-react-hooks';
import tseslint from 'typescript-eslint';

export default defineConfig([
  globalIgnores(['dist/']),
  tseslint.configs.recommended,
  reactHooks.configs.flat.recommended,
  // Last, so it can turn off rules that conflict with Prettier.
  prettier,
]);
