import type { UserConfig } from '@commitlint/types';

// Conventional Commits enforcement (commit-msg stage, run by hk).
const config: UserConfig = {
  extends: ['@commitlint/config-conventional'],
};

export default config;
