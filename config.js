import {
  allSupportedFiles,
  ignores,
  onlyTypeScriptFiles,
  sharedPrettierConfig,
  testFiles,
} from './lib/shared.config.js'

export default {
  ignores,
  allSupportedFiles,
  onlyTypeScriptFiles,
  testFiles,
  prettierConfig: sharedPrettierConfig,
}
