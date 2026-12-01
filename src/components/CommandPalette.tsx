import React, { useEffect, useState, useMemo, useRef } from 'react'
import { TabId } from '@/types'
import { Search, Layers, Wand2, Puzzle, FlaskConical, Scale, BookMarked, ArrowRight, CornerDownLeft, Sparkles } from 'lucide-react'
import { cn } from '@/lib/utils'

interface CommandItem {
  id: string
  title: string
  subtitle: string
  category: '导航' | '核心指令' | '魔法属性' | '官方插件' | '架构与速查'
  icon: React.ReactNode
  tab: TabId
  itemId?: string
}

interface CommandPaletteProps {
  open: boolean
  onClose: () => void
  onSelect: (tab: TabId, itemId?: string) => void
}

export const CommandPalette: React.FC<CommandPaletteProps> = ({ open, onClose, onSelect }) => {
  const [query, setQuery] = useState('')
  const [selectedIndex, setSelectedIndex] = useState(0)
  const inputRef = useRef<HTMLInputElement>(null)
  const listRef = useRef<HTMLUListElement>(null)

  const items: CommandItem[] = useMemo(
    () => [
      // 页面级导航
      { id: 'nav-start', title: '开始：极速上手', subtitle: '首屏交互式 Thesis 与声明式快速体验', category: '导航', icon: <Sparkles className="w-3.5 h-3.5 text-accent" />, tab: 'start-here' },
      { id: 'nav-directives', title: '指令全景展台', subtitle: '15 条核心指令隔离运行环境与原理解析', category: '导航', icon: <Layers className="w-3.5 h-3.5 text-accent" />, tab: 'directives' },
      { id: 'nav-magics', title: '魔法属性与全局 API', subtitle: '$store, $dispatch, $watch 等内置超能力', category: '导航', icon: <Wand2 className="w-3.5 h-3.5 text-accent" />, tab: 'magics' },
      { id: 'nav-plugins', title: '官方插件矩阵', subtitle: 'Collapse, Mask, Persist, Resize 等 9 大官方插件', category: '导航', icon: <Puzzle className="w-3.5 h-3.5 text-accent" />, tab: 'plugins' },
      { id: 'nav-sandbox', title: '即时互动实验室', subtitle: '双向实时编辑与微前端隔离渲染容器', category: '导航', icon: <FlaskConical className="w-3.5 h-3.5 text-accent" />, tab: 'sandbox' },
      { id: 'nav-comparison', title: '架构对比与选型指南', subtitle: 'Alpine.js vs React 19 vs Vue 3 核心指标', category: '导航', icon: <Scale className="w-3.5 h-3.5 text-accent" />, tab: 'comparison' },
      { id: 'nav-cheatsheet', title: '中文速查备忘单', subtitle: '修饰符全集、避坑要点与 Monorepo 包矩阵', category: '导航', icon: <BookMarked className="w-3.5 h-3.5 text-accent" />, tab: 'cheatsheet' },

      // 15 指令直达
      { id: 'd-x-data', title: 'x-data', subtitle: '状态声明：定义 Alpine 作用域及响应式对象', category: '核心指令', icon: <Layers className="w-3.5 h-3.5" />, tab: 'directives', itemId: 'x-data' },
      { id: 'd-x-show', title: 'x-show', subtitle: '条件显隐：切换 display 样式控制可见性', category: '核心指令', icon: <Layers className="w-3.5 h-3.5" />, tab: 'directives', itemId: 'x-show' },
      { id: 'd-x-bind', title: 'x-bind / :', subtitle: '属性与 Class 动态绑定', category: '核心指令', icon: <Layers className="w-3.5 h-3.5" />, tab: 'directives', itemId: 'x-bind' },
      { id: 'd-x-on', title: 'x-on / @', subtitle: '事件监听与修饰符串接 (.prevent, .debounce)', category: '核心指令', icon: <Layers className="w-3.5 h-3.5" />, tab: 'directives', itemId: 'x-on' },
      { id: 'd-x-text', title: 'x-text', subtitle: '纯文本安全绑定 (免受 XSS 注入)', category: '核心指令', icon: <Layers className="w-3.5 h-3.5" />, tab: 'directives', itemId: 'x-text' },
      { id: 'd-x-html', title: 'x-html', subtitle: '动态富文本渲染', category: '核心指令', icon: <Layers className="w-3.5 h-3.5" />, tab: 'directives', itemId: 'x-html' },
      { id: 'd-x-model', title: 'x-model', subtitle: '表单输入双向数据流绑定', category: '核心指令', icon: <Layers className="w-3.5 h-3.5" />, tab: 'directives', itemId: 'x-model' },
      { id: 'd-x-for', title: 'x-for', subtitle: '列表循环与 template 键名优化', category: '核心指令', icon: <Layers className="w-3.5 h-3.5" />, tab: 'directives', itemId: 'x-for' },
      { id: 'd-x-transition', title: 'x-transition', subtitle: '细粒度 6 阶段进入/离开 CSS 动效', category: '核心指令', icon: <Layers className="w-3.5 h-3.5" />, tab: 'directives', itemId: 'x-transition' },
      { id: 'd-x-effect', title: 'x-effect', subtitle: '自动依赖追踪与响应式副作用执行', category: '核心指令', icon: <Layers className="w-3.5 h-3.5" />, tab: 'directives', itemId: 'x-effect' },
      { id: 'd-x-ref', title: 'x-ref / $refs', subtitle: '原生 DOM 节点精准引用', category: '核心指令', icon: <Layers className="w-3.5 h-3.5" />, tab: 'directives', itemId: 'x-ref' },
      { id: 'd-x-teleport', title: 'x-teleport', subtitle: 'DOM 跨层级传送 (模态框置顶)', category: '核心指令', icon: <Layers className="w-3.5 h-3.5" />, tab: 'directives', itemId: 'x-teleport' },
      { id: 'd-x-if', title: 'x-if', subtitle: '惰性真实条件挂载/销毁 DOM', category: '核心指令', icon: <Layers className="w-3.5 h-3.5" />, tab: 'directives', itemId: 'x-if' },
      { id: 'd-x-init', title: 'x-init', subtitle: '挂载后生命周期初始化钩子', category: '核心指令', icon: <Layers className="w-3.5 h-3.5" />, tab: 'directives', itemId: 'x-init' },
      { id: 'd-x-cloak', title: 'x-cloak', subtitle: '首屏未编译 DOM 闪烁防护指令', category: '核心指令', icon: <Layers className="w-3.5 h-3.5" />, tab: 'directives', itemId: 'x-cloak' },

      // 6 魔法直达
      { id: 'm-store', title: '$store', subtitle: '跨组件全局集中式状态管理', category: '魔法属性', icon: <Wand2 className="w-3.5 h-3.5" />, tab: 'magics', itemId: 'store' },
      { id: 'm-dispatch', title: '$dispatch', subtitle: '原生 CustomEvent 事件冒泡与跨层派发', category: '魔法属性', icon: <Wand2 className="w-3.5 h-3.5" />, tab: 'magics', itemId: 'dispatch' },
      { id: 'm-watch', title: '$watch', subtitle: '深度监听特定属性变化', category: '魔法属性', icon: <Wand2 className="w-3.5 h-3.5" />, tab: 'magics', itemId: 'watch' },
      { id: 'm-nextTick', title: '$nextTick', subtitle: '等待响应式 DOM 更新队列完成后回调', category: '魔法属性', icon: <Wand2 className="w-3.5 h-3.5" />, tab: 'magics', itemId: 'nextTick' },
      { id: 'm-refs', title: '$refs', subtitle: '访问 x-ref 标记的原生 DOM 元素', category: '魔法属性', icon: <Wand2 className="w-3.5 h-3.5" />, tab: 'magics', itemId: 'refs' },
      { id: 'm-el', title: '$el', subtitle: '获取当前指令所绑定的宿主 DOM 根节点', category: '魔法属性', icon: <Wand2 className="w-3.5 h-3.5" />, tab: 'magics', itemId: 'el' },

      // 8 官方插件直达
      { id: 'p-collapse', title: '@alpinejs/collapse', subtitle: '自动计算高度的丝滑手风琴平滑抽屉', category: '官方插件', icon: <Puzzle className="w-3.5 h-3.5" />, tab: 'plugins', itemId: 'plugin-collapse' },
      { id: 'p-mask', title: '@alpinejs/mask', subtitle: '手机号、卡号、货币金额输入掩码格式化', category: '官方插件', icon: <Puzzle className="w-3.5 h-3.5" />, tab: 'plugins', itemId: 'plugin-mask' },
      { id: 'p-persist', title: '@alpinejs/persist', subtitle: 'localStorage 响应式状态无感自动持久化', category: '官方插件', icon: <Puzzle className="w-3.5 h-3.5" />, tab: 'plugins', itemId: 'plugin-persist' },
      { id: 'p-focus', title: '@alpinejs/focus', subtitle: 'WAI-ARIA 模态框无障碍 Tab 键焦点捕获陷阱', category: '官方插件', icon: <Puzzle className="w-3.5 h-3.5" />, tab: 'plugins', itemId: 'plugin-focus' },
      { id: 'p-morph', title: '@alpinejs/morph', subtitle: '智能增量 DOM 变形 (保留表单焦点与光标)', category: '官方插件', icon: <Puzzle className="w-3.5 h-3.5" />, tab: 'plugins', itemId: 'plugin-morph' },
      { id: 'p-intersect', title: '@alpinejs/intersect', subtitle: '基于 IntersectionObserver 的视口触底加载', category: '官方插件', icon: <Puzzle className="w-3.5 h-3.5" />, tab: 'plugins', itemId: 'plugin-intersect' },
      { id: 'p-anchor', title: '@alpinejs/anchor', subtitle: '基于 Floating UI 的物理浮动吸附定位', category: '官方插件', icon: <Puzzle className="w-3.5 h-3.5" />, tab: 'plugins', itemId: 'plugin-anchor' },
      { id: 'p-sort', title: '@alpinejs/sort', subtitle: '基于 SortableJS 的流畅列表拖拽重排', category: '官方插件', icon: <Puzzle className="w-3.5 h-3.5" />, tab: 'plugins', itemId: 'plugin-sort' },
      { id: 'p-resize', title: '@alpinejs/resize', subtitle: '基于 ResizeObserver 的尺寸与视觉视口监听', category: '官方插件', icon: <Puzzle className="w-3.5 h-3.5" />, tab: 'plugins', itemId: 'plugin-resize' },
    ],
    []
  )

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase()
    if (!q) return items
    return items.filter(
      (item) =>
        item.title.toLowerCase().includes(q) ||
        item.subtitle.toLowerCase().includes(q) ||
        item.category.toLowerCase().includes(q)
    )
  }, [items, query])

  useEffect(() => {
    if (open) {
      setQuery('')
      setSelectedIndex(0)
      setTimeout(() => inputRef.current?.focus(), 50)
    }
  }, [open])

  useEffect(() => {
    setSelectedIndex(0)
  }, [query])

  const handleKeyDown = (e: React.KeyboardEvent) => {
    if (e.key === 'ArrowDown') {
      e.preventDefault()
      setSelectedIndex((prev) => (prev + 1) % Math.max(1, filtered.length))
    } else if (e.key === 'ArrowUp') {
      e.preventDefault()
      setSelectedIndex((prev) => (prev - 1 + filtered.length) % Math.max(1, filtered.length))
    } else if (e.key === 'Enter') {
      e.preventDefault()
      const item = filtered[selectedIndex]
      if (item) {
        onSelect(item.tab, item.itemId)
        onClose()
      }
    } else if (e.key === 'Escape') {
      e.preventDefault()
      onClose()
    }
  }

  // 自动滚动保证选中项可见
  useEffect(() => {
    const list = listRef.current
    if (!list) return
    const activeEl = list.children[selectedIndex] as HTMLElement | undefined
    if (activeEl) {
      activeEl.scrollIntoView({ block: 'nearest' })
    }
  }, [selectedIndex])

  if (!open) return null

  return (
    <div
      className="fixed inset-0 z-50 flex items-start justify-center p-4 sm:p-6 sm:pt-20 bg-canvas/85 backdrop-blur-xl animate-in fade-in-0 duration-150"
      onClick={onClose}
    >
      <div
        className="w-full max-w-xl rounded-panel bg-panel border border-hairline-strong shadow-lift overflow-hidden flex flex-col max-h-[80dvh]"
        onClick={(e) => e.stopPropagation()}
        onKeyDown={handleKeyDown}
      >
        {/* 输入框 */}
        <div className="flex items-center gap-3 px-4 h-12 border-b border-hairline bg-raised">
          <Search className="w-4 h-4 text-ink-subtle shrink-0" />
          <input
            ref={inputRef}
            type="text"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="搜索指令、插件、魔法属性或页面 (↑↓ 移动，Enter 直达)..."
            aria-label="搜索指令、插件或页面"
            className="flex-1 bg-transparent text-[13.5px] text-ink placeholder:text-ink-faint focus:outline-none"
          />
          <kbd className="hidden sm:inline-flex items-center gap-0.5 px-1.5 py-0.5 rounded border border-hairline bg-sunken text-[10px] font-mono text-ink-faint">
            ESC
          </kbd>
        </div>

        {/* 结果列表 */}
        <ul ref={listRef} className="flex-1 overflow-y-auto p-2 space-y-1 divide-y-0 text-left">
          {filtered.length === 0 ? (
            <li className="p-8 text-center text-xs text-ink-subtle grid-faint rounded-control">
              没有找到与 “{query}” 匹配的内容
            </li>
          ) : (
            filtered.map((item, idx) => {
              const isSelected = idx === selectedIndex
              return (
                <li key={item.id}>
                  <button
                    type="button"
                    onClick={() => {
                      onSelect(item.tab, item.itemId)
                      onClose()
                    }}
                    onMouseEnter={() => setSelectedIndex(idx)}
                    className={cn(
                      'w-full flex items-center justify-between p-2.5 rounded-control transition cursor-pointer text-left',
                      isSelected
                        ? 'bg-accent/10 border border-accent/30 text-ink'
                        : 'border border-transparent text-ink-muted hover:bg-raised'
                    )}
                  >
                    <div className="flex items-center gap-3 min-w-0">
                      <span className={cn('shrink-0', isSelected ? 'text-accent' : 'text-ink-subtle')}>
                        {item.icon}
                      </span>
                      <div className="min-w-0">
                        <div className="flex items-center gap-2">
                          <span className={cn('text-[13px] font-semibold tracking-tight', isSelected ? 'text-accent' : 'text-ink')}>
                            {item.title}
                          </span>
                          <span className="px-1.5 py-0.5 rounded bg-sunken border border-hairline text-[10px] font-mono text-ink-faint">
                            {item.category}
                          </span>
                        </div>
                        <p className="text-[11.5px] text-ink-subtle truncate mt-0.5">
                          {item.subtitle}
                        </p>
                      </div>
                    </div>
                    <div className="shrink-0 flex items-center gap-1.5 pl-2 text-ink-faint">
                      {isSelected && <CornerDownLeft className="w-3.5 h-3.5 text-accent" />}
                    </div>
                  </button>
                </li>
              )
            })
          )}
        </ul>

        {/* 底部键盘指引条 */}
        <div className="flex items-center justify-between px-3.5 py-2 border-t border-hairline bg-sunken text-[11px] text-ink-faint font-mono">
          <div className="flex items-center gap-3">
            <span>↑↓ 切换</span>
            <span>Enter 打开</span>
            <span>ESC 关闭</span>
          </div>
          <span>Alpine.js v3.17.6</span>
        </div>
      </div>
    </div>
  )
}
