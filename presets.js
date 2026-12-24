// Tree presets: frontier's layers plus Tree's quality, React and acceptance-test layers.
import { atLevel, files, configs as frontier, scope } from '@fs/eslint-config-frontier-react'
import qa, { qaFor } from './configs/qa.js'
import quality from './configs/quality.js'
import react from './configs/react.js'
import { ACCEPTANCE_TEST_FILES } from './files.js'

/**
 * A Tree React app (tree-person-r9, tree-r9, group-management, ...): frontier's React app layers, Jest kept away
 * from the WDIO suites in `test/`, and Tree's quality, test-selector and acceptance-test layers.
 * @param {{ jsxRuntime?: 'classic' | 'automatic', level?: 'default' | 'strict' }} [options] - The JSX transform
 *   (`'classic'` by default, as in frontier's reactApp) and the strictness level (`'default'` or `'strict'`).
 * @returns {import('eslint').Linter.Config[]} The preset.
 */
export function reactApp({ jsxRuntime = 'classic', level = 'default' } = {}) {
  return atLevel(
    [
      ...frontier.base,
      ...frontier.browser,
      ...frontier.typescript,
      ...frontier.react,
      ...(jsxRuntime === 'automatic' ? frontier.jsxRuntime : []),
      ...frontier.lodash,
      ...scope(frontier.node, { files: files.NODE_TOOLING_FILES }),
      ...scope(frontier.esx, { files: ['src/**'] }),
      ...scope(frontier.jest, { ignores: ACCEPTANCE_TEST_FILES }),
      // Frontier treats `*.spec.*` as Cypress; in Tree apps a spec under `test/` is a WDIO suite.
      ...scope(frontier.cypress, { ignores: ACCEPTANCE_TEST_FILES }),
      ...frontier.json,
      ...frontier.guardrails,
      ...quality,
      ...react,
      ...qa,
      ...frontier.prettier,
    ],
    level
  )
}

/**
 * A Tree Node service (prerender-deliver, prerender-service, tree-slack-github-notifications): frontier's Node
 * service layers and Tree's quality layer. `tests` picks the unit-test layer: `'vitest'` (default), `'jest'` or
 * `'none'`.
 * @param {{ tests?: 'vitest' | 'jest' | 'none', level?: 'default' | 'strict' }} [options] - Which unit-test layer
 *   to include, and the strictness level.
 * @returns {import('eslint').Linter.Config[]} The preset.
 */
export function service({ tests = 'vitest', level = 'default' } = {}) {
  const testLayers = { vitest: frontier.vitest, jest: frontier.jest, none: [] }
  return atLevel(
    [
      ...frontier.base,
      ...frontier.node,
      ...frontier.typescript,
      ...testLayers[tests],
      ...frontier.json,
      ...frontier.guardrails,
      ...quality,
      ...frontier.prettier,
    ],
    level
  )
}

/**
 * A repo that is only acceptance tests, or a test folder with its own eslint.config file.
 * @param {{ level?: 'default' | 'strict' }} [options] - The strictness level.
 * @returns {import('eslint').Linter.Config[]} The preset.
 */
export function acceptanceTests({ level = 'default' } = {}) {
  // Only the plugin registration of frontier.cypress (qa's mocha rules need its mocha plugin), not its rules: here
  // every `*.spec.*` file is a WDIO suite.
  const cypressPlugins = frontier.cypress.filter((config) => !config.files)
  return atLevel(
    // Every file under this config is a suite, wherever the folder sits (`ui-tests/tests/login-spec.ts`).
    [
      ...frontier.base,
      ...frontier.typescript,
      ...cypressPlugins,
      ...frontier.json,
      ...qaFor(['**']),
      ...frontier.prettier,
    ],
    level
  )
}
