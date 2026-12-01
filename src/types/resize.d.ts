// @alpinejs/resize 未随包发布类型声明，这里按官方插件签名补齐。
declare module '@alpinejs/resize' {
  import type { PluginCallback } from 'alpinejs'

  const resize: PluginCallback
  export default resize
}
