// ESLint v10 flat config.
// Primary purpose: lint the TOML that drives this repo (mise.toml et al.) via
// eslint-plugin-toml. TS/JS linting is included as-needed (typescript-eslint).
// Prettier is intentionally NOT wired in here — it runs standalone for editors.
import js from '@eslint/js';
import tseslint from 'typescript-eslint';
import toml from 'eslint-plugin-toml';

export default tseslint.config(
  {
    ignores: [
      'dist/**',
      'build/**',
      'node_modules/**',
      'mise-dirs/**',
      'dls/**',
      'static/**',
      'keys/**',
      '.husky/**',
      'AGENT-PROMPTS/**',
      '.specstory/**',
      '.agents/**',
      'src/**',
    ],
  },
  // JS/TS
  js.configs.recommended,
  ...tseslint.configs.recommended,
  // TOML (mise.toml, *.toml) — the reason ESLint is kept over Biome here
  ...toml.configs['flat/recommended'],
);
