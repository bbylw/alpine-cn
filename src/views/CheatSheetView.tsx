import React from 'react'
import { CodeBlock } from '@/components/CodeBlock'
import { Reveal } from '@/components/Reveal'
import { GitFork, ShieldCheck, Terminal, TriangleAlert } from 'lucide-react'

const MONOREPO_PACKAGES = [
  { name: 'alpinejs', desc: '主核心包：响应式系统、生命周期、全部核心指令与魔法属性。' },
  { name: 'collapse', desc: '平滑高度过渡地展开与收起元素 (x-collapse)。' },
  { name: 'csp', desc: '面向严格内容安全策略构建的 Alpine 版本。' },
  { name: 'docs', desc: 'Alpine 官方文档仓库源码。' },
  { name: 'focus', desc: '管理模态框等元素内部的焦点锁定 (x-trap)。' },
  { name: 'history', desc: '把组件数据通过 History API 同步到 URL 查询参数。' },
  { name: 'intersect', desc: '基于 IntersectionObserver 监控视口交叉 (x-intersect)。' },
  { name: 'mask', desc: '输入时自动格式化手机号、卡号、日期与货币 (x-mask)。' },
  { name: 'morph', desc: '智能增量变形 HTML 并保留表单焦点（类似 morphdom）。' },
  { name: 'persist', desc: '把组件状态持久化到 localStorage，跨刷新保留。' },
  { name: 'resize', desc: '基于 ResizeObserver 监听元素、文档或视觉视口的尺寸变化 (x-resize)。' },
]

const EVENT_MODIFIERS = [
  { mod: '.prevent', desc: '相当于 e.preventDefault()，阻止表单提交等默认行为。' },
  { mod: '.stop', desc: '相当于 e.stopPropagation()，阻止事件向父级冒泡。' },
  { mod: '.outside', desc: '监听点击元素外部，下拉与浮层关闭的核心手段。' },
  { mod: '.window', desc: '把监听挂到 window，如 @resize.window、@keyup.escape.window。' },
  { mod: '.document', desc: '把监听挂到 document 对象上。' },
  { mod: '.once', desc: '回调只执行一次，随后自动解绑。' },
  { mod: '.debounce.500ms', desc: '防抖：停止触发 500ms 后才执行，避免频繁请求。' },
  { mod: '.throttle.250ms', desc: '节流：每个 250ms 周期内最多触发一次。' },
  { mod: '.self', desc: '只有事件在该元素自身触发时才执行，子元素冒泡不触发。' },
  { mod: '.camel', desc: '把事件名转成驼峰，用于自定义 DOM 事件。' },
]

const GOTCHAS = [
  {
    title: '必须配置 [x-cloak] 防闪烁',
    body: 'Alpine 脚本加载完成前，未渲染的模板会短暂露出。在全局 CSS 里加一条规则即可。',
    code: '[x-cloak] { display: none !important; }',
    lang: 'css',
  },
  {
    title: 'x-for 必须写在 template 上',
    body: '不能直接写在 li 上，且 template 内部只能有一个根元素。Alpine 靠浏览器原生 template 做克隆。',
  },
  {
    title: '严格 CSP 下改用 @alpinejs/csp',
    body: '站点若禁止 unsafe-eval，请引入 CSP 构建，通过预编译或注册全局函数来执行逻辑。',
  },
  {
    title: '用 $nextTick 读取真实 DOM 尺寸',
    body: '改完响应式数据立刻读 offsetWidth 或 scrollHeight，拿到的往往是更新前的旧值。',
  },
]

const MONOREPO_COMMANDS = `# 安装全部工作区依赖
bun install

# 构建全部子包产物 (ESBuild)
bun run build

# 运行单元测试 (Vitest)
bun run vitest

# 打开端到端测试界面 (Cypress)
npm run cypress`

export const CheatSheetView: React.FC = () => {
  return (
    <div className="space-y-16 max-w-270 mx-auto pb-8">
      <div className="space-y-3 pt-2">
        <h1 className="font-display text-[32px] sm:text-[40px] font-semibold tracking-[-0.03em] leading-tight text-ink text-balance">
          速查手册
        </h1>
        <p className="text-[14px] leading-relaxed text-ink-muted max-w-[58ch]">
          官方 monorepo 的包矩阵、事件修饰符全集，以及四条最容易踩的坑。
        </p>
      </div>

      {/* 包矩阵：两列定义网格，靠发丝线分块，带经纬微纹理 */}
      <Reveal>
        <section className="space-y-4 rounded-section border border-hairline bg-panel p-5 sm:p-7 shadow-lift grid-faint">
          <h2 className="font-display text-[16px] font-semibold tracking-tight text-ink flex items-center gap-2">
            <GitFork className="w-4 h-4 text-accent" /> monorepo 包矩阵
          </h2>
          <p className="text-[13.5px] leading-relaxed text-ink-muted max-w-[62ch]">
            Alpine 用 npm workspaces 管理单体仓库，打包由 ESBuild 统一调度，每个包都会产出 CDN
            自加载版本与 ESM / CJS 模块版本。
          </p>
          <dl className="grid sm:grid-cols-2 gap-x-10 gap-y-2">
            {MONOREPO_PACKAGES.map((pkg) => (
              <div key={pkg.name} className="py-3 border-t border-hairline">
                <dt className="font-mono text-[12.5px] font-semibold text-accent">
                  packages/{pkg.name}
                </dt>
                <dd className="text-[12.5px] leading-relaxed text-ink-subtle mt-0.5">{pkg.desc}</dd>
              </div>
            ))}
          </dl>
          <div className="pt-2">
            <CodeBlock code={MONOREPO_COMMANDS} language="bash" title="常用开发命令" />
          </div>
        </section>
      </Reveal>

      {/* 事件修饰符：横向吸附轨道，10 项不用长表格 */}
      <Reveal>
        <section className="space-y-4">
          <h2 className="font-display text-[16px] font-semibold tracking-tight text-ink flex items-center gap-2">
            <Terminal className="w-4 h-4 text-accent" /> 10 个事件修饰符
          </h2>
          <ul className="flex gap-3 overflow-x-auto snap-x snap-mandatory scrollbar-none pb-2 -mx-4 px-4 sm:mx-0 sm:px-0">
            {EVENT_MODIFIERS.map((item) => (
              <li
                key={item.mod}
                className="snap-start shrink-0 w-65 rounded-panel border border-hairline bg-panel p-4 flex flex-col shadow-lift"
              >
                <code className="font-mono text-[12.5px] font-semibold text-accent break-all">
                  {item.mod}
                </code>
                <p className="text-[12.5px] leading-relaxed text-ink-subtle mt-2 flex-1">{item.desc}</p>
                <code className="mt-3 font-mono text-[11px] text-ink-faint break-all bg-sunken px-2 py-1 rounded border border-hairline">
                  @click{item.mod.split('.')[1] ? item.mod : ''}="..."
                </code>
              </li>
            ))}
          </ul>
        </section>
      </Reveal>

      {/* 避坑指南：带山地提示轮廓 */}
      <Reveal>
        <section className="space-y-5">
          <h2 className="font-display text-[16px] font-semibold tracking-tight text-ink flex items-center gap-2">
            <TriangleAlert className="w-4 h-4 text-accent" /> 四条避坑指南
          </h2>
          <ol className="space-y-4">
            {GOTCHAS.map((g, i) => (
              <li key={g.title} className="rounded-section border border-hairline bg-panel p-5 sm:p-6 shadow-lift flex flex-col sm:flex-row items-start gap-4">
                <span className="shrink-0 w-7 h-7 grid place-items-center rounded-full border border-accent/30 bg-accent/10 font-mono text-[12px] font-semibold text-accent tabular-nums">
                  {i + 1}
                </span>
                <div className="min-w-0 space-y-2 flex-1">
                  <h3 className="font-display text-[15px] font-semibold text-ink">{g.title}</h3>
                  <p className="text-[13px] leading-relaxed text-ink-subtle max-w-[64ch]">
                    {g.body}
                  </p>
                  {g.code && <CodeBlock code={g.code} language={g.lang ?? 'css'} />}
                </div>
              </li>
            ))}
          </ol>
        </section>
      </Reveal>

      <Reveal>
        <div className="rounded-section border border-hairline bg-panel p-5 flex gap-3 contour-stripes shadow-lift">
          <ShieldCheck className="w-4 h-4 text-accent shrink-0 mt-0.5" />
          <p className="text-[12.5px] leading-relaxed text-ink-subtle">
            <strong className="text-ink font-semibold">安全准则：</strong>x-text 走 innerText，天然转义；x-html 走 innerHTML，只用于已经消毒过的内容。
          </p>
        </div>
      </Reveal>
    </div>
  )
}
