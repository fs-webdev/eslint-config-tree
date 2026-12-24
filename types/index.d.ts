export namespace configs {
  export { qa }
  export { quality }
  export { react }
}
export { presets }
export * as files from './files.js'
declare const _default: import('eslint').Linter.Config[]
export default _default
import qa from './configs/qa.js'
import quality from './configs/quality.js'
import react from './configs/react.js'
import * as presets from './presets.js'
