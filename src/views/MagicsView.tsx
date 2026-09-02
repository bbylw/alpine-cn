import React, { useState } from 'react'
import { AnimatePresence, motion, useReducedMotion } from 'motion/react'
import { AlpineMount } from '@/components/AlpineMount'
import { CodeBlock } from '@/components/CodeBlock'
import { Badge } from '@/components/ui/badge'
import { ArrowUpRight, ChevronDown, Globe } from 'lucide-react'
import { cn } from '@/lib/utils'

interface MagicsViewProps {
  onOpenInSandbox: (code: string) => void
  initialActiveId?: string
}

const GLOBAL_APIS = [
  { code: 'Alpine.data(name, fn)', desc: '把组件逻辑抽成可复用的 JS 模块，便于测试与拆分。' },
  { code: 'Alpine.store(name, obj)', desc: '全应用共享的响应式状态，不需要额外引入状态库。' },
  { code: 'Alpine.bind(name, dir)', desc: '把一组指令打包命名，之后用 x-bind 一次性复用。' },
]

export const MagicsView: React.FC<MagicsViewProps> = ({ onOpenInSandbox, initialActiveId }) => {
  const magicsData = [
    {
      id: 'magic-store',
      title: '全局状态管理',
      syntax: '$store',
      badgeText: '全局状态',
      badgeVariant: 'accent' as const,
      description: '访问 Alpine.store 全局注册的状态中心，轻松实现多组件间跨层级响应式通信。',
      code: `
<div class="space-y-3">
  <div x-data class="p-4 rounded-panel bg-sunken border border-hairline flex flex-col sm:flex-row items-center justify-between gap-3">
    <div>
      <span class="text-[10px] text-ink-subtle uppercase tracking-wider block font-mono">全局 Store (app.counter)</span>
      <span class="text-2xl font-bold text-accent font-mono" x-text="$store.app.counter"></span>
    </div>

    <div class="flex items-center gap-2">
      <button 
        @click="$store.app.increment()" 
        class="px-3.5 py-1.5 rounded-control text-xs font-semibold bg-accent text-accent-ink hover:bg-accent/85 cursor-pointer shadow-sm active:scale-95"
      >
        触发 $store.app.increment()
      </button>

      <button 
        @click="$store.app.notify('全局通知：由独立组件派发！', 'success')" 
        class="px-3 py-1.5 rounded-control text-xs font-medium bg-panel hover:bg-raised text-ink border border-hairline-strong cursor-pointer active:scale-95"
      >
        发射全局 Toast
      </button>
    </div>
  </div>

  <!-- 接收全局通知的独立渲染列表 -->
  <div x-data class="space-y-1.5">
    <template x-for="notif in $store.app.notifications" :key="notif.id">
      <div 
        x-transition
        class="p-2.5 rounded-control bg-accent/10 border border-accent/30 text-accent text-xs flex items-center justify-between"
      >
        <span x-text="notif.text"></span>
        <span class="text-[10px] text-accent font-mono">3秒后自动淡出</span>
      </div>
    </template>
  </div>
</div>`,
      explanation: [
        {
          title: '无需 Props 逐级透传',
          content: '不同于常规框架繁琐的状态上提与上下文穿透，任意位置的组件都可以随时通过 $store.storeName 读取或修改全局状态。'
        }
      ]
    },
    {
      id: 'magic-dispatch',
      title: '自定义事件广播',
      syntax: '$dispatch',
      badgeText: '事件总线',
      badgeVariant: 'neutral' as const,
      category: 'event',
      description: '快捷派发原生浏览器 CustomEvent，可携带自定义 detail 负载，轻松实现子父组件或跨DOM通信。',
      code: `
<div 
  x-data="{ message: '等待子组件事件派发...' }" 
  @custom-ping.window="message = '✓ 监听到全局事件: ' + $event.detail.payload + ' (' + new Date().toLocaleTimeString() + ')'"
  class="p-4 rounded-panel bg-sunken border border-hairline space-y-3"
>
  <div class="flex items-center justify-between">
    <span class="text-xs font-mono text-accent font-semibold" x-text="message"></span>
    <button 
      @click="$dispatch('custom-ping', { payload: 'Hello from $dispatch!' })" 
      class="px-3 py-1.5 rounded-control text-xs font-semibold bg-panel hover:bg-raised text-ink border border-hairline-strong transition cursor-pointer active:scale-95"
    >
      广播 custom-ping 事件
    </button>
  </div>
</div>`,
      explanation: [
        {
          title: '基于原生 CustomEvent 协议',
          content: '$dispatch 完全构建在浏览器标准 CustomEvent 之上，甚至可以与宿主 React、Vue 或第三方原生代码直接通信！'
        }
      ]
    },
    {
      id: 'magic-watch',
      title: '属性深度监听',
      syntax: '$watch',
      badgeText: '响应侦听',
      badgeVariant: 'neutral' as const,
      description: '对特定响应式属性进行值变更监听，捕获新值 (newValue) 与旧值 (oldValue)。',
      code: `
<div 
  x-data="{ query: '', history: [] }" 
  x-init="
    $watch('query', (value, oldValue) => {
      history.unshift('变更: ' + (oldValue || '空') + ' ➔ ' + (value || '空'));
      if (history.length > 5) history.pop();
    })
  "
  class="p-4 rounded-panel bg-sunken border border-hairline space-y-3"
>
  <div>
    <label class="text-[10px] text-ink-subtle uppercase font-mono block">搜索框输入侦听</label>
    <input 
      type="text" 
      x-model="query" 
      placeholder="键入任意文本观察 $watch 回调..." 
      class="w-full mt-1 px-3 py-1.5 rounded-control bg-sunken border border-hairline-strong text-xs text-ink focus:border-accent/60"
    >
  </div>

  <div class="p-2.5 rounded-control bg-sunken border border-hairline space-y-1">
    <span class="text-[10px] text-ink-subtle uppercase font-mono block">监听历史 ($watch)</span>
    <template x-for="(entry, index) in history" :key="index">
      <div class="text-[11px] font-mono text-ink-muted" x-text="entry"></div>
    </template>
    <div x-show="history.length === 0" class="text-xs text-ink-faint">尚无变更记录</div>
  </div>
</div>`,
      explanation: [
        {
          title: '深度侦听支持',
          content: '支持嵌套属性路径监听，如 $watch(\'user.profile.name\', fn) 以及对象深层变化。'
        }
      ]
    },
    {
      id: 'magic-nextTick',
      title: 'DOM 更新微任务',
      syntax: '$nextTick',
      badgeText: '异步调度',
      badgeVariant: 'neutral' as const,
      description: '等待 Alpine 完成本次响应式数据变更引起的全部 DOM 重新计算与渲染后执行代码。',
      code: `
<div 
  x-data="{ count: 1, domText: '' }" 
  class="p-4 rounded-panel bg-sunken border border-hairline space-y-3"
>
  <div class="flex items-center justify-between">
    <span x-ref="numberBox" x-text="'当前数值: ' + count" class="text-xs sm:text-sm font-bold text-ink font-mono"></span>
    <button 
      @click="
        count++;
        $nextTick(() => {
          domText = '在 $nextTick 中读取原生 innerText: ' + $refs.numberBox.innerText;
        });
      " 
      class="px-3 py-1.5 rounded-control text-xs font-semibold bg-panel hover:bg-raised text-ink border border-hairline-strong transition cursor-pointer active:scale-95"
    >
      累加并捕获更新后的 DOM
    </button>
  </div>

  <div class="p-2.5 rounded-control bg-sunken border border-hairline font-mono text-xs text-accent">
    <span x-text="domText || '点击上方按钮在微任务完成后精准读取物理 DOM 内容...'"></span>
  </div>
</div>`,
      explanation: [
        {
          title: '精准解决 DOM 异步滞后',
          content: '数据更新后若立即读取 DOM 属性（如 offsetWidth、scrollHeight），往往拿到的是旧数据。使用 $nextTick 能确保获取渲染后的最新布局。'
        }
      ]
    },
    {
      id: 'magic-id',
      title: '唯一标识符生成',
      syntax: '$id',
      badgeText: '无障碍利器',
      badgeVariant: 'neutral' as const,
      description: '为输入框与标签、表单与描述文本自动生成隔离且唯一的上下文 ID，是构建高标准无障碍 (a11y) 组件的杀手锏。',
      code: `
<div x-data class="p-4 rounded-panel bg-sunken border border-hairline space-y-3">
  <div x-id="['text-field']" class="space-y-1.5">
    <label :for="$id('text-field')" class="text-xs font-medium text-ink-muted block">
      动态无障碍绑定标签 (:for)
    </label>
    <input 
      :id="$id('text-field')" 
      type="text" 
      placeholder="查看元素生成的唯一 DOM ID..." 
      class="w-full px-3 py-1.5 rounded-control bg-sunken border border-hairline-strong text-xs text-ink"
    >
    <div class="text-[11px] text-ink-subtle font-mono" x-text="'生成的唯一 ID: ' + $id('text-field')"></div>
  </div>
</div>`,
      explanation: [
        {
          title: '解决多实例组件 ID 冲突',
          content: '在单个页面中重复复用多个表单组件实例时，使用 $id 可以保证每个实例内的 label 与 input 正确绑定，杜绝全局 ID 冲突。'
        }
      ]
    },
    {
      id: 'magic-refs',
      title: '引用与原生节点',
      syntax: '$refs / $el / $root / $data',
      badgeText: '节点探查',
      badgeVariant: 'neutral' as const,
      description: '$el 返回当前指令所在元素；$root 返回最近的 x-data 根元素；$data 返回当前组件的所有数据对象。',
      code: `
<div x-data="{ role: '探索者', power: 99 }" class="p-4 rounded-panel bg-sunken border border-hairline space-y-3">
  <div class="flex flex-wrap gap-2">
    <button 
      @click="alert('当前触发元素 tagName: ' + $el.tagName)" 
      class="px-3 py-1.5 rounded-control text-xs font-medium bg-panel text-ink-muted hover:text-ink border border-hairline-strong cursor-pointer active:scale-95"
    >
      探查 $el (当前元素)
    </button>

    <button 
      @click="alert('组件根节点 Class: ' + $root.className)" 
      class="px-3 py-1.5 rounded-control text-xs font-medium bg-panel text-ink-muted hover:text-ink border border-hairline-strong cursor-pointer active:scale-95"
    >
      探查 $root (组件根)
    </button>

    <button 
      @click="alert('当前组件完整数据: ' + JSON.stringify($data))" 
      class="px-3 py-1.5 rounded-control text-xs font-medium bg-accent/10 text-accent border border-accent/30 hover:bg-accent/85/30 cursor-pointer active:scale-95"
    >
      输出 $data 对象
    </button>
  </div>
</div>`,
      explanation: [
        {
          title: '排查调试利器',
          content: '$data 能够让你在不依赖任何外部扩展插件的情况下，随时将组件内部全部状态导出或记录。'
        }
      ]
    }
  ]

  const resolveInitialId = () => {
    if (!initialActiveId) return magicsData[0].id
    const match = magicsData.find(
      (m) => m.id === initialActiveId || m.id === `magic-${initialActiveId}`
    )
    return match ? match.id : magicsData[0].id
  }

  const [openId, setOpenId] = useState<string | null>(resolveInitialId)

  React.useEffect(() => {
    if (initialActiveId) {
      const match = magicsData.find(
        (m) => m.id === initialActiveId || m.id === `magic-${initialActiveId}`
      )
      if (match) setOpenId(match.id)
    }
  }, [initialActiveId])

  const reduce = useReducedMotion()

  return (
    <div className="space-y-10 max-w-250 mx-auto pb-8">
      <div className="space-y-3 pt-2">
        <h1 className="font-display text-[32px] sm:text-[40px] font-semibold tracking-[-0.03em] leading-tight text-ink text-balance">
          6 组魔法属性
        </h1>
        <p className="text-[14px] leading-relaxed text-ink-muted max-w-[58ch]">
          以 <code className="px-1.5 py-0.5 rounded-[5px] bg-sunken border border-hairline text-accent font-mono text-[12px]">$</code>{' '}
          开头的内置能力，负责通信、DOM 探查与全局状态。点开任意一条即可运行。
        </p>
      </div>

      {/* 三个顶级 API：精密定义表，带轻量经纬微网格 */}
      <section className="rounded-section border border-hairline bg-panel p-5 sm:p-6 shadow-lift grid-faint">
        <h2 className="font-display text-[15px] font-semibold tracking-tight text-ink flex items-center gap-2">
          <Globe className="w-4 h-4 text-accent" /> 三个顶级全局 API
        </h2>
        <dl className="mt-4 divide-y divide-hairline">
          {GLOBAL_APIS.map((api) => (
            <div
              key={api.code}
              className="flex flex-col sm:flex-row sm:items-baseline gap-1 sm:gap-6 py-3.5 first:pt-0 last:pb-0"
            >
              <dt className="font-mono text-[12.5px] text-accent font-semibold sm:min-w-56">
                {api.code}
              </dt>
              <dd className="text-[12.5px] leading-relaxed text-ink-subtle">{api.desc}</dd>
            </div>
          ))}
        </dl>
      </section>

      {/* 可展开条目：纵向节奏，与指令页的双栏、插件页的网格互不重样 */}
      <section className="border-t border-hairline">
        {magicsData.map((item) => {
          const open = openId === item.id
          return (
            <div key={item.id} className="border-b border-hairline">
              <button
                onClick={() => setOpenId(open ? null : item.id)}
                aria-expanded={open}
                className="w-full flex items-start gap-4 py-4.5 text-left cursor-pointer group"
              >
                <code
                  className={cn(
                    'shrink-0 mt-0.5 px-2.5 py-0.5 rounded-full border font-mono text-[12px] font-semibold transition-colors',
                    open
                      ? 'border-accent/40 bg-accent/10 text-accent'
                      : 'border-hairline bg-raised text-ink-subtle group-hover:text-ink'
                  )}
                >
                  {item.syntax}
                </code>
                <span className="min-w-0 flex-1">
                  <span className="block font-display text-[15.5px] font-semibold tracking-tight text-ink">
                    {item.title}
                  </span>
                  <span className="block text-[13px] leading-relaxed text-ink-subtle mt-1 max-w-[64ch]">
                    {item.description}
                  </span>
                </span>
                <ChevronDown
                  className={cn(
                    'w-4 h-4 shrink-0 mt-1.5 text-ink-faint transition-transform duration-200',
                    open && 'rotate-180 text-accent'
                  )}
                />
              </button>

              <AnimatePresence initial={false}>
                {open && (
                  <motion.div
                    initial={reduce ? false : { height: 0, opacity: 0 }}
                    animate={{ height: 'auto', opacity: 1 }}
                    exit={reduce ? undefined : { height: 0, opacity: 0 }}
                    transition={{ duration: 0.28, ease: [0.16, 1, 0.3, 1] }}
                    className="overflow-hidden"
                  >
                    <div className="pb-5 space-y-3">
                      <div className="rounded-panel border border-hairline bg-sunken p-4 relative">
                        <span className="absolute right-3 top-2.5 font-mono text-[9.5px] uppercase tracking-[0.16em] text-ink-faint select-none">
                          live
                        </span>
                        <AlpineMount html={item.code.trim()} className="w-full" />
                      </div>
                      <div className="flex flex-wrap items-center justify-between gap-3">
                        <Badge variant={open ? 'accent' : 'neutral'}>{item.badgeText}</Badge>
                        <button
                          onClick={() => onOpenInSandbox(item.code.trim())}
                          className="inline-flex items-center gap-1.5 h-8 px-3 rounded-control border border-hairline-strong bg-raised text-[12px] font-medium text-ink-muted hover:text-ink transition cursor-pointer active:translate-y-px"
                        >
                          在实验室打开 <ArrowUpRight className="w-3.5 h-3.5" />
                        </button>
                      </div>
                      {item.explanation?.map((e) => (
                        <div key={e.title} className="margin-note my-1">
                          <span className="font-semibold text-ink text-[13px]">{e.title}</span>
                          <p className="text-[12.5px] leading-relaxed text-ink-subtle mt-0.5">{e.content}</p>
                        </div>
                      ))}
                      <CodeBlock code={item.code.trim()} title={`${item.syntax}.html`} />
                    </div>
                  </motion.div>
                )}
              </AnimatePresence>
            </div>
          )
        })}
      </section>
    </div>
  )
}
