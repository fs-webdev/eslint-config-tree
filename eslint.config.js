// This repo's own files are Node tooling. Its fixtures (demo/, test/) are linted as a Tree React app would lint
// them, so `npm run lint` shows what consumers get; they break rules on purpose, so they are left out of the
// lint run and covered by the tests instead.
import { presets as frontier } from '@fs/eslint-config-frontier-react'
import { defineConfig } from 'eslint/config'

export default defineConfig([{ ignores: ['demo/*.*', 'test/**'] }, ...frontier.tooling()])
