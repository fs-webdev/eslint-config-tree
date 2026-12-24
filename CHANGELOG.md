# CHANGELOG

## 8.0.0 - unreleased

- Prettier no longer runs through ESLint (frontier 12): run `prettier --check .` as its own CI step. This repo
  now does too, and CI also runs `npm run lint`.

- Presets take frontier's `level` (`'default'` or `'strict'`), and `reactApp` takes `jsxRuntime`.
- SonarJS comes from frontier's guardrails, which own the duplicate-code and error-handling rules; the quality
  layer keeps the rest at warn.

- **Breaking: flat config only, ESLint 9.39.2+ or 10, Node 22.22+ or 24.15+, ESM.** Built on `@fs/eslint-config-frontier-react` 12, which
  drops `eslint-config-airbnb` (see its RULES.md).
- `acceptanceTests()` treats every file under its eslint.config file as a suite, so a `ui-tests/` folder works; `qaFor(files)` in `configs/qa.js` builds the qa layer for other suite globs.
- Ships type declarations (`types/`, generated from the JSDoc), so a TypeScript `eslint.config.ts` type-checks.
- Layers `quality` (SonarJS + promise), `react` (test selectors) and `qa` (WDIO + mocha + chai suites under
  `test/`), and presets `reactApp()`, `service({ tests })` and `acceptanceTests()`. The default export is
  `reactApp()`.
- Dropped: `eslint-plugin-deprecate` (no rules were on; typescript-eslint's `no-deprecated` replaces it),
  `eslint-plugin-html`, and the JSDoc layer from the default (add frontier's `configs.jsdoc` to opt in).
- Tests run on `node:test` with plain-text snapshots (rule matrix, resolved rules per file shape, fixture lint
  results) instead of ava and full `--print-config` dumps.
