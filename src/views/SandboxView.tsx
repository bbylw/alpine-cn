import React, { useState, useEffect } from 'react'
import { AlpineMount } from '@/components/AlpineMount'
import { Button } from '@/components/ui/button'
import {
  Play,
  RotateCcw,
  Copy,
  Check,
  TriangleAlert,
  Code2,
  Maximize2,
  Minimize2,
  Monitor,
  Tablet,
  Smartphone,
  Download,
  FileCode2,
} from 'lucide-react'
import { cn } from '@/lib/utils'

interface SandboxViewProps {
  initialCode?: string
}

function generateStandaloneHtml(alpineBodyHtml: string): string {
  return `<!DOCTYPE html>
<html lang="zh-CN">
<head>
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width, initial-scale=1.0">
  <title>Alpine.js 独立运行示例</title>
  <!-- Tailwind CSS CDN -->
  <script src="https://cdn.jsdelivr.net/npm/@tailwindcss/browser@4"></script>
  <!-- Alpine.js 官方 9 大插件 -->
  <script defer src="https://cdn.jsdelivr.net/npm/@alpinejs/collapse@3.x.x/dist/cdn.min.js"></script>
  <script defer src="https://cdn.jsdelivr.net/npm/@alpinejs/focus@3.x.x/dist/cdn.min.js"></script>
  <script defer src="https://cdn.jsdelivr.net/npm/@alpinejs/intersect@3.x.x/dist/cdn.min.js"></script>
  <script defer src="https://cdn.jsdelivr.net/npm/@alpinejs/mask@3.x.x/dist/cdn.min.js"></script>
  <script defer src="https://cdn.jsdelivr.net/npm/@alpinejs/morph@3.x.x/dist/cdn.min.js"></script>
  <script defer src="https://cdn.jsdelivr.net/npm/@alpinejs/persist@3.x.x/dist/cdn.min.js"></script>
  <script defer src="https://cdn.jsdelivr.net/npm/@alpinejs/anchor@3.x.x/dist/cdn.min.js"></script>
  <script defer src="https://cdn.jsdelivr.net/npm/@alpinejs/sort@3.x.x/dist/cdn.min.js"></script>
  <script defer src="https://cdn.jsdelivr.net/npm/@alpinejs/resize@3.x.x/dist/cdn.min.js"></script>
  <!-- Alpine.js 核心 -->
  <script defer src="https://cdn.jsdelivr.net/npm/alpinejs@3.x.x/dist/cdn.min.js"></script>
  <style>
    [x-cloak] { display: none !important; }
    :root {
      --bg: #edf0ee;
      --text: #101713;
      --panel: #f6f8f7;
      --border: #d4dbd6;
      --accent: #0f6d4e;
    }
    @media (prefers-color-scheme: dark) {
      :root {
        --bg: #0b0f0d;
        --text: #e7efe9;
        --panel: #131a16;
        --border: #232e28;
        --accent: #4ec195;
      }
    }
    body {
      background-color: var(--bg);
      color: var(--text);
      font-family: system-ui, -apple-system, "Segoe UI", Roboto, "PingFang SC", sans-serif;
      min-height: 100vh;
      display: flex;
      align-items: center;
      justify-content: center;
      padding: 1.5rem;
    }
  </style>
</head>
<body>
${alpineBodyHtml}
</body>
</html>`
}

export const SandboxView: React.FC<SandboxViewProps> = ({ initialCode }) => {
  const presets = [
    {
      id: 'cart',
      name: '电商购物车',
      category: '综合实战',
      code: `
<div x-data="{ coupon: '', discount: 0, items: [ { id: 1, name: 'Alpine.js T恤', price: 99, count: 2, icon: '👕' }, { id: 2, name: 'Bun 机械键盘', price: 299, count: 1, icon: '⌨️' }, { id: 3, name: 'Tailwind 年鉴', price: 49, count: 3, icon: '📚' } ], get subtotal(){ return this.items.reduce((s,i)=>s+i.price*i.count,0)}, get finalPrice(){ return Math.max(0,this.subtotal-this.discount)}, applyCoupon(){ if(this.coupon.toUpperCase()==='ALPINE2026'){this.discount=50; alert('🎉 立减 ¥50');} else alert('⚠️ 输入 ALPINE2026')}, removeItem(id){ this.items=this.items.filter(i=>i.id!==id)} }" class="p-5 rounded-panel bg-panel border border-hairline space-y-4 max-w-xl mx-auto">
  <div class="flex items-center justify-between border-b border-hairline pb-3"><h3 class="font-semibold text-ink text-[13px] flex items-center gap-2">🛍️ 结算购物车</h3><span class="text-[11px] font-mono px-2 py-1 rounded-full bg-accent/10 border border-accent/25 text-accent" x-text="items.length+' 件'"></span></div>
  <div class="space-y-2"><template x-for="item in items" :key="item.id"><div class="flex items-center justify-between p-3 rounded-control bg-sunken border border-hairline"><div class="flex items-center gap-3"><span x-text="item.icon"></span><div><div class="text-[12px] font-medium text-ink" x-text="item.name"></div><span class="text-[11px] font-mono text-accent" x-text="'¥'+item.price"></span></div></div><div class="flex items-center gap-2"><div class="flex items-center gap-1 bg-panel px-2 py-1 rounded-control border border-hairline"><button @click="if(item.count>1) item.count--" class="text-ink-subtle hover:text-ink px-1">−</button><span class="text-[12px] font-mono font-semibold text-ink px-1" x-text="item.count"></span><button @click="item.count++" class="text-ink-subtle hover:text-ink px-1">+</button></div><button @click="removeItem(item.id)" class="text-ink-faint hover:text-ink">✕</button></div></div></template><div x-show="items.length===0" class="p-8 text-center text-[12px] text-ink-faint">购物车为空</div></div>
  <div class="pt-3 border-t border-hairline space-y-3"><div class="flex gap-2"><input x-model="coupon" placeholder="ALPINE2026" class="flex-1 h-8 px-3 rounded-control bg-panel border border-hairline text-[12px] text-ink placeholder:text-ink-faint" /><button @click="applyCoupon" class="h-8 px-3 rounded-control bg-ink text-canvas text-[12px] font-semibold">兑换</button></div><div class="space-y-1 text-[12px]"><div class="flex justify-between text-ink-subtle"><span>小计</span><span class="font-mono text-ink" x-text="'¥'+subtotal"></span></div><div x-show="discount>0" class="flex justify-between text-accent font-mono"><span>立减</span><span x-text="'-¥'+discount"></span></div><div class="flex justify-between font-semibold text-ink pt-2 border-t border-hairline"><span>应付</span><span class="text-accent font-mono" x-text="'¥'+finalPrice"></span></div></div></div>
</div>`.trim(),
    },
    {
      id: 'kanban',
      name: '敏捷看板',
      category: '状态管理',
      code: `
<div x-data="{ newTaskText: '', tasks: [ {id:1,title:'接入 Alpine 微内核',status:'done'}, {id:2,title:'升级 Vite 8.2 + Tailwind v4',status:'in-progress'}, {id:3,title:'编写插件演示',status:'todo'} ], addTask(){ if(!this.newTaskText.trim()) return; this.tasks.push({id:Date.now(),title:this.newTaskText.trim(),status:'todo'}); this.newTaskText=''; }, moveTask(id,s){ const t=this.tasks.find(x=>x.id===id); if(t) t.status=s }, deleteTask(id){ this.tasks=this.tasks.filter(x=>x.id!==id)} }" class="p-5 rounded-panel bg-panel border border-hairline space-y-4">
  <div class="flex items-center justify-between border-b border-hairline pb-3"><h3 class="font-semibold text-ink text-[13px]">📋 敏捷看板</h3><span class="text-[11px] font-mono text-accent" x-text="tasks.length+' 任务'"></span></div>
  <div class="flex gap-2"><input x-model="newTaskText" @keydown.enter="addTask" placeholder="输入任务后回车…" class="flex-1 h-8 px-3 rounded-control bg-panel border border-hairline text-[12px] text-ink placeholder:text-ink-faint" /><button @click="addTask" class="h-8 px-3 rounded-control bg-accent text-accent-ink text-[12px] font-semibold">创建</button></div>
  <div class="grid md:grid-cols-3 gap-3">
    <div class="rounded-control bg-sunken border border-hairline p-3 space-y-2"><div class="text-[11px] font-mono tracking-wide uppercase text-ink-faint border-b border-hairline pb-1.5 flex justify-between"><span>待处理</span><span x-text="tasks.filter(t=>t.status==='todo').length"></span></div><template x-for="task in tasks.filter(t=>t.status==='todo')" :key="task.id"><div class="p-2.5 rounded-control bg-panel border border-hairline text-[12px] text-ink flex justify-between gap-2"><span x-text="task.title"></span><button @click="moveTask(task.id,'in-progress')" class="text-accent text-[11px]">→</button></div></template></div>
    <div class="rounded-control bg-sunken border border-hairline p-3 space-y-2"><div class="text-[11px] font-mono tracking-wide uppercase text-accent border-b border-hairline pb-1.5 flex justify-between"><span>进行中</span><span x-text="tasks.filter(t=>t.status==='in-progress').length"></span></div><template x-for="task in tasks.filter(t=>t.status==='in-progress')" :key="task.id"><div class="p-2.5 rounded-control bg-accent/10 border border-accent/25 text-[12px] text-ink flex justify-between gap-2"><span x-text="task.title"></span><button @click="moveTask(task.id,'done')" class="text-accent text-[11px]">✓</button></div></template></div>
    <div class="rounded-control bg-sunken border border-hairline p-3 space-y-2"><div class="text-[11px] font-mono tracking-wide uppercase text-accent border-b border-hairline pb-1.5 flex justify-between"><span>已完成</span><span x-text="tasks.filter(t=>t.status==='done').length"></span></div><template x-for="task in tasks.filter(t=>t.status==='done')" :key="task.id"><div class="p-2.5 rounded-control bg-raised border border-hairline text-[12px] line-through text-ink-faint flex justify-between"><span x-text="task.title"></span><button @click="deleteTask(task.id)" class="text-ink-faint">✕</button></div></template></div>
  </div>
</div>`.trim(),
    },
    {
      id: 'toast',
      name: '通知调度',
      category: '事件队列',
      code: `
<div x-data="{ notifications: [], notify(m,t='info'){ const id=Date.now(); this.notifications.push({id, message:m, type:t}); setTimeout(()=>{this.notifications=this.notifications.filter(n=>n.id!==id)},3500) } }" class="p-5 rounded-panel bg-panel border border-hairline space-y-4">
  <h3 class="font-semibold text-ink text-[13px] flex items-center gap-2">🔔 Toast 调度</h3>
  <div class="flex flex-wrap gap-2"><button @click="notify('操作成功','success')" class="h-8 px-3 rounded-control bg-accent text-accent-ink text-[12px] font-semibold">成功</button><button @click="notify('系统高负载','warning')" class="h-8 px-3 rounded-control bg-ink text-canvas text-[12px] font-semibold">警告</button><button @click="notify('网络超时','error')" class="h-8 px-3 rounded-control bg-transparent border border-hairline-strong text-ink text-[12px] font-semibold">错误</button></div>
  <div class="rounded-control border border-hairline bg-sunken p-3 min-h-30 space-y-2"><template x-for="n in notifications" :key="n.id"><div x-transition class="p-2.5 rounded-control border text-[12px] flex justify-between" :class="{'bg-accent/10 border-accent/25 text-accent':n.type==='success','bg-raised border-hairline text-ink-muted':n.type==='warning','bg-raised border-hairline-strong text-ink':n.type==='error','bg-panel border-hairline text-ink':n.type==='info'}"><span x-text="n.message"></span><button @click="notifications=notifications.filter(x=>x.id!==n.id)" class="opacity-60 hover:opacity-100">✕</button></div></template><div x-show="notifications.length===0" class="h-20 flex items-center justify-center text-[12px] font-mono text-ink-faint">队列为空</div></div>
</div>`.trim(),
    },
  ]

  const [activePresetId, setActivePresetId] = useState('cart')
  const [currentCode, setCurrentCode] = useState(initialCode || presets[0].code.trim())
  const [copyState, setCopyState] = useState<'idle' | 'done' | 'error'>('idle')
  const [exportState, setExportState] = useState<'idle' | 'done'>('idle')
  const [isFullScreen, setIsFullScreen] = useState(false)
  const [viewportMode, setViewportMode] = useState<'desktop' | 'tablet' | 'mobile'>('desktop')
  const [renderError, setRenderError] = useState<string | null>(null)

  useEffect(() => {
    if (initialCode) {
      setCurrentCode(initialCode)
      setActivePresetId('custom')
      setRenderError(null)
    }
  }, [initialCode])

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(currentCode)
      setCopyState('done')
    } catch {
      setCopyState('error')
    }
    setTimeout(() => setCopyState('idle'), 2000)
  }

  const handleExportHtml = () => {
    const fullHtml = generateStandaloneHtml(currentCode)
    const blob = new Blob([fullHtml], { type: 'text/html;charset=utf-8' })
    const url = URL.createObjectURL(blob)
    const a = document.createElement('a')
    a.href = url
    a.download = `alpine-${activePresetId}-${Date.now()}.html`
    document.body.appendChild(a)
    a.click()
    document.body.removeChild(a)
    URL.revokeObjectURL(url)

    setExportState('done')
    setTimeout(() => setExportState('idle'), 2000)
  }

  const handleSelectPreset = (p: (typeof presets)[number]) => {
    setActivePresetId(p.id)
    setCurrentCode(p.code.trim())
    setRenderError(null)
  }

  const handleReset = () => {
    const p = presets.find((x) => x.id === activePresetId) ?? presets[0]
    setCurrentCode(p.code.trim())
    setRenderError(null)
  }

  const viewportClass = {
    desktop: 'w-full',
    tablet: 'max-w-xl mx-auto',
    mobile: 'max-w-90 mx-auto',
  }[viewportMode]

  const lineCount = currentCode.trim().split('\n').length

  return (
    <div
      className={cn(
        'space-y-6 pb-8',
        isFullScreen && 'fixed inset-0 z-50 bg-canvas p-4 sm:p-6 overflow-auto'
      )}
    >
      <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 pt-2">
        <div className="space-y-2.5">
          <h1 className="font-display text-[32px] sm:text-[40px] font-semibold tracking-[-0.03em] leading-tight text-ink">
            即时实验室
          </h1>
          <p className="text-[14px] leading-relaxed text-ink-muted max-w-[52ch]">
            左边改 HTML 与 Alpine 指令，右边立刻重渲染。每次按键都会重建隔离子树。
          </p>
        </div>
        <div className="flex items-center gap-2">
          <Button variant="outline" size="sm" onClick={handleReset}>
            <RotateCcw className="w-3.5 h-3.5" />
            重置
          </Button>
          <Button variant="outline" size="sm" onClick={handleCopy}>
            {copyState === 'done' ? (
              <Check className="w-3.5 h-3.5 text-accent" />
            ) : copyState === 'error' ? (
              <TriangleAlert className="w-3.5 h-3.5" />
            ) : (
              <Copy className="w-3.5 h-3.5" />
            )}
            {copyState === 'done' ? '已复制' : copyState === 'error' ? '复制失败' : '复制'}
          </Button>
          <Button
            variant="outline"
            size="sm"
            onClick={handleExportHtml}
            title="下载包含所有 CDN 的单文件 HTML"
          >
            {exportState === 'done' ? (
              <Check className="w-3.5 h-3.5 text-accent" />
            ) : (
              <Download className="w-3.5 h-3.5" />
            )}
            <span>{exportState === 'done' ? '已下载' : '导出 HTML'}</span>
          </Button>
          <Button
            variant="ghost"
            size="icon"
            onClick={() => setIsFullScreen(!isFullScreen)}
            aria-label={isFullScreen ? '退出全屏' : '进入全屏'}
          >
            {isFullScreen ? <Minimize2 className="w-4 h-4" /> : <Maximize2 className="w-4 h-4" />}
          </Button>
        </div>
      </div>

      <div className="flex flex-wrap items-center justify-between gap-3 rounded-panel border border-hairline bg-panel p-2.5 shadow-lift">
        <div className="flex flex-wrap items-center gap-1">
          {presets.map((p) => (
            <button
              key={p.id}
              onClick={() => handleSelectPreset(p)}
              className={cn(
                'h-8 px-3 rounded-full text-[12px] font-medium border transition cursor-pointer',
                activePresetId === p.id
                  ? 'bg-accent text-accent-ink border-accent font-semibold'
                  : 'bg-sunken text-ink-subtle border-hairline hover:text-ink hover:border-hairline-strong'
              )}
            >
              {p.name}
            </button>
          ))}
          {activePresetId === 'custom' && (
            <span className="h-8 px-3 inline-flex items-center rounded-full border border-hairline bg-sunken text-[12px] font-mono text-ink-subtle">
              外部推送
            </span>
          )}
        </div>

        <div className="flex items-center gap-1 p-1 rounded-control bg-sunken border border-hairline">
          {(
            [
              ['desktop', Monitor, '桌面'],
              ['tablet', Tablet, '平板'],
              ['mobile', Smartphone, '手机'],
            ] as const
          ).map(([mode, Icon, label]) => (
            <button
              key={mode}
              onClick={() => setViewportMode(mode)}
              aria-label={`预览宽度：${label}`}
              aria-pressed={viewportMode === mode}
              className={cn(
                'w-8 h-8 grid place-items-center rounded-md transition cursor-pointer',
                viewportMode === mode ? 'bg-accent text-accent-ink' : 'text-ink-faint hover:text-ink'
              )}
            >
              <Icon className="w-3.5 h-3.5" />
            </button>
          ))}
        </div>
      </div>

      <div className="grid lg:grid-cols-2 gap-4 sm:gap-5 items-start">
        <section className="rounded-section border border-hairline bg-panel overflow-hidden flex flex-col h-140 shadow-lift">
          <div className="flex items-center justify-between px-4 h-11 border-b border-hairline bg-raised">
            <span className="inline-flex items-center gap-2 font-mono text-[11.5px] text-ink-subtle">
              <Code2 className="w-3.5 h-3.5 text-accent" /> 编辑器
            </span>
            <span className="font-mono text-[11px] text-ink-faint tabular-nums">{lineCount} 行</span>
          </div>
          <div className="flex-1 p-2.5">
            <label className="sr-only" htmlFor="sandbox-editor">
              Alpine 代码编辑器
            </label>
            <textarea
              id="sandbox-editor"
              value={currentCode}
              onChange={(e) => {
                setCurrentCode(e.target.value)
                setRenderError(null)
              }}
              spellCheck={false}
              className="w-full h-full p-3.5 rounded-panel bg-sunken border border-hairline font-mono text-[12.5px] leading-[1.7] text-ink-muted focus:outline-none focus:border-accent/50 resize-none"
              placeholder="在此输入 x-data…"
            />
          </div>
        </section>

        <section className="rounded-section border border-hairline bg-panel overflow-hidden flex flex-col h-140">
          <div className="flex items-center justify-between px-4 h-11 border-b border-hairline bg-raised">
            <span className="inline-flex items-center gap-2 font-mono text-[11.5px] text-ink-subtle">
              <Play className="w-3 h-3 text-accent" /> 预览
            </span>
            <span className="font-mono text-[11px] text-ink-faint">isolated subtree</span>
          </div>
          <div className="flex-1 p-4 sm:p-5 overflow-auto bg-sunken">
            {renderError ? (
              <div className="p-4 rounded-control border border-rose-500/30 bg-rose-500/10 text-rose-300 text-xs space-y-1 font-mono">
                <p className="font-bold flex items-center gap-1.5">
                  <TriangleAlert className="w-3.5 h-3.5" />
                  <span>语法或运行时异常</span>
                </p>
                <p className="text-[11px] opacity-90">{renderError}</p>
              </div>
            ) : currentCode.trim() ? (
              <div className={viewportClass}>
                <AlpineMount
                  html={currentCode}
                  className="w-full"
                  onError={(err) => setRenderError(err)}
                />
              </div>
            ) : (
              <div className="h-full grid place-items-center text-center px-6">
                <div>
                  <p className="text-[13px] text-ink">编辑器是空的</p>
                  <p className="text-[12px] text-ink-subtle mt-1.5">
                    写一个 &lt;div x-data=&quot;{`{ n: 0 }`}&quot;&gt; 开始，或选一个模板。
                  </p>
                </div>
              </div>
            )}
          </div>
        </section>
      </div>
    </div>
  )
}
