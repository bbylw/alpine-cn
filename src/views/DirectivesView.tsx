import React, { useMemo, useState } from 'react'
import { motion, useReducedMotion } from 'motion/react'
import { InteractiveDemoCard } from '@/components/InteractiveDemoCard'
import { Search } from 'lucide-react'
import { cn } from '@/lib/utils'

interface DirectivesViewProps {
  onOpenInSandbox: (code: string) => void
  initialActiveId?: string
}

export const DirectivesView: React.FC<DirectivesViewProps> = ({ onOpenInSandbox, initialActiveId }) => {
  const [searchQuery, setSearchQuery] = useState('')
  const [selectedCategory, setSelectedCategory] = useState<string>('all')
  const [activeId, setActiveId] = useState(initialActiveId || 'x-data')

  React.useEffect(() => {
    if (initialActiveId) {
      setActiveId(initialActiveId)
    }
  }, [initialActiveId])

  const directivesData = [
    {
      id: 'x-data',
      title: '状态声明',
      syntax: 'x-data',
      badgeText: '核心驱动',
      badgeVariant: 'accent' as const,
      category: 'core',
      description: '声明一个新的 Alpine 组件作用域及其内部响应式数据对象。',
      code: `
<div x-data="{ open: true, user: '极客开发者', role: 'Full Stack Engineer' }" class="p-4 rounded-panel bg-sunken border border-hairline space-y-3">
  <div class="flex items-center justify-between">
    <div>
      <span class="text-[10px] text-ink-subtle uppercase tracking-wider block font-mono">用户身份</span>
      <span class="text-sm sm:text-base font-bold text-accent font-mono" x-text="user + ' (' + role + ')'"></span>
    </div>
    <button 
      @click="user = user === '极客开发者' ? 'Alpine 架构师' : '极客开发者'" 
      class="px-3 py-1.5 rounded-control text-xs font-medium bg-panel hover:bg-raised text-ink border border-hairline-strong transition cursor-pointer active:scale-95"
    >
      切换职位
    </button>
  </div>
</div>`,
      explanation: [
        {
          title: '嵌套作用域',
          content: '子元素可以访问父级 x-data 中的数据，如果同名则优先使用就近原则。'
        },
        {
          title: '支持纯函数抽离',
          content: 'x-data 可以指向全局注册的 Alpine.data("name", () => ({}))，保持 HTML 干净整洁。'
        }
      ],
      tips: ['所有使用其他 Alpine 指令的元素，其自身或其祖先节点中必须有 x-data。']
    },
    {
      id: 'x-show',
      title: '条件显隐',
      syntax: 'x-show',
      badgeText: 'DOM控制',
      badgeVariant: 'accent' as const,
      category: 'core',
      description: '依据表达式的真假状态，通过切换 CSS 的 display 属性控制元素显隐。',
      code: `
<div x-data="{ visible: true }" class="p-4 rounded-panel bg-sunken border border-hairline space-y-3">
  <div class="flex items-center justify-between">
    <span class="text-xs text-ink-subtle">状态：<strong class="text-ink font-mono" x-text="visible ? '显示中' : '已隐藏'"></strong></span>
    <button 
      @click="visible = ! visible" 
      class="px-3 py-1.5 rounded-control text-xs font-semibold bg-panel hover:bg-raised text-ink border border-hairline-strong transition cursor-pointer active:scale-95"
    >
      切换显隐状态
    </button>
  </div>

  <div 
    x-show="visible" 
    x-transition
    class="p-3.5 rounded-control bg-accent/10 border border-accent/30 text-accent text-xs sm:text-sm"
  >
    ✨ 这是一段受 x-show 动态控制的通知内容，自带平滑过渡动效！
  </div>
</div>`,
      explanation: [
        {
          title: '与 x-if 的区别',
          content: 'x-show 仅切换 display: none 样式，DOM 节点始终驻留；而 x-if 会真正销毁和重新挂载 DOM 树。'
        }
      ]
    },
    {
      id: 'x-text',
      title: '纯文本动态绑定',
      syntax: 'x-text',
      badgeText: '数据渲染',
      badgeVariant: 'accent' as const,
      category: 'core',
      description: '将元素的 innerText 绑定到 JavaScript 表达式的结果，自动转义 HTML 防止 XSS。',
      code: `
<div x-data="{ greeting: '你好，Alpine.js！', time: new Date().toLocaleTimeString() }" class="p-4 rounded-panel bg-sunken border border-hairline space-y-3">
  <div class="flex items-center justify-between">
    <div>
      <span class="text-[10px] text-ink-subtle block uppercase font-mono">文本内容绑定</span>
      <h4 class="text-sm sm:text-base font-bold text-accent font-mono" x-text="greeting + ' 载入于 ' + time"></h4>
    </div>
    <button 
      @click="greeting = '探索最新前端技术栈！'; time = new Date().toLocaleTimeString()" 
      class="px-3 py-1.5 rounded-control text-xs font-semibold bg-panel hover:bg-raised text-ink border border-hairline-strong transition cursor-pointer active:scale-95"
    >
      更新文本
    </button>
  </div>
</div>`,
      explanation: [
        {
          title: '自动 XSS 安全防护',
          content: 'x-text 使用 innerText 赋值，任何 HTML 标签都会被纯文本安全转义。'
        }
      ]
    },
    {
      id: 'x-html',
      title: '富文本 HTML 绑定',
      syntax: 'x-html',
      badgeText: 'DOM渲染',
      badgeVariant: 'neutral' as const,
      category: 'core',
      description: '将元素的 innerHTML 绑定到 HTML 字符串表达式，用于渲染带样式的富文本。',
      code: `
<div 
  x-data="{ 
    tag: 'prod',
    get banner() {
      if (this.tag === 'prod') {
        return '<span class=\\'px-2 py-0.5 rounded bg-accent/10 text-accent font-mono font-bold text-xs\\'>✓ 生产就绪</span> <span class=\\'text-ink-muted text-xs ml-2\\'>Alpine.js 3 稳定运行</span>'
      }
      return '<span class=\\'px-2 py-0.5 rounded bg-accent/10 text-accent font-mono font-bold text-xs\\'>⚡ 极速开发态</span> <span class=\\'text-ink-muted text-xs ml-2\\'>Bun 1.4 + Vite 8.2</span>'
    }
  }" 
  class="p-4 rounded-panel bg-sunken border border-hairline space-y-3"
>
  <div class="flex items-center justify-between">
    <div>
      <span class="text-[10px] text-ink-subtle block uppercase font-mono">富文本渲染容器</span>
      <div class="mt-1.5" x-html="banner"></div>
    </div>
    <button 
      @click="tag = tag === 'prod' ? 'dev' : 'prod'" 
      class="px-3 py-1.5 rounded-control text-xs font-semibold bg-panel hover:bg-raised text-ink-muted border border-hairline-strong transition cursor-pointer active:scale-95"
    >
      切换标签
    </button>
  </div>
</div>`,
      explanation: [
        {
          title: '慎防 XSS 注入风险',
          content: '请仅将 x-html 用于经过安全消毒的内容，切勿直接绑定不可信的用户输入。'
        }
      ]
    },
    {
      id: 'x-if',
      title: '条件性 DOM 挂载',
      syntax: 'x-if',
      badgeText: '物理DOM增删',
      badgeVariant: 'neutral' as const,
      category: 'core',
      description: '真正从 DOM 树中添加或销毁元素。必须且只能声明在 <template> 标签上。',
      code: `
<div x-data="{ isPro: false }" class="p-4 rounded-panel bg-sunken border border-hairline space-y-4">
  <div class="flex items-center justify-between">
    <span class="text-xs text-ink-subtle">当前权限：<strong class="text-ink font-mono" x-text="isPro ? 'Pro 专业版' : 'Free 免费版'"></strong></span>
    <button 
      @click="isPro = ! isPro" 
      class="px-3 py-1.5 rounded-control text-xs font-semibold bg-panel hover:bg-raised text-ink border border-hairline-strong transition cursor-pointer active:scale-95"
    >
      切换权限形态
    </button>
  </div>

  <template x-if="isPro">
    <div class="p-3 rounded-control bg-raised border border-hairline text-xs text-ink-muted">
      👑 <strong>专业特权已激活：</strong>此节点在 isPro 为 true 时才会被物理插入 DOM，为 false 时彻底销毁！
    </div>
  </template>

  <template x-if="! isPro">
    <div class="p-3 rounded-control bg-sunken border border-hairline text-xs text-ink-subtle">
      🔒 免费版状态：高级物理 DOM 节点未挂载。
    </div>
  </template>
</div>`,
      explanation: [
        {
          title: '与 x-show 的本质区别',
          content: 'x-show 只是切换 display: none（DOM 仍存在且保留内部状态）；x-if 则在切换时彻底销毁和重建 DOM。'
        },
        {
          title: '必须配合 template',
          content: 'x-if 必须直接放置在 <template> 标签上，其根元素必须是单个单元素。'
        }
      ]
    },
    {
      id: 'x-bind',
      title: '属性绑定',
      syntax: 'x-bind / :',
      badgeText: '数据绑定',
      badgeVariant: 'neutral' as const,
      category: 'binding',
      description: '将 HTML 属性（如 class、disabled、style、href 等）动态绑定到 JavaScript 表达式。',
      code: `
<div x-data="{ isSelected: true, isDisabled: false }" class="p-4 rounded-panel bg-sunken border border-hairline space-y-4">
  <div class="flex items-center gap-3">
    <div 
      :class="isSelected ? 'bg-accent/10 text-accent border-accent/40' : 'bg-panel text-ink-subtle border-hairline-strong'"
      class="px-3.5 py-1.5 rounded-control border text-xs font-semibold transition-all duration-200"
    >
      动态样式卡片 (:class)
    </div>

    <button 
      @click="isSelected = ! isSelected" 
      class="px-3 py-1.5 rounded-control text-xs font-medium bg-panel hover:bg-raised text-ink-muted border border-hairline-strong transition cursor-pointer active:scale-95"
    >
      切换样式状态
    </button>
  </div>

  <div class="flex items-center gap-2">
    <button 
      :disabled="isDisabled" 
      class="px-3.5 py-1.5 rounded-control text-xs font-semibold bg-accent text-accent-ink disabled:opacity-40 disabled:cursor-not-allowed transition"
    >
      受控按钮 (:disabled)
    </button>
    <button 
      @click="isDisabled = ! isDisabled" 
      class="px-3 py-1.5 rounded-control text-xs font-medium text-ink-subtle hover:text-ink"
    >
      切换禁用状态
    </button>
  </div>
</div>`,
      explanation: [
        {
          title: '简写语法',
          content: 'x-bind:class 可以直接简写为 :class，与 Vue 保持高度统一。'
        },
        {
          title: '对象与数组语法',
          content: '支持 :class="{ \'active\': isActive, \'hidden\': isHidden }" 细粒度控制。'
        }
      ]
    },
    {
      id: 'x-on',
      title: '事件监听',
      syntax: 'x-on / @',
      badgeText: '交互事件',
      badgeVariant: 'neutral' as const,
      category: 'event',
      description: '监听 DOM 原生或自定义事件并执行回调表达式，拥有极其丰富的修饰符生态。',
      code: `
<div x-data="{ log: [] }" class="p-4 rounded-panel bg-sunken border border-hairline space-y-3">
  <div class="flex flex-wrap items-center gap-2">
    <button 
      @click="log.unshift('单击触发于 ' + new Date().toLocaleTimeString())" 
      class="px-3 py-1.5 rounded-control text-xs font-medium bg-panel hover:bg-raised text-ink border border-hairline-strong cursor-pointer active:scale-95"
    >
      普通点击 (@click)
    </button>
    <button 
      @click.once="log.unshift('【仅一次】点击已锁定于 ' + new Date().toLocaleTimeString())" 
      class="px-3 py-1.5 rounded-control text-xs font-medium bg-raised text-ink-muted border border-hairline cursor-pointer active:scale-95"
    >
      仅限单次 (@click.once)
    </button>
    <button 
      @click.prevent="log.unshift('已阻止默认事件 ' + new Date().toLocaleTimeString())" 
      class="px-3 py-1.5 rounded-control text-xs font-medium bg-accent/10 text-accent border border-accent/25 cursor-pointer active:scale-95"
    >
      阻止默认行为 (@click.prevent)
    </button>
  </div>

  <div class="p-2.5 rounded-control bg-sunken border border-hairline max-h-24 overflow-y-auto font-mono text-[11px] text-ink-subtle space-y-1">
    <template x-for="(item, idx) in log" :key="idx">
      <div class="flex items-center gap-2">
        <span class="w-1.5 h-1.5 rounded-full bg-accent"></span>
        <span x-text="item"></span>
      </div>
    </template>
    <div x-show="log.length === 0" class="text-ink-faint">点击上方按钮查看事件触发记录...</div>
  </div>
</div>`,
      explanation: [
        {
          title: '常用修饰符全景',
          content: '.prevent (阻止默认), .stop (阻止冒泡), .window (监听窗口), .outside (点击外部), .debounce (防抖), .throttle (节流)。'
        }
      ]
    },
    {
      id: 'x-model',
      title: '双向绑定',
      syntax: 'x-model',
      badgeText: '表单驱动',
      badgeVariant: 'neutral' as const,
      category: 'binding',
      description: '在表单输入控件（input、textarea、select、checkbox、radio）与组件数据间建立双向同步。',
      code: `
<div x-data="{ name: 'Alpine 极客', active: true, framework: 'alpine' }" class="p-4 rounded-panel bg-sunken border border-hairline space-y-4">
  <div class="grid grid-cols-1 sm:grid-cols-3 gap-3">
    <div class="space-y-1">
      <label class="text-[10px] text-ink-subtle uppercase font-mono">文本输入</label>
      <input type="text" x-model="name" class="w-full px-2.5 py-1.5 rounded-control bg-sunken border border-hairline-strong text-xs text-ink">
    </div>

    <div class="space-y-1">
      <label class="text-[10px] text-ink-subtle uppercase font-mono">开关复选框</label>
      <label class="flex items-center gap-2 text-xs text-ink-muted mt-2 cursor-pointer">
        <input type="checkbox" x-model="active" class="w-4 h-4 rounded text-accent focus:ring-0">
        <span x-text="active ? '已启用' : '已禁用'"></span>
      </label>
    </div>

    <div class="space-y-1">
      <label class="text-[10px] text-ink-subtle uppercase font-mono">单选框组</label>
      <select x-model="framework" class="w-full px-2.5 py-1.5 rounded-control bg-sunken border border-hairline-strong text-xs text-ink">
        <option value="alpine">Alpine.js 3</option>
        <option value="react">React 19</option>
        <option value="vue">Vue 3</option>
      </select>
    </div>
  </div>

  <div class="p-2.5 rounded-control bg-sunken border border-hairline font-mono text-xs text-accent flex items-center justify-between">
    <span>当前数据模型快照:</span>
    <span x-text="JSON.stringify({ name, active, framework })"></span>
  </div>
</div>`,
      explanation: [
        {
          title: '修饰符增强',
          content: 'x-model.number 自动将输入转为数字；x-model.debounce.500ms 自动在输入停止后更新数据。'
        }
      ]
    },
    {
      id: 'x-for',
      title: '列表循环',
      syntax: 'x-for',
      badgeText: '结构渲染',
      badgeVariant: 'neutral' as const,
      category: 'structure',
      description: '遍历数组或对象集合并生成一组对应的 DOM 节点，必须声明在 <template> 标签上。',
      code: `
<div x-data="{ 
  newItem: '', 
  todos: [{ id: 1, text: '体验 Alpine 零构建开发' }, { id: 2, text: '理解 Proxy 细粒度响应系统' }] 
}" class="p-4 rounded-panel bg-sunken border border-hairline space-y-3">
  <div class="flex gap-2">
    <input 
      x-model="newItem" 
      @keydown.enter="if(newItem.trim()){ todos.push({ id: Date.now(), text: newItem }); newItem = ''; }"
      placeholder="输入待办项后按回车..." 
      class="flex-1 px-3 py-1.5 rounded-control bg-sunken border border-hairline-strong text-xs text-ink"
    >
    <button 
      @click="if(newItem.trim()){ todos.push({ id: Date.now(), text: newItem }); newItem = ''; }" 
      class="px-3.5 py-1.5 rounded-control text-xs font-semibold bg-accent hover:bg-accent/85 text-accent-ink active:scale-95"
    >
      添加
    </button>
  </div>

  <ul class="space-y-1.5">
    <template x-for="(todo, index) in todos" :key="todo.id">
      <li class="flex items-center justify-between p-2 rounded-control bg-sunken border border-hairline text-xs text-ink">
        <span x-text="(index + 1) + '. ' + todo.text"></span>
        <button @click="todos = todos.filter(t => t.id !== todo.id)" class="text-ink-faint hover:text-ink transition">✕</button>
      </li>
    </template>
  </ul>
</div>`,
      explanation: [
        {
          title: 'key 属性强制约束',
          content: '列表渲染推荐声明 :key 属性以保持高效的 DOM 重用与状态稳定性。'
        }
      ]
    },
    {
      id: 'x-transition',
      title: '动效过渡',
      syntax: 'x-transition',
      badgeText: '动效系统',
      badgeVariant: 'accent' as const,
      category: 'structure',
      description: '为 x-show 控制的元素提供平滑且开箱即用的 CSS 渐变与缩放过渡动效。',
      code: `
<div x-data="{ showCard: true }" class="p-4 rounded-panel bg-sunken border border-hairline space-y-4">
  <button 
    @click="showCard = ! showCard" 
    class="px-3.5 py-1.5 rounded-control text-xs font-semibold bg-panel hover:bg-raised text-ink border border-hairline-strong transition cursor-pointer active:scale-95"
  >
    触发展示阶梯动效
  </button>

  <div 
    x-show="showCard" 
    x-transition:enter="transition ease-out duration-300"
    x-transition:enter-start="opacity-0 translate-y-4 scale-95"
    x-transition:enter-end="opacity-100 translate-y-0 scale-100"
    x-transition:leave="transition ease-in duration-200"
    x-transition:leave-start="opacity-100 translate-y-0 scale-100"
    x-transition:leave-end="opacity-0 translate-y-4 scale-95"
    class="p-4 rounded-panel bg-sunken border border-hairline-strong text-xs text-ink"
  >
    <h4 class="font-bold text-accent mb-1">六阶段细粒度控制</h4>
    <p class="text-xs text-ink-subtle">支持 enter / enter-start / enter-end / leave / leave-start / leave-end 全生命周期阶梯动画！</p>
  </div>
</div>`,
      explanation: [
        {
          title: '零配置默认动画',
          content: '只需写 x-transition，Alpine 会默认自动挂载 opacity 与 scale 的柔和动画。'
        }
      ]
    },
    {
      id: 'x-effect',
      title: '响应式副作用',
      syntax: 'x-effect',
      badgeText: '响应式追踪',
      badgeVariant: 'neutral' as const,
      category: 'lifecycle',
      description: '自动追踪其内部访问的响应式依赖，并在任何依赖更新时重新执行该代码块。',
      code: `
<div 
  x-data="{ price: 100, qty: 2, total: 200 }" 
  x-effect="total = price * qty"
  class="p-4 rounded-panel bg-sunken border border-hairline space-y-3"
>
  <div class="flex items-center gap-4 text-xs">
    <div>
      <span class="text-[10px] text-ink-subtle block font-mono">单价 (price)</span>
      <input type="number" x-model.number="price" class="w-20 px-2 py-1 rounded bg-sunken border border-hairline-strong text-ink font-mono">
    </div>
    <div>
      <span class="text-[10px] text-ink-subtle block font-mono">数量 (qty)</span>
      <input type="number" x-model.number="qty" class="w-20 px-2 py-1 rounded bg-sunken border border-hairline-strong text-ink font-mono">
    </div>
    <div>
      <span class="text-[10px] text-ink-subtle block font-mono">自动计算总额 (x-effect)</span>
      <span class="text-base font-bold text-accent font-mono" x-text="'¥' + total"></span>
    </div>
  </div>
</div>`,
      explanation: [
        {
          title: '类比 Vue watchEffect',
          content: '无需手动指定依赖项数组，只要在表达式中被访问到的属性都会被自动收集为依赖。'
        }
      ]
    },
    {
      id: 'x-ref',
      title: 'DOM 节点引用',
      syntax: 'x-ref',
      badgeText: '原生引用',
      badgeVariant: 'neutral' as const,
      category: 'structure',
      description: '为原生 DOM 元素命名引用标识符，组件内部可通过 $refs.name 直接获取原生节点。',
      code: `
<div x-data class="p-4 rounded-panel bg-sunken border border-hairline space-y-3">
  <div class="flex gap-2">
    <input 
      x-ref="searchField" 
      type="text" 
      placeholder="此输入框具有 x-ref='searchField'..." 
      class="flex-1 px-3 py-1.5 rounded-control bg-sunken border border-hairline-strong text-xs text-ink focus:border-accent/60"
    >
    <button 
      @click="$refs.searchField.focus(); $refs.searchField.value = '自动聚焦并填充！'" 
      class="px-3.5 py-1.5 rounded-control text-xs font-semibold bg-accent hover:bg-accent/85 text-accent-ink active:scale-95"
    >
      聚焦输入框
    </button>
  </div>
</div>`,
      explanation: [
        {
          title: '避免 querySelector',
          content: '在局部组件内部使用 x-ref 比 document.querySelector 更具封装性，无 ID 冲突风险。'
        }
      ]
    },
    {
      id: 'x-teleport',
      title: 'DOM 传送门',
      syntax: 'x-teleport',
      badgeText: '顶层挂载',
      badgeVariant: 'neutral' as const,
      category: 'structure',
      description: '将组件模板中的 DOM 片段传送到页面任意目标容器（如 body），脱离局部 CSS 层叠上下文限制。',
      code: `
<div x-data="{ modalOpen: false }" class="p-4 rounded-panel bg-sunken border border-hairline space-y-3">
  <button 
    @click="modalOpen = true" 
    class="px-3.5 py-1.5 rounded-control text-xs font-semibold bg-accent hover:bg-accent/85 text-accent-ink active:scale-95 cursor-pointer"
  >
    打开传送门模态框 (Teleport)
  </button>

  <template x-teleport="body">
    <div 
      x-show="modalOpen" 
      x-transition:enter="transition ease-out duration-150"
      x-transition:enter-start="opacity-0"
      x-transition:enter-end="opacity-100"
      x-transition:leave="transition ease-in duration-100"
      x-transition:leave-start="opacity-100"
      x-transition:leave-end="opacity-0"
      class="fixed inset-0 z-9999 flex items-center justify-center bg-canvas/85 backdrop-blur-sm p-4"
      style="display: none;"
    >
      <div 
        @click.outside="modalOpen = false" 
        class="w-full max-w-md p-6 rounded-section bg-panel border border-hairline-strong shadow-2xl space-y-4"
      >
        <div class="flex items-center justify-between">
          <h3 class="text-sm font-bold text-ink">🚀 已传送至 document.body</h3>
          <button @click="modalOpen = false" class="text-ink-subtle hover:text-ink">✕</button>
        </div>
        <p class="text-xs text-ink-muted leading-relaxed">
          借助 x-teleport="body"，模态框不再受父容器 overflow: hidden 或层叠上下文的影响，完美置于页面顶层！
        </p>
        <div class="flex justify-end gap-2 pt-2">
          <button @click="modalOpen = false" class="px-3 py-1.5 rounded-control text-xs font-medium bg-panel hover:bg-raised text-ink-muted">
            关闭窗口
          </button>
          <button @click="alert('操作成功'); modalOpen = false" class="px-3.5 py-1.5 rounded-control text-xs font-semibold bg-accent text-accent-ink hover:bg-accent/85">
            确认操作
          </button>
        </div>
      </div>
    </div>
  </template>
</div>`,
      explanation: [
        {
          title: '依然保留组件状态上下文',
          content: '即便元素在物理 DOM 结构上被传送到 body 下，它依旧能够无缝访问定义它的 x-data 数据！'
        }
      ]
    },
    {
      id: 'x-init',
      title: '初始化生命周期',
      syntax: 'x-init',
      badgeText: '生命周期',
      badgeVariant: 'accent' as const,
      category: 'lifecycle',
      description: '在元素及其 Alpine 子树挂载完成后立即执行的代码表达式。',
      code: `
<div 
  x-data="{ timer: 0, intervalId: null }" 
  x-init="
    intervalId = setInterval(() => { timer++ }, 1000);
    return () => clearInterval(intervalId);
  "
  class="p-4 rounded-panel bg-sunken border border-hairline flex items-center justify-between"
>
  <div>
    <span class="text-[10px] text-ink-subtle block uppercase font-mono">自动计时器 (x-init)</span>
    <span class="text-xl font-bold text-accent font-mono" x-text="timer + ' 秒'"></span>
  </div>

  <button 
    @click="timer = 0" 
    class="px-3 py-1.5 rounded-control text-xs font-medium bg-panel hover:bg-raised text-ink-muted border border-hairline-strong cursor-pointer active:scale-95"
  >
    重置时间
  </button>
</div>`,
      explanation: [
        {
          title: '资源自动回收',
          content: '可通过返回清理函数或 $cleanup 注册组件销毁时的回收逻辑，防止定时器内存泄露。'
        }
      ]
    },
    {
      id: 'x-cloak',
      title: '防闪烁遮罩',
      syntax: 'x-cloak',
      badgeText: '体验优化',
      badgeVariant: 'neutral' as const,
      category: 'lifecycle',
      description: '在 Alpine 完全初始化并完成首屏渲染前隐藏元素，消除页面加载时的原始模板闪烁。',
      code: `
<div x-data="{ initialized: false }" x-init="setTimeout(() => initialized = true, 500)" class="p-4 rounded-panel bg-sunken border border-hairline space-y-3">
  <div class="text-xs text-ink-subtle">
    <p>页面初次载入时，配合 CSS <code class="text-accent font-mono">[x-cloak] &#123; display: none !important; &#125;</code></p>
  </div>

  <div x-cloak class="p-3 rounded-control bg-panel border border-hairline-strong text-xs text-ink flex items-center justify-between">
    <span>✨ <strong>平滑渲染：</strong>Alpine.js 挂载完成后，会自动移除此元素上的 x-cloak 属性！</span>
    <span class="px-2 py-0.5 rounded bg-accent/10 text-accent font-mono text-[10px]" x-text="initialized ? '已激活' : '初始化中...'"></span>
  </div>
</div>`,
      explanation: [
        {
          title: '全局 CSS 样式声明',
          content: '在 index.css 中加入 [x-cloak] { display: none !important; } 即可彻底消除未经渲染的 mustache 或结构闪烁。'
        }
      ]
    }
  ]

  const categories = [
    { id: 'all', label: '全部指令', count: directivesData.length },
    { id: 'core', label: '核心驱动', count: directivesData.filter(d => d.category === 'core').length },
    { id: 'binding', label: '属性绑定', count: directivesData.filter(d => d.category === 'binding').length },
    { id: 'event', label: '事件监听', count: directivesData.filter(d => d.category === 'event').length },
    { id: 'structure', label: '动效结构', count: directivesData.filter(d => d.category === 'structure').length },
    { id: 'lifecycle', label: '生命周期', count: directivesData.filter(d => d.category === 'lifecycle').length }
  ]

  const filtered = useMemo(
    () =>
      directivesData.filter((d) => {
        const q = searchQuery.trim().toLowerCase()
        const matchesSearch =
          !q ||
          d.title.toLowerCase().includes(q) ||
          d.syntax.toLowerCase().includes(q) ||
          d.description.toLowerCase().includes(q)
        const matchesCategory = selectedCategory === 'all' || d.category === selectedCategory
        return matchesSearch && matchesCategory
      }),
    [searchQuery, selectedCategory]
  )

  const active = filtered.find((d) => d.id === activeId) ?? filtered[0]
  const reduce = useReducedMotion()

  return (
    <div className="space-y-8 pb-10">
      <div className="space-y-3 pt-2">
        <h1 className="font-display text-[32px] sm:text-[40px] font-semibold tracking-[-0.03em] leading-tight text-ink text-balance">
          15 条核心指令
        </h1>
        <p className="text-[14px] leading-relaxed text-ink-muted max-w-[58ch]">
          从左边的路线上选一条，右侧就是它的隔离运行环境。每段演示都能实时操作，也可以推送到实验室继续改。
        </p>
      </div>

      {/* 检索工具条 - 单行，粘在报头下方 */}
      <div className="sticky top-16 z-20 -mx-4 sm:mx-0 px-4 sm:px-0 py-3 bg-canvas/92 backdrop-blur-xl border-b sm:border-b-0 border-hairline flex flex-col sm:flex-row gap-3 sm:items-center justify-between">
        <div className="relative flex-1 max-w-90">
          <Search className="w-3.5 h-3.5 text-ink-faint absolute left-3 top-1/2 -translate-y-1/2" />
          <label className="sr-only" htmlFor="directive-search">
            搜索指令
          </label>
          <input
            id="directive-search"
            type="text"
            placeholder="搜索 x-show、绑定、动画…"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="w-full h-9 pl-9 pr-3 rounded-control bg-raised border border-hairline text-[13px] text-ink placeholder:text-ink-faint focus:outline-none focus:border-accent/60 transition"
          />
        </div>
        <div className="flex items-center gap-1 overflow-x-auto scrollbar-none">
          {categories.map((cat) => (
            <button
              key={cat.id}
              onClick={() => setSelectedCategory(cat.id)}
              className={cn(
                'h-8 px-3 rounded-full text-[12px] font-medium whitespace-nowrap transition cursor-pointer border',
                selectedCategory === cat.id
                  ? 'bg-accent text-accent-ink border-accent font-semibold'
                  : 'bg-raised text-ink-subtle border-hairline hover:text-ink hover:border-hairline-strong'
              )}
            >
              {cat.label}
              <span className="ml-1.5 font-mono text-[11px] opacity-70 tabular-nums">{cat.count}</span>
            </button>
          ))}
        </div>
      </div>

      {filtered.length === 0 ? (
        <div className="rounded-section border border-hairline bg-panel p-12 text-center grid-faint">
          <p className="font-display text-[16px] text-ink">路线上没有匹配的指令</p>
          <p className="text-[12.5px] text-ink-subtle mt-1.5">
            试试 x-data、x-model，或切回「全部指令」。
          </p>
        </div>
      ) : (
        <div className="grid lg:grid-cols-[272px_minmax(0,1fr)] gap-6 lg:gap-10 items-start">
          {/* 路线目录：桌面为粘性竖栏（测线 + 站点），移动收成横向吸附条 */}
          <nav aria-label="指令路线" className="lg:sticky lg:top-29">
            <ul
              className={cn(
                'flex lg:flex-col gap-1 overflow-x-auto lg:overflow-y-auto lg:max-h-[calc(100dvh-13rem)] scrollbar-none pb-1 snap-x lg:snap-none',
                '-mx-4 px-4 sm:mx-0 sm:px-0'
              )}
            >
              {filtered.map((d, i) => {
                const on = active?.id === d.id
                const last = i === filtered.length - 1
                return (
                  <li key={d.id} className="snap-start shrink-0 relative">
                    {/* 连接测线（末项不画） */}
                    {!last && (
                      <span
                        aria-hidden
                        className="hidden lg:block absolute left-3.25 top-7 -bottom-1 w-px tick-line"
                      />
                    )}
                    <button
                      onClick={() => setActiveId(d.id)}
                      aria-current={on ? 'true' : undefined}
                      className={cn(
                        'relative flex items-center gap-3 px-1.5 py-2 text-left transition cursor-pointer whitespace-nowrap lg:w-full group',
                        on ? '' : 'opacity-80 hover:opacity-100'
                      )}
                    >
                      {/* 站点标记 */}
                      <span
                        className={cn(
                          'grid place-items-center w-4.5 h-4.5 shrink-0 rounded-full border transition-colors',
                          on
                            ? 'bg-accent border-accent'
                            : 'bg-canvas border-hairline-strong group-hover:border-accent/60'
                        )}
                      >
                        <span
                          className={cn(
                            'w-1.5 h-1.5 rounded-full transition-colors',
                            on ? 'bg-accent-ink' : 'bg-ink-faint'
                          )}
                        />
                      </span>
                      <span className="min-w-0">
                        <code
                          className={cn(
                            'block font-mono text-[12.5px] leading-tight',
                            on ? 'text-accent font-semibold' : 'text-ink'
                          )}
                        >
                          {d.syntax}
                        </code>
                        <span
                          className={cn(
                            'text-[11.5px] hidden lg:block truncate leading-tight mt-0.5',
                            on ? 'text-ink-muted' : 'text-ink-subtle'
                          )}
                        >
                          {d.title}
                        </span>
                      </span>
                    </button>
                  </li>
                )
              })}
            </ul>
          </nav>

          {active && (
            <motion.div
              key={active.id}
              initial={reduce ? false : { opacity: 0, y: 8 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.28, ease: [0.16, 1, 0.3, 1] }}
            >
              <InteractiveDemoCard
                id={active.id}
                title={active.title}
                syntax={active.syntax}
                badgeText={active.badgeText}
                badgeVariant={active.badgeVariant}
                description={active.description}
                code={active.code.trim()}
                explanation={active.explanation}
                tips={active.tips}
                onOpenInSandbox={onOpenInSandbox}
              />
            </motion.div>
          )}
        </div>
      )}
    </div>
  )
}
