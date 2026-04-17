import type { App, Component, Plugin } from 'vue'
import { each } from 'lodash-es'

// 把组件原本的类型和 Vue 插件类型合并。
// 这样返回值既保留组件本身的能力，也能通过 app.use() 安装。
type SFCWithInstall<T> = T & Plugin

// 带有组件名的组件类型。
// Vue 在全局注册组件时需要用到 name 作为注册名。
type NamedComponent = Component & {
  name: string
}

// 根据一组组件或插件，生成统一的 install 方法。
// 这个函数通常用于组件库入口文件。
// export default { install: makeInstaller([Button, Input]) }
// 这样使用方只需要一次 app.use(...) 就能完成全部注册。
export function makeInstaller(components: Plugin[]) {
  const install = (app: App): void => {
    // 依次把每个组件或插件注册到当前应用实例上。
    each(components, (component) => {
      app.use(component)
    })
  }

  // install 函数本身就符合 Vue 插件规范，
  // 所以这里直接把它当作 Plugin 返回。
  return install as Plugin
}

export const withInstall = <T extends Component>(component: T) => {
  // 给单个组件补一个 install 方法，
  // 让它既可以按需引入，也可以通过 app.use() 注册。
  ;(component as SFCWithInstall<T>).install = (app: App): void => {
    // 使用组件自身的 name 作为注册名，例如：
    // app.component('MyButton', MyButton)
    app.component((component as NamedComponent).name, component)
  }

  return component as SFCWithInstall<T>
}
