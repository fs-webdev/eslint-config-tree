// Tree's additions for React code: interactive elements carry a `data-testid` (Testing Library's name for it, and
// React Native's), so acceptance tests can select them without depending on markup or copy.
import { files, withPluginsEverywhere } from '@fs/eslint-config-frontier-react'
import testSelectors from 'eslint-plugin-test-selectors'
import { RELAXED_FILES } from '../files.js'

const ELEMENTS = ['anchor', 'button', 'input', 'onChange', 'onClick', 'onKeyDown', 'onKeyUp', 'onSubmit']
const testSelector = ['warn', 'always', { ignoreDisabled: false, ignoreReadonly: false, testAttribute: 'data-testid' }]

export default /** @type {import('eslint').Linter.Config[]} */ (
  withPluginsEverywhere('tree/react', [
    {
      name: 'tree/react/test-selectors',
      files: files.JSX_FILES,
      ignores: RELAXED_FILES,
      plugins: { 'test-selectors': testSelectors },
      rules: Object.fromEntries(ELEMENTS.map((element) => [`test-selectors/${element}`, testSelector])),
    },
  ])
)
