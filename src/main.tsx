import React from 'react'
import ReactDOM from 'react-dom/client'
import App from './App'

// 字体的 @font-face 声明在 index.css 里（自托管，禁止 Google Fonts CDN）
import './index.css'

ReactDOM.createRoot(document.getElementById('root')!).render(
  <React.StrictMode>
    <App />
  </React.StrictMode>
)
