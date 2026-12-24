/**
 * A Tree React app (tree-person-r9, tree-r9, group-management, ...): frontier's React app layers, Jest kept away
 * from the WDIO suites in `test/`, and Tree's quality, test-selector and acceptance-test layers.
 * @param {{ jsxRuntime?: 'classic' | 'automatic', level?: 'default' | 'strict' }} [options] - The JSX transform
 *   (`'classic'` by default, as in frontier's reactApp) and the strictness level (`'default'` or `'strict'`).
 * @returns {import('eslint').Linter.Config[]} The preset.
 */
export function reactApp({
  jsxRuntime,
  level,
}?: {
  jsxRuntime?: 'classic' | 'automatic'
  level?: 'default' | 'strict'
}): import('eslint').Linter.Config[]
/**
 * A Tree Node service (prerender-deliver, prerender-service, tree-slack-github-notifications): frontier's Node
 * service layers and Tree's quality layer. `tests` picks the unit-test layer: `'vitest'` (default), `'jest'` or
 * `'none'`.
 * @param {{ tests?: 'vitest' | 'jest' | 'none', level?: 'default' | 'strict' }} [options] - Which unit-test layer
 *   to include, and the strictness level.
 * @returns {import('eslint').Linter.Config[]} The preset.
 */
export function service({
  tests,
  level,
}?: {
  tests?: 'vitest' | 'jest' | 'none'
  level?: 'default' | 'strict'
}): import('eslint').Linter.Config[]
/**
 * A repo that is only acceptance tests, or a test folder with its own eslint.config file.
 * @param {{ level?: 'default' | 'strict' }} [options] - The strictness level.
 * @returns {import('eslint').Linter.Config[]} The preset.
 */
export function acceptanceTests({ level }?: { level?: 'default' | 'strict' }): import('eslint').Linter.Config[]
