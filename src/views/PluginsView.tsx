import React, { useState } from 'react'
import { AnimatePresence, motion, useReducedMotion } from 'motion/react'
import { AlpineMount } from '@/components/AlpineMount'
import { CodeBlock } from '@/components/CodeBlock'
import { ArrowUpRight, ChevronDown, Code2 } from 'lucide-react'
import { cn } from '@/lib/utils'

interface PluginsViewProps {
  onOpenInSandbox: (code: string) => void
  initialActiveId?: string
}

export interface PluginItem {
  id: string
  title: string
  syntax: string
  badgeText: string
  badgeVariant: 'accent' | 'neutral'
  description: string
  code: string
  explanation?: { title: string; content: string }[]
}

export const PluginsView: React.FC<PluginsViewProps> = ({ onOpenInSandbox, initialActiveId }) => {
  React.useEffect(() => {
    if (initialActiveId) {
      const el = document.getElementById(initialActiveId)
      if (el) {
        el.scrollIntoView({ behavior: 'smooth', block: 'center' })
      }
    }
  }, [initialActiveId])
  const pluginsData: PluginItem[] = [
    {
      id: 'plugin-collapse',
      title: '手风琴折叠平滑动画',
      syntax: '@alpinejs/collapse (x-collapse)',
      badgeText: '平滑抽屉',
      badgeVariant: 'neutral' as const,
      description: '解决 CSS height: auto 无法进行 transition 平滑过渡的历史顽疾，自动计算高度并赋予丝滑伸缩动画。',
      code: `
<div x-data="{ expanded: false }" class="p-4 rounded-panel bg-sunken border border-hairline space-y-3">
  <button 
    @click="expanded = ! expanded" 
    class="w-full flex items-center justify-between p-3 rounded-control bg-sunken border border-hairline text-xs sm:text-sm font-semibold text-ink hover:text-ink transition cursor-pointer active:scale-95"
  >
    <span class="flex items-center gap-2">
      <span class="w-2 h-2 rounded-full bg-accent"></span>
      <span>点击展开/收起手风琴内容 (x-collapse)</span>
    </span>
    <span class="text-ink-subtle font-mono text-xs" x-text="expanded ? '收起 ▲' : '展开 ▼'"></span>
  </button>

  <div 
    x-show="expanded" 
    x-collapse 
    class="rounded-control bg-sunken border border-hairline p-3.5 text-xs text-ink-muted space-y-2"
  >
    <p class="leading-relaxed">
      🎉 <strong>丝滑高度过渡：</strong>@alpinejs/collapse 会实时计算元素内容的自然尺寸（scrollHeight），在展开与折叠时动态注入毫秒级贝塞尔曲线高度过渡，无论内部文字多长都能保持流畅动效。
    </p>
    <p class="text-ink-subtle leading-relaxed font-mono text-[11px]">
      支持修饰符：<code class="text-accent">x-collapse.duration.500ms</code> 或 <code class="text-accent">x-collapse.min.50px</code> (预留折叠最低高度)。
    </p>
  </div>
</div>`,
      explanation: [
        {
          title: '零繁琐 JS 编码',
          content: '传统手风琴必须手动监听 transitionend 事件并在内联 style 中计算 px，而使用 x-collapse 仅需添加一个指令即可！'
        }
      ]
    },
    {
      id: 'plugin-mask',
      title: '输入框智能掩码格式化',
      syntax: '@alpinejs/mask (x-mask)',
      badgeText: '表单利器',
      badgeVariant: 'accent' as const,
      description: '在用户键入文字时自动对手机号码、信用卡、日期、货币等字段进行实时格式化与校验。',
      code: `
<div x-data="{ phone: '', creditCard: '', date: '', money: '' }" class="p-4 rounded-panel bg-sunken border border-hairline space-y-3">
  <div class="grid grid-cols-1 sm:grid-cols-2 gap-3">
    <div>
      <label class="text-[10px] text-ink-subtle block mb-1 uppercase font-mono">手机号码 (138 0000 0000)</label>
      <input 
        x-model="phone" 
        x-mask="999 9999 9999" 
        placeholder="138 1234 5678" 
        class="w-full px-3 py-1.5 rounded-control bg-sunken border border-hairline-strong text-xs text-ink placeholder:text-ink-faint focus:outline-none focus:border-accent/60 font-mono"
      />
    </div>

    <div>
      <label class="text-[10px] text-ink-subtle block mb-1 uppercase font-mono">信用卡号 (9999-9999-9999-9999)</label>
      <input 
        x-model="creditCard" 
        x-mask="9999-9999-9999-9999" 
        placeholder="6222-0000-0000-0000" 
        class="w-full px-3 py-1.5 rounded-control bg-sunken border border-hairline-strong text-xs text-ink placeholder:text-ink-faint focus:outline-none focus:border-accent/60 font-mono"
      />
    </div>

    <div>
      <label class="text-[10px] text-ink-subtle block mb-1 uppercase font-mono">出生日期 (YYYY-MM-DD)</label>
      <input 
        x-model="date" 
        x-mask="9999-99-99" 
        placeholder="2026-09-02" 
        class="w-full px-3 py-1.5 rounded-control bg-sunken border border-hairline-strong text-xs text-ink placeholder:text-ink-faint focus:outline-none focus:border-accent/60 font-mono"
      />
    </div>

    <div>
      <label class="text-[10px] text-ink-subtle block mb-1 uppercase font-mono">货币金额 ($money)</label>
      <input 
        x-model="money" 
        x-mask:dynamic="$money($input, '.', ',', 2)" 
        placeholder="12,345.67" 
        class="w-full px-3 py-1.5 rounded-control bg-sunken border border-hairline-strong text-xs text-ink placeholder:text-ink-faint focus:outline-none focus:border-accent/60 font-mono"
      />
    </div>
  </div>

  <div class="p-2.5 rounded-control bg-sunken border border-hairline text-[11px] text-ink-subtle font-mono">
    <span>当前表单值：手机[<strong class="text-accent" x-text="phone"></strong>] 卡号[<strong class="text-accent" x-text="creditCard"></strong>] 日期[<strong class="text-ink-muted" x-text="date"></strong>] 金额[<strong class="text-accent" x-text="money"></strong>]</span>
  </div>
</div>`,
      explanation: [
        {
          title: '9 代表数字，a 代表字母，* 代表任意字符',
          content: '语法简洁直观。通过 x-mask 即使复制粘贴外部文本，也会自动剔除无效符号并严格按规则排版。'
        }
      ]
    },
    {
      id: 'plugin-persist',
      title: '本地存储自动持久化',
      syntax: '@alpinejs/persist ($persist)',
      badgeText: '持久存储',
      badgeVariant: 'neutral' as const,
      description: '无需繁琐手动读写 localStorage，只需包裹 $persist()，状态即在页面刷新后永久保持！',
      code: `
<div 
  x-data="{ 
    draftNote: $persist('这是保存在 localStorage 中的草稿内容，刷新页面依然在！').as('user_note_draft')
  }" 
  class="p-4 rounded-panel bg-sunken border border-hairline space-y-3"
>
  <div>
    <label class="text-[10px] text-ink-subtle block mb-1 uppercase font-mono">自动持久化笔记草稿 (刷新页面验证)</label>
    <textarea 
      x-model="draftNote" 
      rows="2"
      class="w-full px-3 py-2 rounded-control bg-sunken border border-hairline-strong text-xs text-ink focus:outline-none focus:border-accent/60 font-mono"
    ></textarea>
  </div>

  <div class="flex items-center justify-between pt-1">
    <span class="text-xs text-ink-subtle">已在 localStorage 键名为 <code class="text-accent font-mono">user_note_draft</code> 自动同步</span>
    <button 
      @click="draftNote = ''; localStorage.removeItem('user_note_draft')" 
      class="px-2.5 py-1 rounded-control text-xs text-ink-subtle hover:text-ink hover:bg-raised cursor-pointer active:scale-95"
    >
      清除存储
    </button>
  </div>
</div>`,
      explanation: [
        {
          title: '支持自定义存储源',
          content: '通过 $persist(value).using(sessionStorage) 可切换为当前会话有效，关闭标签页即销毁。'
        }
      ]
    },
    {
      id: 'plugin-focus',
      title: '焦点捕获与无障碍陷阱',
      syntax: '@alpinejs/focus (x-trap)',
      badgeText: '无障碍利器',
      badgeVariant: 'neutral' as const,
      description: '为模态对话框、侧边栏提供符合 WAI-ARIA 规范的焦点管理。当弹窗打开时，Tab 键只会在弹窗内部循环，按 ESC 自动关闭。',
      code: `
<div x-data="{ isModalOpen: false }" class="p-4 rounded-panel bg-sunken border border-hairline space-y-3">
  <button 
    @click="isModalOpen = true" 
    class="px-3.5 py-1.5 rounded-control text-xs font-semibold bg-accent text-accent-ink hover:bg-accent/85 cursor-pointer shadow-sm active:scale-95"
  >
    打开具有焦点陷阱的无障碍弹窗
  </button>

  <div 
    x-show="isModalOpen" 
    x-trap.noscroll="isModalOpen"
    @keydown.escape="isModalOpen = false"
    class="p-4 rounded-section bg-panel border border-hairline-strong shadow-2xl space-y-3"
    style="display: none;"
  >
    <div class="flex items-center justify-between">
      <h4 class="text-xs font-bold text-ink">Tab 键焦点锁定测试 (Focus Trap)</h4>
      <button @click="isModalOpen = false" class="text-ink-subtle hover:text-ink text-xs">✕ 关闭</button>
    </div>

    <p class="text-xs text-ink-muted leading-relaxed">
      请在此状态下持续按键盘上的 <strong>Tab</strong> 键，焦点将只在下方的 2 个输入框与按钮间循环切换，绝不会溢出到背景页面中！
    </p>

    <div class="space-y-2">
      <input type="text" placeholder="测试输入框 1" class="w-full px-3 py-1.5 rounded-control bg-sunken border border-hairline-strong text-xs text-ink" />
      <input type="text" placeholder="测试输入框 2" class="w-full px-3 py-1.5 rounded-control bg-sunken border border-hairline-strong text-xs text-ink" />
    </div>

    <div class="flex justify-end gap-2 pt-2">
      <button @click="isModalOpen = false" class="px-3 py-1.5 rounded-control text-xs bg-panel text-ink-muted">关闭窗口 (ESC)</button>
      <button @click="alert('操作完成'); isModalOpen = false" class="px-3.5 py-1.5 rounded-control text-xs font-semibold bg-accent text-accent-ink">完成</button>
    </div>
  </div>
</div>`,
      explanation: [
        {
          title: '自动记忆并归还焦点',
          content: '弹窗关闭时，x-trap 会自动将浏览器光标焦点归还给先前触发打开的按钮，完全符合可访问性标准。'
        }
      ]
    },
    {
      id: 'plugin-morph',
      title: '智能无损增量 DOM 变形',
      syntax: '@alpinejs/morph (Alpine.morph)',
      badgeText: '增量DIFF',
      badgeVariant: 'neutral' as const,
      description: '类似于 morphdom，智能比对新旧 HTML 字符串并以最小代价增量更新 DOM，保留正在输入的焦点、光标位置与滚动条。',
      code: `
<div x-data="{ currentStep: 1 }" class="p-4 rounded-panel bg-sunken border border-hairline space-y-3">
  <div class="flex items-center justify-between">
    <span class="text-xs text-ink-subtle">当前视图版本：<strong class="text-accent font-mono" x-text="'Version ' + currentStep"></strong></span>
    <button 
      @click="
        currentStep = currentStep === 1 ? 2 : 1;
        const newHtml = currentStep === 1 
          ? '<div id=\\'morphTarget\\' class=\\'p-3 rounded-control bg-sunken border border-hairline\\'><p class=\\'text-xs text-accent\\'>🌱 状态 A: 保持当前输入内容不被重置！</p><input type=\\'text\\' value=\\'编辑这里的文字后点击Morph按钮试试\\' class=\\'w-full mt-2 px-3 py-1.5 rounded bg-sunken border border-hairline-strong text-xs text-ink\\' /></div>'
          : '<div id=\\'morphTarget\\' class=\\'p-3 rounded-control bg-panel border border-accent/40\\'><p class=\\'text-xs text-accent\\'>🚀 状态 B: 样式与外层结构全部变形，但输入框焦点与文字完整保留！</p><input type=\\'text\\' value=\\'编辑这里的文字后点击Morph按钮试试\\' class=\\'w-full mt-2 px-3 py-1.5 rounded bg-sunken border border-hairline-strong text-xs text-ink\\' /></div>';
        Alpine.morph($refs.box, newHtml);
      " 
      class="px-3.5 py-1.5 rounded-control text-xs font-semibold bg-accent text-accent-ink hover:bg-accent/85 cursor-pointer active:scale-95"
    >
      执行 Alpine.morph 增量对比更新
    </button>
  </div>

  <div x-ref="box">
    <div id="morphTarget" class="p-3 rounded-control bg-sunken border border-hairline">
      <p class="text-xs text-accent">🌱 状态 A: 保持当前输入内容不被重置！</p>
      <input type="text" value="编辑这里的文字后点击Morph按钮试试" class="w-full mt-2 px-3 py-1.5 rounded bg-sunken border border-hairline-strong text-xs text-ink" />
    </div>
  </div>
</div>`,
      explanation: [
        {
          title: '服务端渲染 (HTMX / Livewire) 的核心基石',
          content: '从后端请求一段新 HTML 时，使用 Alpine.morph 可以在不引起页面重绘卡顿的前提下将新内容平滑合并进当前页面。'
        }
      ]
    },
    {
      id: 'plugin-intersect',
      title: '视口交叉与动态懒加载',
      syntax: '@alpinejs/intersect (x-intersect)',
      badgeText: '视口监测',
      badgeVariant: 'accent' as const,
      description: '基于 IntersectionObserver，在元素进入屏幕可视区域时自动触发动画或拉取分页数据。',
      code: `
<div x-data="{ itemsLoaded: 3 }" class="p-4 rounded-panel bg-sunken border border-hairline space-y-3">
  <div class="flex items-center justify-between text-xs text-ink-subtle">
    <span>模拟无限滚动加载列表</span>
    <span class="font-mono text-accent" x-text="'当前共加载: ' + itemsLoaded + ' 条'"></span>
  </div>

  <div class="max-h-44 overflow-y-auto rounded-control border border-hairline p-2 space-y-1.5 bg-sunken">
    <template x-for="i in itemsLoaded" :key="i">
      <div class="p-2.5 rounded-control bg-sunken border border-hairline text-xs text-ink flex items-center justify-between">
        <span x-text="'动态数据卡片 #' + i"></span>
        <span class="text-[10px] text-accent font-mono">Loaded by Intersect</span>
      </div>
    </template>

    <!-- 触底检测桩 -->
    <div 
      x-intersect.threshold.50="if (itemsLoaded < 10) itemsLoaded += 2" 
      class="p-2 text-center text-xs text-ink-faint font-mono"
    >
      <span x-text="itemsLoaded >= 10 ? '已加载全部数据 (上限10条)' : '⬇ 滚动触底将自动加 2 条 (x-intersect)'"></span>
    </div>
  </div>
</div>`,
      explanation: [
        {
          title: '修饰符控制灵敏度',
          content: 'x-intersect.once (仅触发一次), x-intersect.margin.200px (提前200px预加载), x-intersect.half (露出50%时触发)。'
        }
      ]
    },
    {
      id: 'plugin-anchor',
      title: '浮动元素吸附定位',
      syntax: '@alpinejs/anchor (x-anchor)',
      badgeText: '吸附定位',
      badgeVariant: 'neutral' as const,
      description: '为下拉菜单、气泡提示 (Tooltip)、弹出框提供丝滑的物理锚点吸附定位，自动计算视口翻转与对齐。',
      code: `
<div x-data="{ showTip: false }" class="p-4 rounded-panel bg-sunken border border-hairline space-y-4">
  <div class="flex items-center justify-center p-6 bg-sunken rounded-control border border-hairline">
    <button 
      x-ref="anchorBtn"
      @click="showTip = ! showTip" 
      class="px-4 py-2 rounded-control text-xs font-semibold bg-accent hover:bg-accent/85 text-accent-ink transition active:scale-95 cursor-pointer"
    >
      点击吸附锚点目标按钮 (x-ref='anchorBtn')
    </button>
  </div>

  <div 
    x-show="showTip" 
    x-anchor.bottom="$refs.anchorBtn"
    @click.outside="showTip = false"
    class="rounded-panel bg-panel border border-hairline-strong shadow-2xl p-3 text-xs text-ink space-y-1 z-50 max-w-xs"
    style="display: none;"
  >
    <div class="font-bold text-accent flex items-center gap-1">
      <span>⚓ 吸附定位就绪 (x-anchor)</span>
    </div>
    <p class="text-ink-subtle text-[11px] leading-relaxed">
      使用 x-anchor.bottom，气泡面板会自动牢牢锚定在目标按钮的正下方，即便窗口缩放或滚动也能精准对齐！
    </p>
  </div>
</div>`,
      explanation: [
        {
          title: '解决复杂的 CSS 定位计算',
          content: '传统 Tooltip 和 Popover 需要手动计算坐标与滚动偏移量，而 x-anchor 自动处理所有物理吸附与边缘翻转。'
        }
      ]
    },
    {
      id: 'plugin-sort',
      title: '原生拖拽重排',
      syntax: '@alpinejs/sort (x-sort)',
      badgeText: '拖拽重排',
      badgeVariant: 'neutral' as const,
      description: '为列表赋予原生拖拽排序能力，支持拖拽把手（handles）、群组拖拽与排序变更持久化。',
      code: `
<div x-data="{ 
  items: ['1. 状态声明 (x-data)', '2. 双向绑定 (x-model)', '3. 事件监听 (@click)', '4. 动效过渡 (x-transition)'] 
}" class="p-4 rounded-panel bg-sunken border border-hairline space-y-3">
  <div class="flex items-center justify-between text-xs text-ink-subtle">
    <span>按住卡片并上下拖动以重新排序列表：</span>
    <span class="text-accent font-mono text-[10px]">x-sort 拖拽引擎已激活</span>
  </div>

  <div x-sort class="space-y-1.5">
    <template x-for="item in items" :key="item">
      <div x-sort:item="item" class="p-2.5 rounded-control bg-sunken border border-hairline text-xs text-ink flex items-center justify-between cursor-grab active:cursor-grabbing hover:border-hairline-strong transition">
        <span x-text="item"></span>
        <span class="text-ink-faint font-mono text-xs select-none">⠿ 拖拽</span>
      </div>
    </template>
  </div>
</div>`,
      explanation: [
        {
          title: '开箱即用',
          content: '只需在父容器添加 x-sort，在子项添加 x-sort:item，即可无缝支持鼠标与触屏的顺畅拖拽交互。'
        }
      ]
    },
    {
      id: 'plugin-resize',
      title: '尺寸变化与视觉视口监听',
      syntax: '@alpinejs/resize (x-resize)',
      badgeText: '尺寸观测',
      badgeVariant: 'neutral' as const,
      description: '对 ResizeObserver 的轻量封装：元素尺寸变化时执行表达式，并注入 $width 与 $height 两个魔法属性。',
      code: `
<div x-data="{ width: 0, height: 0 }" x-resize="width = $width; height = $height" class="p-4 rounded-panel bg-sunken border border-hairline space-y-3">
  <p class="text-xs text-ink-muted leading-relaxed">拖拽浏览器窗口或改变下面这块区域的宽度，数值会实时刷新（x-resize）：</p>

  <div class="flex flex-wrap items-center gap-2 font-mono text-[11px]">
    <span class="px-2.5 py-1 rounded-full border border-hairline bg-panel text-ink tabular-nums" x-text="'$width  ' + width + ' px'"></span>
    <span class="px-2.5 py-1 rounded-full border border-hairline bg-panel text-ink tabular-nums" x-text="'$height ' + height + ' px'"></span>
  </div>

  <p class="text-[11px] text-ink-subtle leading-relaxed font-mono">
    修饰符：<code class="text-accent">x-resize.document</code> 观测整个文档；<code class="text-accent">x-resize.viewport</code> 跟踪 window.visualViewport。
  </p>
</div>`,
      explanation: [
        {
          title: '3.17.4 新增 .viewport 修饰符',
          content: '视觉视口（visual viewport）是屏幕上当前可见的那部分页面。移动端在浏览器工具栏收展或软键盘弹出时，它会独立于文档发生变化；.viewport 让 x-resize 直接跟踪这些变化，浏览器不支持 window.visualViewport 时会自动回退为观测文档。'
        }
      ]
    }
  ]

  return (
    <div className="space-y-8 pb-8">
      <div className="space-y-3 pt-2">
        <h1 className="font-display text-[32px] sm:text-[40px] font-semibold tracking-[-0.03em] leading-tight text-ink text-balance">
          9 个官方插件
        </h1>
        <p className="text-[14px] leading-relaxed text-ink-muted max-w-[58ch]">
          全部来自 Alpine 官方 monorepo，已在本页运行时激活，开箱即用。
        </p>
      </div>

      {/* 非对称网格：9 个插件 = 9 格，每行跨列之和恰为 12，不留空格 */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-4">
        {pluginsData.map((item, i) => (
          <PluginTile
            key={item.id}
            item={item}
            span={TILE_SPAN[item.id] ?? 'lg:col-span-4'}
            texture={TILE_TEXTURE[item.id]}
            feature={item.id === 'plugin-mask'}
            delay={i * 0.04}
            onOpenInSandbox={onOpenInSandbox}
          />
        ))}
      </div>
    </div>
  )
}

/* 9 个插件 -> 9 格。跨列之和每行均为 12，中间不留空格。 */
const TILE_SPAN: Record<string, string> = {
  'plugin-mask': 'lg:col-span-12',
  'plugin-collapse': 'lg:col-span-5',
  'plugin-persist': 'lg:col-span-3',
  'plugin-focus': 'lg:col-span-4',
  'plugin-morph': 'lg:col-span-8',
  'plugin-intersect': 'lg:col-span-4',
  'plugin-anchor': 'lg:col-span-5',
  'plugin-sort': 'lg:col-span-7',
  'plugin-resize': 'lg:col-span-12',
}

/* 三格给出真实测绘底纹变化（斜线剖面与经纬网格） */
const TILE_TEXTURE: Record<string, string> = {
  'plugin-mask': 'contour-stripes',
  'plugin-morph': 'grid-faint',
  'plugin-sort': 'contour-stripes',
}

interface TileProps {
  item: PluginItem
  span: string
  texture?: string
  feature?: boolean
  delay: number
  onOpenInSandbox: (code: string) => void
}

const PluginTile: React.FC<TileProps> = ({ item, span, texture, feature, delay, onOpenInSandbox }) => {
  const [showCode, setShowCode] = useState(false)
  const reduce = useReducedMotion()

  return (
    <motion.section
      id={item.id}
      initial={reduce ? false : { opacity: 0, y: 14 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.15 }}
      transition={{ duration: 0.45, delay, ease: [0.16, 1, 0.3, 1] }}
      className={cn('rounded-section border border-hairline bg-panel overflow-hidden flex flex-col shadow-lift', span)}
    >
      <div className={cn('p-4 sm:p-5 flex flex-col gap-3 flex-1', texture, feature && 'sm:bg-transparent!')}>
        <div className="flex flex-wrap items-center gap-2">
          <code className="px-2 py-0.5 rounded-full border border-accent/25 bg-accent/10 text-accent font-mono text-[11px] font-semibold">
            {item.syntax}
          </code>
          <h2 className="font-display text-[15px] font-semibold tracking-tight text-ink">{item.title}</h2>
        </div>
        <p className="text-[12.5px] leading-relaxed text-ink-subtle max-w-[66ch]">{item.description}</p>

        <div
          className={cn(
            'rounded-panel border border-hairline bg-sunken p-3 sm:p-4 relative',
            feature && 'sm:p-5'
          )}
        >
          <span className="absolute right-3 top-2.5 font-mono text-[9.5px] uppercase tracking-[0.16em] text-ink-faint select-none">
            live
          </span>
          <AlpineMount html={item.code.trim()} className="w-full" />
        </div>

        {feature && item.explanation?.[0] && (
          <div className="margin-note mt-1">
            <span className="font-semibold text-ink text-[13px]">{item.explanation[0].title}</span>
            <p className="text-[12.5px] leading-relaxed text-ink-subtle mt-0.5">
              {item.explanation[0].content}
            </p>
          </div>
        )}
      </div>

      <div className="flex flex-wrap items-center justify-between gap-2 px-4 sm:px-5 py-3 border-t border-hairline bg-raised">
        <button
          onClick={() => setShowCode((v) => !v)}
          aria-expanded={showCode}
          className="inline-flex items-center gap-1.5 h-8 px-2.5 rounded-control text-[12px] font-medium text-ink-subtle hover:text-ink transition cursor-pointer"
        >
          <Code2 className="w-3.5 h-3.5" />
          {showCode ? '收起源码' : '查看源码'}
          <ChevronDown className={cn('w-3.5 h-3.5 transition-transform', showCode && 'rotate-180')} />
        </button>
        <button
          onClick={() => onOpenInSandbox(item.code.trim())}
          className="inline-flex items-center gap-1.5 h-8 px-3 rounded-control border border-hairline-strong bg-panel text-[12px] font-medium text-ink-muted hover:text-ink transition cursor-pointer active:translate-y-px"
        >
          在实验室打开 <ArrowUpRight className="w-3.5 h-3.5" />
        </button>
      </div>

      <AnimatePresence initial={false}>
        {showCode && (
          <motion.div
            initial={reduce ? false : { height: 0, opacity: 0 }}
            animate={{ height: 'auto', opacity: 1 }}
            exit={reduce ? undefined : { height: 0, opacity: 0 }}
            transition={{ duration: 0.26, ease: [0.16, 1, 0.3, 1] }}
            className="overflow-hidden"
          >
            <div className="p-4 sm:p-5 border-t border-hairline">
              <CodeBlock code={item.code.trim()} title={`${item.id}.html`} />
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.section>
  )
}
