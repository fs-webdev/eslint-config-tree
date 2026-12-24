// Three views of what this package gives a consumer, each saved as a snapshot (config.test.js.snapshot) so a
// change to a rule, a selector or a dependency shows up as a readable diff in review:
//
// 1. Rule matrix: for each file shape in config-probes.js, which test-framework rules are on. This is the contract
//    for "which files are Jest, which are WDIO/mocha".
// 2. Resolved rules: every enabled rule, one line each with its options, for the four main file shapes. One line
//    per rule keeps the diff reviewable, unlike a full --print-config dump.
// 3. Lint results: what the fixtures in demo/ and test/ report. The fixtures break rules on purpose, so this is
//    what proves a rule actually fires (and doesn't crash) rather than just being set.
//
// After an intended change, run `npm run test:update` and review the snapshot diff.
import assert from 'node:assert/strict'
import path from 'node:path'
import { describe, it } from 'node:test'
import { fileURLToPath } from 'node:url'
import {
  asText,
  block,
  enabledRules as enabled,
  lintLines,
  ruleLines,
  severity,
} from '@fs/eslint-config-frontier-react/testing'
import { ESLint } from 'eslint'
import { presets } from '../../index.js'
import probes from './config-probes.js'

const root = path.join(path.dirname(fileURLToPath(import.meta.url)), '../..')

// The fixtures have no node_modules: declare what a consumer would have installed.
const consumerSettings = {
  settings: { jest: { version: 30 }, react: { version: '18.3.1' } },
  languageOptions: { parserOptions: { tsconfigRootDir: root } },
}

const eslint = new ESLint({
  cwd: root,
  overrideConfigFile: true,
  overrideConfig: [...presets.reactApp(), consumerSettings],
})

const FRAMEWORK_PREFIXES = ['jest/', 'vitest/', 'mocha/', 'wdio/', 'cypress/', 'chai-friendly/', 'test-selectors/']

describe('@fs/eslint-config-tree reactApp', () => {
  it('rule matrix per file shape', async (t) => {
    const sections = []
    for (const probe of probes) {
      // eslint-disable-next-line no-await-in-loop -- sequential keeps the output order stable and cheap
      const config = await eslint.calculateConfigForFile(probe.path)
      const rules = enabled(config.rules).filter(([name]) =>
        FRAMEWORK_PREFIXES.some((prefix) => name.startsWith(prefix))
      )
      const counts = ['testing-library/', 'jest-dom/']
        .map(
          (prefix) =>
            `${prefix.slice(0, -1)}=${enabled(config.rules).filter(([name]) => name.startsWith(prefix)).length}`
        )
        .join(' ')
      sections.push(
        [
          `## ${probe.path}`,
          `   why: ${probe.why}`,
          ...rules.map(([name, setting]) => `   - ${name} = ${severity(setting)}`),
          rules.length ? null : '   (no test-framework rules)',
          `   counted: ${counts}`,
        ]
          .filter(Boolean)
          .join('\n')
      )
    }
    t.assert.snapshot(`\n${sections.join('\n\n')}\n`, { serializers: [asText] })
  })

  for (const file of ['src/file.js', 'src/Component.tsx', 'src/Component.test.tsx', 'test/client/login-spec.ts']) {
    it(`resolved rules for ${file}`, async (t) => {
      const config = await eslint.calculateConfigForFile(file)
      t.assert.snapshot(block(ruleLines(config.rules)), { serializers: [asText] })
    })
  }

  it('lint results for the fixtures', async (t) => {
    const results = await eslint.lintFiles(['demo/*.*', 'test'])
    // demo/example.json is broken JSON on purpose, so a parse error there is the expected result.
    const fatal = results
      .filter((result) => !result.filePath.endsWith('.json'))
      .flatMap((result) => result.messages.filter((message) => message.fatal || !message.ruleId))
    assert.deepEqual(fatal, [], 'every code fixture lints without a crash or parse error')
    t.assert.snapshot(block(lintLines(results, root)), { serializers: [asText] })
  })
})

describe('@fs/eslint-config-tree service', () => {
  it('has no React, Jest or acceptance-test rules', async () => {
    const service = new ESLint({
      cwd: root,
      overrideConfigFile: true,
      overrideConfig: [...presets.service(), consumerSettings],
    })
    for (const file of ['src/index.ts', 'src/index.test.ts', 'test/client/login-spec.ts']) {
      // eslint-disable-next-line no-await-in-loop -- three files, order doesn't matter
      const names = enabled((await service.calculateConfigForFile(file)).rules).map(([name]) => name)
      for (const prefix of ['react/', 'jest/', 'mocha/', 'wdio/', 'test-selectors/']) {
        assert.ok(!names.some((name) => name.startsWith(prefix)), `${file} has ${prefix} rules`)
      }
      assert.ok(names.includes('sonarjs/cognitive-complexity'), `${file} keeps the quality layer`)
    }
  })
})

describe('@fs/eslint-config-tree acceptanceTests', () => {
  it('lints JavaScript and TypeScript suites as WDIO, without Cypress rules', async () => {
    const acceptance = new ESLint({
      cwd: root,
      overrideConfigFile: true,
      overrideConfig: [...presets.acceptanceTests(), consumerSettings],
    })
    // Every file under the folder's own eslint.config file is a suite, not only `test/**`: a `ui-tests/` folder holds
    // `tests/login-spec.ts` and suites at its root.
    for (const file of ['test/example.js', 'test/example.ts', 'tests/login-spec.ts', 'login-spec.js']) {
      // eslint-disable-next-line no-await-in-loop -- four files, order doesn't matter
      const names = enabled((await acceptance.calculateConfigForFile(file)).rules).map(([name]) => name)
      for (const prefix of ['wdio/', 'mocha/']) {
        assert.ok(names.some((name) => name.startsWith(prefix)), `${file} has ${prefix} rules`)
      }
      assert.ok(!names.some((name) => name.startsWith('cypress/')), `${file} has no cypress/ rules`)
    }
  })
})

describe('@fs/eslint-config-tree preset options', () => {
  const ruleLevel = async (config, file, rule) => {
    const resolved = await new ESLint({
      cwd: root,
      overrideConfigFile: true,
      overrideConfig: [...config, consumerSettings],
    }).calculateConfigForFile(file)
    const setting = resolved.rules[rule]
    return Array.isArray(setting) ? setting[0] : setting
  }

  it('reactApp passes jsxRuntime through to frontier', async () => {
    assert.equal(await ruleLevel(presets.reactApp(), 'src/App.jsx', 'react/react-in-jsx-scope'), 2)
    assert.equal(
      await ruleLevel(presets.reactApp({ jsxRuntime: 'automatic' }), 'src/App.jsx', 'react/react-in-jsx-scope'),
      0
    )
  })

  it('reactApp and service pass level through to frontier', async () => {
    for (const [preset, file] of [
      [presets.reactApp, 'src/App.tsx'],
      [presets.service, 'src/index.ts'],
    ]) {
      // eslint-disable-next-line no-await-in-loop -- two presets, order doesn't matter
      assert.equal(await ruleLevel(preset(), file, '@typescript-eslint/no-explicit-any'), 1, `${preset.name} default`)
      assert.equal(
        // eslint-disable-next-line no-await-in-loop -- two presets, order doesn't matter
        await ruleLevel(preset({ level: 'strict' }), file, '@typescript-eslint/no-explicit-any'),
        2,
        `${preset.name} strict`
      )
    }
  })
})
