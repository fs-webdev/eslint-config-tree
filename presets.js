// Tree presets: frontier's layers plus Tree's quality, React and acceptance-test layers.
import { configs as frontier, scope } from '@fs/eslint-config-frontier-react'
import qa from './configs/qa.js'
import quality from './configs/quality.js'
import react from './configs/react.js'
import { ACCEPTANCE_TEST_FILES } from './files.js'

/**
 * A Tree React app (tree-person-r9, tree-r9, group-management, ...): frontier's React app layers, Jest kept away
 * from the WDIO suites in `test/`, and Tree's quality, test-selector and acceptance-test layers.
 * @returns {import('eslint').Linter.Config[]} The preset.
 */
export function reactApp() {
  return [
    ...frontier.base,
    ...frontier.browser,
    ...frontier.typescript,
    ...frontier.react,
    ...frontier.lodash,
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
  ]
}

/**
 * A Tree Node service (prerender-deliver, prerender-service, tree-slack-github-notifications): frontier's Node
 * service layers and Tree's quality layer. `tests` picks the unit-test layer: `'vitest'` (default), `'jest'` or
 * `'none'`.
 * @param {{ tests?: 'vitest' | 'jest' | 'none' }} [options] - Which unit-test layer to include.
 * @returns {import('eslint').Linter.Config[]} The preset.
 */
export function service({ tests = 'vitest' } = {}) {
  const testLayers = { vitest: frontier.vitest, jest: frontier.jest, none: [] }
  return [
    ...frontier.base,
    ...frontier.node,
    ...frontier.typescript,
    ...testLayers[tests],
    ...frontier.json,
    ...frontier.guardrails,
    ...quality,
    ...frontier.prettier,
  ]
}

/**
 * A repo that is only acceptance tests, or a test folder with its own eslint.config file.
 * @returns {import('eslint').Linter.Config[]} The preset.
 */
export function acceptanceTests() {
  // Only the plugin registration of frontier.cypress (qa's mocha rules need its mocha plugin), not its rules: here
  // every `*.spec.*` file is a WDIO suite.
  const cypressPlugins = frontier.cypress.filter((config) => !config.files)
  return [...frontier.base, ...frontier.typescript, ...cypressPlugins, ...frontier.json, ...qa, ...frontier.prettier]
}
