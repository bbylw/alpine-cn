import React from 'react'
import ReactDOM from 'react-dom/client'
import App from './App'
import { resolveInitialTheme, applyTheme, persistTheme } from './lib/theme'

// 字体的 @font-face 声明在 index.css 里（自托管，禁止 Google Fonts CDN）
import './index.css'

// index.html 已在首帧前定色；此处与系统偏好保持联动（未手动选择时跟随切换）
applyTheme(resolveInitialTheme())
try {
  const mq = window.matchMedia('(prefers-color-scheme: dark)')
  const onChange = (e: MediaQueryListEvent) => {
    if (!localStorage.getItem('alpine-cn-theme')) {
      applyTheme(e.matches ? 'dark' : 'light')
    }
  }
  mq.addEventListener('change', onChange)
} catch {
  /* 忽略 */
}

ReactDOM.createRoot(document.getElementById('root')!).render(
  <React.StrictMode>
    <App />
  </React.StrictMode>
)
