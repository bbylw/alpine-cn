import React from 'react'
import { AlpineMount } from '@/components/AlpineMount'
import { CodeBlock } from '@/components/CodeBlock'
import { Reveal } from '@/components/Reveal'
import { Button } from '@/components/ui/button'
import { ArrowRight, Terminal } from 'lucide-react'

interface Props {
  onNavigateToSandbox: (code: string) => void
  onNavigateToDirectives: () => void
}

/* ── 活示例（内容原样保留，仅换外壳；令牌自动跟随明暗） ── */
const heroDemo = `<div x-data="{ message: 'Hello Alpine.js', count: 0, tags: ['响应式','零构建','15KB'] }" class="rounded-panel border border-hairline bg-sunken overflow-hidden">
  <div class="flex items-center justify-between px-4 h-9 border-b border-hairline bg-raised">
    <span class="font-mono text-[11px] text-ink-subtle">live console</span>
    <span class="font-mono text-[11px] text-ink-faint tabular-nums" x-text="count + ' ops'"></span>
  </div>
  <div class="p-4 space-y-3.5">
    <div class="space-y-1.5">
      <label class="block font-mono text-[10px] uppercase tracking-[0.14em] text-ink-faint">x-model 双向绑定</label>
      <div class="flex gap-2">
        <input x-model="message" class="flex-1 h-8 px-2.5 rounded-control bg-panel border border-hairline text-[13px] text-ink placeholder:text-ink-faint focus:outline-none focus:border-accent/60 transition" />
        <button @click="count++" class="h-8 px-3 rounded-control bg-accent text-accent-ink text-[12px] font-semibold transition active:translate-y-px">+1</button>
      </div>
    </div>
    <div class="rounded-control border border-hairline bg-panel p-3">
      <span class="block font-mono text-[10px] uppercase tracking-[0.14em] text-ink-faint">x-text 实时映射</span>
      <p class="mt-1 text-[15px] font-medium tracking-tight text-ink break-all" x-text="message"></p>
    </div>
    <div class="flex flex-wrap gap-1.5">
      <template x-for="tag in tags" :key="tag"><span class="px-2 py-0.5 rounded-full border border-hairline bg-panel text-[11px] font-mono text-ink-subtle" x-text="'#' + tag"></span></template>
    </div>
  </div>
</div>`

const counterCode = `<div x-data="{ count: 0 }" class="flex flex-col sm:flex-row items-center justify-between gap-4 p-4 rounded-panel border border-hairline bg-sunken">
  <div class="flex items-center gap-2.5">
    <button x-on:click="count--" class="w-9 h-9 rounded-control bg-panel hover:bg-raised border border-hairline text-ink font-medium transition">&minus;</button>
    <div class="min-w-22 px-4 py-1.5 rounded-control bg-raised border border-hairline text-center">
      <span class="block text-[10px] font-mono uppercase tracking-[0.14em] text-ink-faint">count</span>
      <span x-text="count" class="text-[18px] font-semibold tracking-tight text-accent font-mono tabular-nums"></span>
    </div>
    <button x-on:click="count++" class="w-9 h-9 rounded-control bg-accent hover:bg-accent/85 text-accent-ink font-medium transition">+</button>
  </div>
  <div class="flex gap-1.5">
    <button @click="count = 0" class="h-8 px-3 rounded-control bg-panel border border-hairline text-[12px] font-medium text-ink-muted hover:text-ink transition">重置</button>
    <button @click="count += 10" class="h-8 px-3 rounded-control bg-ink text-canvas text-[12px] font-semibold transition">+10</button>
  </div>
</div>`

const dropdownCode = `<div x-data="{ open: false }" class="relative inline-block text-left w-full sm:w-auto">
  <button @click="open = ! open" class="w-full sm:w-auto inline-flex items-center justify-between gap-3 h-9 px-3.5 rounded-control bg-panel hover:bg-raised border border-hairline text-[13px] font-medium text-ink transition">
    <span>智能下拉</span>
    <svg class="w-4 h-4 transition-transform duration-200 text-ink-faint" :class="open ? 'rotate-180 text-accent' : ''" fill="none" stroke="currentColor" viewBox="0 0 24 24" aria-hidden="true"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M19 9l-7 7-7-7"></path></svg>
  </button>
  <div x-show="open" @click.outside="open = false" x-transition class="sm:absolute left-0 mt-2 w-full sm:w-65 rounded-panel bg-panel border border-hairline-strong shadow-lift p-1.5 z-50" style="display:none;">
    <div class="px-3 py-2 text-[10px] font-mono uppercase tracking-[0.14em] text-ink-faint border-b border-hairline">导航</div>
    <button type="button" @click="open=false" class="w-full text-left px-3 py-2 rounded-control text-[13px] text-ink-muted hover:bg-raised hover:text-ink">核心指令</button>
    <button type="button" @click="open=false" class="w-full text-left px-3 py-2 rounded-control text-[13px] text-ink-muted hover:bg-raised hover:text-ink">插件矩阵</button>
    <button type="button" @click="open=false" class="w-full text-left px-3 py-2 rounded-control text-[13px] text-ink-muted hover:bg-raised hover:text-ink">代码实验室</button>
  </div>
</div>`

const searchCode = `<div x-data="{ search: '', items: ['React 19','Alpine.js 3.17','TypeScript 7','Tailwind v4','Bun 1.4','Vite 8.2'], get filteredItems(){ if(!this.search) return this.items; return this.items.filter(i=>i.toLowerCase().includes(this.search.toLowerCase())); } }" class="space-y-3 w-full">
  <div class="relative">
    <label class="sr-only" for="alpine-filter">过滤关键词</label>
    <input id="alpine-filter" x-model="search" placeholder="输入关键词过滤…" class="w-full h-9 pl-3 pr-20 rounded-control bg-panel border border-hairline text-[13px] text-ink placeholder:text-ink-faint focus:outline-none focus:border-accent/60 transition" />
    <span class="absolute right-2 top-1.5 h-6 px-2 inline-flex items-center rounded-full bg-accent text-accent-ink text-[11px] font-mono font-semibold tabular-nums" x-text="filteredItems.length + ' 项'"></span>
  </div>
  <div class="rounded-panel border border-hairline bg-sunken overflow-hidden divide-y divide-hairline">
    <template x-for="item in filteredItems" :key="item">
      <div class="px-3.5 py-2.5 flex items-center justify-between text-[13px] text-ink">
        <span x-text="item"></span>
        <span class="text-[10px] font-mono px-1.5 py-0.5 rounded-full border border-hairline text-ink-subtle">matched</span>
      </div>
    </template>
    <div x-show="filteredItems.length===0" style="display:none;" class="p-6 text-center text-[12px] text-ink-subtle">没有匹配的条目</div>
  </div>
</div>`

const READINGS = [
  { value: '15 KB', unit: 'gzip', label: '极限内核' },
  { value: '9', unit: '插件', label: '官方生态' },
  { value: '0', unit: '步骤', label: '构建配置' },
  { value: '3.17.6', unit: 'stable', label: '当前版本' },
]

const INSTALL_NOTES = [
  { t: 'CDN', d: '一行 defer 脚本引入，无需打包器，页面即刻具备响应式。' },
  { t: 'x-data', d: '在标签上就地声明状态，作用域沿 DOM 就近继承。' },
  { t: 'x-text', d: '绑定表达式结果到文本，自动转义，天然免疫 XSS。' },
]

const COUNTER_LESSONS = [
  { t: 'x-data', d: '在纯对象里声明响应式状态树，嵌套作用域遵循就近优先。' },
  { t: '@click', d: '可直接写表达式或调用方法，串接 .prevent / .once 等修饰符。' },
  { t: 'x-text', d: '写入 innerText 并自动转义，天然免疫 XSS。' },
]

export const StartHereView: React.FC<Props> = ({ onNavigateToSandbox, onNavigateToDirectives }) => {
  return (
    <div className="space-y-20 sm:space-y-24 pb-10">
      {/* ── 首屏：非对称分栏，左侧手册论点，右侧真实可交互「仪器」 ── */}
      <section className="grid lg:grid-cols-[1.05fr_0.95fr] gap-10 lg:gap-14 items-center pt-4 sm:pt-8 lg:pt-10">
        <div className="space-y-6">
          <h1 className="font-display text-[34px] sm:text-[44px] lg:text-[52px] font-semibold tracking-[-0.03em] leading-[1.04] text-ink text-balance">
            把交互写回 HTML，
            <br />
            <span className="text-accent">15 KB</span> 就够了。
          </h1>

          <p className="text-[15px] leading-relaxed text-ink-muted max-w-[44ch]">
            用 x-data 在标签上声明状态，Proxy 精准更新真实 DOM。
            不需要构建步骤，也不需要虚拟 DOM。
          </p>

          <div className="flex flex-wrap items-center gap-4 pt-1">
            <Button variant="accent" size="lg" onClick={() => onNavigateToSandbox(heroDemo)}>
              <Terminal className="w-4 h-4" /> 进入实验室
            </Button>
            <button
              onClick={onNavigateToDirectives}
              className="group inline-flex items-center gap-1 text-[14px] font-medium text-ink-muted hover:text-accent transition cursor-pointer"
            >
              或直接浏览 15 条指令
              <ArrowRight className="w-4 h-4 transition-transform group-hover:translate-x-0.5" />
            </button>
          </div>
        </div>

        <Reveal delay={0.06}>
          <div className="relative">
            <AlpineMount html={heroDemo} />
            <p className="mt-3 margin-note text-[12.5px] leading-relaxed text-ink-subtle">
              改动输入框、或连点 +1，观察绑定在毫秒级同步到真实节点。
            </p>
          </div>
        </Reveal>
      </section>

      {/* ── 测绘标尺读数带：无卡片，底部一根海拔基线 ── */}
      <section>
        <dl className="grid grid-cols-2 lg:grid-cols-4 gap-x-6 gap-y-8 border-t-2 border-ink/80 pt-6">
          {READINGS.map((r) => (
            <div key={r.label} className="relative">
              <span className="absolute -top-6.5 left-0 h-2 w-px bg-ink/40" aria-hidden />
              <dt className="text-[12px] font-mono text-ink-faint">{r.label}</dt>
              <dd className="mt-1 font-display text-[30px] font-semibold tracking-[-0.02em] text-ink tabular-nums leading-none">
                {r.value}
                <span className="ml-1.5 text-[13px] font-mono font-normal text-accent">{r.unit}</span>
              </dd>
            </div>
          ))}
        </dl>
      </section>

      {/* ── 接入：代码在左，边栏批注在右（marginalia） ── */}
      <section className="grid lg:grid-cols-[1.15fr_0.85fr] gap-8 lg:gap-12 items-start">
        <Reveal className="space-y-3">
          <h2 className="font-display text-[26px] sm:text-[30px] font-semibold tracking-[-0.02em] leading-tight text-ink">
            一行 script，五秒上手
          </h2>
          <p className="text-[14px] leading-relaxed text-ink-muted max-w-[52ch]">
            通过 CDN 引入后，任意标签都能使用{' '}
            <code className="px-1.5 py-0.5 rounded-[5px] bg-sunken border border-hairline text-accent font-mono text-[12.5px]">
              x-data
            </code>{' '}
            与{' '}
            <code className="px-1.5 py-0.5 rounded-[5px] bg-sunken border border-hairline text-accent font-mono text-[12.5px]">
              x-text
            </code>
            ，无需编译。
          </p>
          <CodeBlock
            title="index.html"
            code={`<!DOCTYPE html>
<html>
<head>
  <script defer src="https://cdn.jsdelivr.net/npm/alpinejs@3.x.x/dist/cdn.min.js"></script>
</head>
<body>
  <div x-data="{ message: 'I \u2764\uFE0F Alpine.js' }">
    <h1 x-text="message"></h1>
    <input x-model="message">
  </div>
</body>
</html>`}
          />
        </Reveal>

        <Reveal delay={0.06} className="lg:pt-14">
          <div className="space-y-5 border-l border-hairline pl-6">
            {INSTALL_NOTES.map((n) => (
              <div key={n.t}>
                <div className="font-mono text-[12px] font-semibold text-accent">{n.t}</div>
                <p className="text-[13px] leading-relaxed text-ink-muted mt-1">{n.d}</p>
              </div>
            ))}
            <p className="text-[12.5px] leading-relaxed text-ink-subtle pt-2 border-t border-hairline">
              没有虚拟 DOM Diff，也没有编译产物。Alpine 用 Proxy 监听变更，然后直接定位到物理节点。
            </p>
          </div>
        </Reveal>
      </section>

      {/* ── 计数器：通栏舞台 + 横向三栏讲解（发丝线分隔，非卡片） ── */}
      <section className="space-y-6">
        <Reveal>
          <h2 className="font-display text-[26px] sm:text-[30px] font-semibold tracking-[-0.02em] leading-tight text-ink">
            响应式计数器
          </h2>
          <p className="text-[14px] text-ink-subtle mt-2 max-w-[52ch]">
            一条指令声明状态，一个符号完成绑定，一个属性输出文本。
          </p>
        </Reveal>

        <Reveal delay={0.06}>
          <div className="rounded-section border border-hairline bg-panel overflow-hidden shadow-lift">
            <div className="p-4 sm:p-6 bg-sunken border-b border-hairline">
              <AlpineMount html={counterCode} />
            </div>
            <div className="grid md:grid-cols-3 divide-y md:divide-y-0 md:divide-x divide-hairline">
              {COUNTER_LESSONS.map((l) => (
                <div key={l.t} className="p-4 sm:p-5">
                  <div className="font-mono text-[12.5px] text-accent font-semibold">{l.t}</div>
                  <p className="text-[12.5px] leading-relaxed text-ink-subtle mt-1.5">{l.d}</p>
                </div>
              ))}
            </div>
          </div>
        </Reveal>
      </section>

      {/* ── 下拉：舞台居中 + 两则边注 ── */}
      <section className="rounded-section border border-hairline bg-panel p-6 sm:p-9 space-y-6">
        <Reveal>
          <h2 className="font-display text-[26px] sm:text-[30px] font-semibold tracking-[-0.02em] leading-tight text-ink">
            智能下拉与外部点击
          </h2>
          <p className="text-[14px] text-ink-subtle mt-2 max-w-[52ch]">
            x-show 控制显隐，@click.outside 收拾残局，x-transition 负责动效。
          </p>
        </Reveal>

        <Reveal delay={0.06}>
          <div className="rounded-panel border border-hairline bg-sunken p-8 sm:p-12 flex justify-center min-h-44 items-center contour-stripes">
            <AlpineMount html={dropdownCode} className="w-full sm:w-auto" />
          </div>
        </Reveal>

        <div className="grid sm:grid-cols-2 gap-x-8 gap-y-5">
          <div className="margin-note">
            <div className="text-[13px] font-medium text-ink">x-transition 零依赖动效</div>
            <p className="text-[12.5px] leading-relaxed text-ink-subtle mt-1">
              加上 x-transition，淡入与缩放自动就位，不需要任何 CSS 动画库。
            </p>
          </div>
          <div className="margin-note">
            <div className="text-[13px] font-medium text-ink">.outside 修饰符</div>
            <p className="text-[12.5px] leading-relaxed text-ink-subtle mt-1">
              一行解决点击外部关闭，不必手动判断节点包含关系。
            </p>
          </div>
        </div>
      </section>

      {/* ── 搜索过滤：整幅实时演示 + 源码 ── */}
      <section className="space-y-6">
        <Reveal>
          <h2 className="font-display text-[26px] sm:text-[30px] font-semibold tracking-[-0.02em] leading-tight text-ink">
            搜索过滤与计算属性
          </h2>
          <p className="text-[14px] text-ink-subtle mt-2 max-w-[52ch]">
            x-model 收集输入，原生 getter 派生结果，x-for 渲染列表。
          </p>
        </Reveal>

        <Reveal delay={0.06} className="space-y-4">
          <div className="rounded-section border border-hairline bg-panel p-4 sm:p-6 shadow-lift">
            <AlpineMount html={searchCode} />
          </div>
          <CodeBlock
            title="search.html"
            code={`<div x-data="{ search: '', items: ['foo','bar','baz'], get filteredItems(){ return this.items.filter(i=>i.includes(this.search)) } }">
  <input x-model="search" placeholder="输入搜索…">
  <template x-for="item in filteredItems" :key="item">
    <li x-text="item"></li>
  </template>
</div>`}
          />
          <p className="text-[12.5px] leading-relaxed text-ink-subtle max-w-[68ch] margin-note">
            x-for 必须写在 template 上：Alpine 直接复用浏览器原生的 template 克隆，
            因此不需要构造虚拟节点。
          </p>
        </Reveal>
      </section>

      {/* ── 收尾：一处动作，不与首屏 CTA 重复意图 ── */}
      <Reveal>
        <div className="rounded-section border border-hairline bg-panel p-6 sm:p-8 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-5">
          <div>
            <h3 className="font-display text-[19px] font-semibold tracking-[-0.02em] text-ink">
              15 条指令与 9 个插件，都已装载
            </h3>
            <p className="text-[13px] text-ink-subtle mt-1.5">
              按{' '}
              <kbd className="px-1.5 py-0.5 rounded border border-hairline bg-sunken text-[11px] font-mono">⌘K</kbd>{' '}
              直达任意一条，或从全景逐条翻阅。
            </p>
          </div>
          <Button variant="outline" onClick={onNavigateToDirectives} className="shrink-0">
            翻开指令全景 <ArrowRight className="w-4 h-4" />
          </Button>
        </div>
      </Reveal>
    </div>
  )
}
