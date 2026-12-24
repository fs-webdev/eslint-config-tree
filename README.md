# eslint-config-tree

Tree's ESLint flat configs, on top of
[@fs/eslint-config-frontier-react](https://github.com/fs-webdev/eslint-config-frontier-react). Requires ESLint 9.39.2+
or 10, and Node 22.22+ or 24.15+. Type declarations ship in `types/`, so an `eslint.config.ts` type-checks.

## Usage

```js
// eslint.config.mjs
import { defineConfig } from 'eslint/config'
import { presets } from '@fs/eslint-config-tree'

export default defineConfig([
  ...presets.reactApp(),
  { languageOptions: { parserOptions: { tsconfigRootDir: import.meta.dirname } } },
  // your own entries last
])
```

| Preset                       | For                                                                                                                                 |
| ---------------------------- | ----------------------------------------------------------------------------------------------------------------------------------- |
| `presets.reactApp()`         | tree-person-r9, tree-r9, group-management, sources-r9, ancestors-r9, tree-test-data. Takes `jsxRuntime` and `level` like frontier's |
| `presets.service({ tests })` | prerender-deliver, prerender-service, tree-slack-github-notifications; `tests` is `'vitest'` (default), `'jest'` or `'none'`        |
| `presets.acceptanceTests()`  | a repo, or a folder with its own eslint.config file, that only holds WDIO suites                                                    |

Every preset takes frontier's `level` (`'default'` or `'strict'`). Prettier runs on its own, not through ESLint: add
`"prettier": "@fs/eslint-config-frontier-react/prettier-options"` and a `prettier --check .` CI step, as frontier's
README shows.

Presets are built from frontier's layers (`import { configs } from '@fs/eslint-config-frontier-react'`) and these:

| Layer     | What it adds                                                                       |
| --------- | ---------------------------------------------------------------------------------- |
| `quality` | SonarJS and promise rules at `warn`, relaxed in tests, stories, mocks and fixtures |
| `react`   | `data-testid` on interactive elements (eslint-plugin-test-selectors)               |
| `qa`      | WDIO + mocha + chai rules and globals for suites under `test/`                     |

## Acceptance tests

A file under a top-level `test/` (relative to the eslint.config file) is a WDIO acceptance test, whatever its name.
Jest is never loaded on those files, and the `qa` layer adds mocha's structure rules, `wdio/recommended`,
chai-friendly `no-unused-expressions` and the mocha and Node globals. A nested `src/**/test/` is not an acceptance
folder: that's where Jest tests live.

TypeScript suites need a tsconfig, not config here. The WDIO globals (`browser`, `$`, `$$`, …) are declared for
`.js` suites, where `no-undef` is on. They have no effect on `.ts` suites, where `no-undef` is disabled in favor of
the compiler. A TypeScript suite should instead have a `tsconfig.json` in its acceptance directory with:

```json
{
  "extends": "@fs/qa-ts-config/tsconfig.test.json",
  "compilerOptions": { "types": ["node", "mocha", "@wdio/globals/types"] },
  "include": ["**/*.ts", "**/*.js"],
  "exclude": ["node_modules"]
}
```

Two details matter more than they look. The `include` has to reach the suites themselves — a tsconfig that only
covers a runner script leaves them outside the project, so the globals never arrive. And overriding `types` is
deliberate: `@fs/qa-ts-config/tsconfig.test.json` ships `jest` in that array, while a WDIO suite wants `mocha`.

This package applies the equivalent configuration to its own fixtures — see
[test/tsconfig.json](/test/tsconfig.json), which inlines the same compiler options rather than extending
`@fs/qa-ts-config` — so the advice is exercised rather than just written down.

**One trap worth knowing before you convert a suite.** `@wdio/globals/types` declares a global `expect` typed as
expect-webdriverio, and it shadows chai's. A chai-style `expect(x).to.be.true` therefore will not type-check,
and adding `chai` to the `types` array does not change that — verified. Suites asserting with chai should import
it explicitly:

```ts
import { expect } from 'chai'
```

which is already how most existing suites are written. ESLint is happy either way; this is purely a
type-checking concern.

## Developing

`npm test` writes three plain-text snapshots to `demo/test/config.test.js.snapshot`:

1. the rule matrix: which test-framework rules each file shape in
   [config-probes.js](demo/test/config-probes.js) gets,
2. every enabled rule, with its options, for the four main file shapes,
3. what the fixtures in `demo/` and `test/` report when linted. They break rules on purpose, so this shows a rule
   actually fires.

After an intended change, run `npm run test:update` and review the snapshot diff in the PR.
