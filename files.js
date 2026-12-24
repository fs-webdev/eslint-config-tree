// Which files are acceptance tests (WDIO + mocha + chai) rather than unit tests (Jest).
//
// A file under a top-level `test/` is an acceptance test, even when named `*.test.*`: no supported consumer keeps
// Jest tests there. Not `**/test/**`, which would also match Jest tests in `src/**/test/`. Adding a directory is a
// promise that is breaking to take back, so add one only when a repo needs it.
//
// Flat config matches these against the folder that holds the consumer's eslint.config file.
export const ACCEPTANCE_TEST_FILES = ['test/**']

// Files where the app-code quality rules relax: tests, stories, mocks and fixtures.
export const RELAXED_FILES = [
  '**/*.stories.*',
  '**/*test*',
  '**/test/**',
  '**/*mock*/**',
  '**/*mock*',
  '**/setupTests.*',
  '**/fixtures/**',
  '**/*.cy.*',
]
