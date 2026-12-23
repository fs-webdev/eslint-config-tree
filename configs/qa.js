// WDIO + mocha + chai acceptance suites under `test/`. Compose after the app layers: this turns off what doesn't
// fit suites (console, func-names for `async function () {}` that keeps `this`) and adds the mocha and WDIO rules.
//
// Deliberately not mocha's `recommended`: it adds `no-mocha-arrows`, `no-setup-in-describe` and others that fight
// how WDIO suites are written (`no-mocha-arrows` alone flagged 427 callbacks across the Tree repos).
//
// Needs frontier's `cypress` layer in the same config: it registers the mocha plugin this layer's rules use.
import { files, scope, withPluginsEverywhere } from '@fs/eslint-config-frontier-react'
import { mochaStructureRules } from '@fs/eslint-config-frontier-react/configs/cypress'
import chaiFriendly from 'eslint-plugin-chai-friendly'
import wdio from 'eslint-plugin-wdio'
import globals from 'globals'
import { ACCEPTANCE_TEST_FILES } from '../files.js'

// Scoped to code files: `test/**` also matches test/tsconfig.json, where these JavaScript rules can't run.
export default withPluginsEverywhere(
  'tree/qa',
  scope(
    [
      { ...wdio.configs['flat/recommended'], name: 'tree/qa/wdio', files: ACCEPTANCE_TEST_FILES },
      {
        name: 'tree/qa/rules',
        files: ACCEPTANCE_TEST_FILES,
        // mocha comes from frontier's cypress layer, which registers it for every file; a second copy would clash.
        plugins: { 'chai-friendly': chaiFriendly },
        languageOptions: {
          globals: {
            ...globals.mocha,
            ...globals.node,
            // Protractor holdovers that some suites still use.
            element: 'readonly',
            by: 'readonly',
          },
        },
        rules: {
          ...mochaStructureRules,
          // Two `before` hooks at one level is confusing, but it fires ~350 times across the suites and isn't
          // autofixable, so it warns until they're clean.
          'mocha/no-sibling-hooks': 'warn',
          'mocha/handle-done-callback': 'error', // a `done` parameter that is never called
          'mocha/no-exports': 'off', // page objects and helpers live here and export on purpose

          // chai assertions are bare expressions: `expect(await el.isDisplayed()).to.be.true`
          'no-unused-expressions': 'off',
          'chai-friendly/no-unused-expressions': 'error',

          'func-names': 'off',
          'no-console': 'off',
          'no-await-in-loop': 'off', // suites step through the page in order on purpose
          'import-x/extensions': 'off', // suites are `type: module`, which needs explicit extensions
        },
      },
      ...scope(
        [
          {
            name: 'tree/qa/typescript',
            files: ACCEPTANCE_TEST_FILES,
            rules: {
              '@typescript-eslint/no-unused-expressions': 'off',
              // Page objects return elements typed by WDIO as loosely as they come.
              '@typescript-eslint/no-unsafe-assignment': 'off',
              '@typescript-eslint/no-unsafe-member-access': 'off',
              '@typescript-eslint/no-unsafe-call': 'off',
            },
          },
        ],
        { files: files.TS_FILES }
      ),
    ],
    { files: files.CODE_FILES }
  )
)
