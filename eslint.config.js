// This repo's own files, including the tests in demo/test/, are Node tooling. The fixtures (the files directly in
// demo/, and test/) are linted as a Tree React app would lint them; they break rules on purpose, so they are left
// out of the lint run and covered by the tests instead.
import { presets as frontier } from '@fs/eslint-config-frontier-react'
import { defineConfig } from 'eslint/config'

export default defineConfig([{ ignores: ['demo/*.*', 'demo/types/**', 'test/**', 'types/**'] }, ...frontier.tooling()])
