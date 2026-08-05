// 关闭 Electron 渲染进程的 CSP / unsafe-eval 安全警告（仅开发期输出，打包后本身也不会再出现）
process.env.ELECTRON_DISABLE_SECURITY_WARNINGS = 'true'

import * as ElementPlusIconsVue from '@element-plus/icons-vue'
import { createApp } from 'vue'
import PtComponents from '@/components'
import initI18n from '@/locals'

import PtSessionManger from '@/services'
import App from './App.vue'

import Element from './element'
import router from './router'

import pinia from './store'
import '@fontsource/dejavu-mono'
import './assets/scss/default.scss'
import '@/icons'

// Suppress benign ResizeObserver loop warning
window.addEventListener('error', (e) => {
  if (e.message === 'ResizeObserver loop completed with undelivered notifications.') {
    e.stopImmediatePropagation()
  }
})

const app = createApp(App)

app.use(PtComponents)
app.use(PtSessionManger)
app.use(Element)
app.use(pinia)
app.use(router)

for (const [key, component] of Object.entries(ElementPlusIconsVue)) {
  app.component(key, component)
}

!(async function() {
  await PtSessionManger.initService()
  const i18n = await initI18n()
  app.use(i18n)
  app.mount('#app')
}())

window.addEventListener('keydown', (evt) => {
  if (evt.ctrlKey && evt.key === 'r') {
    evt.preventDefault()
  }
  if (evt.metaKey && evt.key === 'r') {
    evt.preventDefault()
  }
})
