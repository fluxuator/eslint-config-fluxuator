import { allSupportedFiles, ignores, onlyTypeScriptFiles, sharedPrettierConfig, testFiles } from './shared.config.js'

export { allSupportedFiles, ignores, onlyTypeScriptFiles, sharedPrettierConfig as prettierConfig }

export default {
  ignores,
  allSupportedFiles,
  onlyTypeScriptFiles,
  testFiles,
  prettierConfig: sharedPrettierConfig,
}
