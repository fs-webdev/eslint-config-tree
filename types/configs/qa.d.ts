/**
 * The qa layer for suites in the given files. The default export covers `test/**`; `presets.acceptanceTests()` uses
 * `['**']`, since every file under its eslint.config file is a suite.
 * Scoped to code files: `test/**` also matches test/tsconfig.json, where these JavaScript rules can't run.
 * @param {string[]} suiteFiles - Globs for the acceptance suites.
 * @returns {import('eslint').Linter.Config[]} The layer.
 */
export function qaFor(suiteFiles: string[]): import('eslint').Linter.Config[]
declare const _default: import('eslint').Linter.Config[]
export default _default
