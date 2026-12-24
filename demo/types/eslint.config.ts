// Type-checked in CI (`npm run types:check`): a TypeScript consumer's eslint.config.ts against types/.
import { defineConfig } from 'eslint/config'
import tree, { configs, files, presets } from '@fs/eslint-config-tree'

export default defineConfig([
  ...tree,
  ...presets.service({ tests: 'vitest', level: 'strict' }),
  ...presets.acceptanceTests(),
  ...configs.quality,
  { files: files.ACCEPTANCE_TEST_FILES, rules: {} },
])
