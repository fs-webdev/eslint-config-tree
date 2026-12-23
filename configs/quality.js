// Tree's additions for any code: SonarJS and promise rules at `warn`, so they show up in editors and the lint
// warnings sheet without blocking a build. Applies to React apps and Node services alike.
import { files, scope, withPluginsEverywhere } from '@fs/eslint-config-frontier-react'
import promise from 'eslint-plugin-promise'
import sonarjs from 'eslint-plugin-sonarjs'
import { RELAXED_FILES } from '../files.js'

const { CODE_FILES } = files

export default withPluginsEverywhere('tree/quality', [
  {
    name: 'tree/quality',
    files: CODE_FILES,
    plugins: { promise, sonarjs },
    rules: {
      'no-console': ['warn', { allow: ['warn', 'error', 'trace', 'time'] }],

      'promise/always-return': 'warn',
      'promise/catch-or-return': ['warn', { allowFinally: true }],
      'promise/no-callback-in-promise': 'warn',
      'promise/no-nesting': 'warn',
      'promise/no-new-statics': 'warn',
      'promise/no-promise-in-callback': 'warn',
      'promise/no-return-in-finally': 'warn',
      'promise/no-return-wrap': 'warn',
      'promise/param-names': 'warn',
      'promise/valid-params': 'warn',

      'sonarjs/cognitive-complexity': ['warn', 30], // past this, split the component or service
      'sonarjs/max-switch-cases': ['warn', 15],
      'sonarjs/no-all-duplicated-branches': 'warn',
      'sonarjs/no-collapsible-if': 'warn',
      'sonarjs/no-collection-size-mischeck': 'warn',
      'sonarjs/no-duplicate-string': ['warn', { threshold: 4 }],
      'sonarjs/no-duplicated-branches': 'warn',
      'sonarjs/no-element-overwrite': 'warn',
      'sonarjs/no-empty-collection': 'warn',
      'sonarjs/no-extra-arguments': 'warn',
      'sonarjs/no-gratuitous-expressions': 'warn',
      'sonarjs/no-identical-conditions': 'warn',
      'sonarjs/no-identical-expressions': 'warn',
      'sonarjs/no-identical-functions': ['warn', 4],
      'sonarjs/no-ignored-return': 'warn',
      'sonarjs/no-inverted-boolean-check': 'warn',
      'sonarjs/no-nested-switch': 'warn',
      'sonarjs/no-redundant-boolean': 'warn',
      'sonarjs/no-redundant-jump': 'warn',
      'sonarjs/no-same-line-conditional': 'warn',
      'sonarjs/no-small-switch': 'warn',
      'sonarjs/no-unused-collection': 'warn',
      'sonarjs/no-use-of-empty-return-value': 'warn',
      'sonarjs/no-useless-catch': 'warn',
      'sonarjs/non-existent-operator': 'warn',
      'sonarjs/prefer-object-literal': 'warn',
      'sonarjs/prefer-while': 'warn',
    },
  },
  // Scoped to code files too: RELAXED_FILES also matches JSON like test/tsconfig.json, where these plugins don't load.
  ...scope(
    [
      {
        name: 'tree/quality/relaxed',
        files: RELAXED_FILES,
        rules: {
          'no-alert': 'off',
          'no-console': 'off',
          'promise/catch-or-return': 'off',
          'sonarjs/cognitive-complexity': ['warn', 50],
          'sonarjs/no-duplicate-string': 'off',
          'sonarjs/no-identical-functions': 'off',
        },
      },
    ],
    { files: CODE_FILES }
  ),
])
