// @fs/eslint-config-tree: Tree's ESLint flat configs, on top of @fs/eslint-config-frontier-react.
//
//   // eslint.config.mjs
//   import { defineConfig } from 'eslint/config'
//   import { presets } from '@fs/eslint-config-tree'
//   export default defineConfig([...presets.reactApp(), { rules: { ... } }])
import qa from './configs/qa.js'
import quality from './configs/quality.js'
import react from './configs/react.js'
import * as presets from './presets.js'

export const configs = { qa, quality, react }
export { presets }
export * as files from './files.js'

export default /** @type {import('eslint').Linter.Config[]} */ (presets.reactApp())
