import React from 'react'
import { CodeBlock } from '@/components/CodeBlock'
import { Reveal } from '@/components/Reveal'
import { Badge } from '@/components/ui/badge'
import { Cpu, Layers3, Zap } from 'lucide-react'
import { cn } from '@/lib/utils'

const COMPARISON = [
  { feature: '生产体积 (Gzip)', alpine: '~15 KB', react: '~45 KB', vue: '~34 KB', winner: 'Alpine' },
  { feature: '构建要求', alpine: '零构建，1 行 script', react: 'JSX 编译必需', vue: '推荐 SFC 编译', winner: 'Alpine' },
  { feature: 'DOM 机制', alpine: 'Proxy 直写原生 DOM', react: 'VDOM Diff + Fiber', vue: '编译优化 VDOM', winner: '视场景' },
  { feature: 'SSR 亲和', alpine: '天然契合 SSR / SSG', react: '需 Hydration', vue: '需运行时水合', winner: 'Alpine' },
  { feature: '大型 SPA', alpine: '不适合超大型系统', react: '企业级生态最成熟', vue: '生态健全', winner: 'React 19' },
  { feature: 'TypeScript', alpine: '良好推导', react: '顶级 TSX 系统', vue: 'Volar 生态优秀', winner: 'React 19' },
]

const ISLANDS_BRIDGE = `// React 外壳派发
window.dispatchEvent(new CustomEvent('react-to-alpine-signal', { detail: { count } }))

// Alpine 孤岛监听
<div x-data="{ count: 0 }" @react-to-alpine-signal.window="count = $event.detail.count">
  <span x-text="count"></span>
</div>`

const SECONDARY_STATS = [
  { label: 'TTI 激活', value: '~35 ms', note: '无 VDOM 构建，直接激活 HTML' },
  { label: '学习成本', value: '1 小时', note: '会 HTML 与 JS 就能上手' },
]

export const ComparisonView: React.FC = () => {
  return (
    <div className="space-y-14 max-w-270 mx-auto pb-8">
      <div className="space-y-3 pt-2">
        <h1 className="font-display text-[32px] sm:text-[40px] font-semibold tracking-[-0.03em] leading-tight text-ink text-balance">
          架构取舍指南
        </h1>
        <p className="text-[14px] leading-relaxed text-ink-muted max-w-[58ch]">
          不是每个页面都需要上百 KB 的产物。看清三者的边界，再决定把哪一层交给谁。
        </p>
      </div>

      {/* 测绘指标行：主读数 + 次读数，带海拔刻度基线 */}
      <section className="border-t-2 border-ink/80 pt-6">
        <div className="grid lg:grid-cols-[1.15fr_0.85fr] gap-8 items-center">
          <div className="relative">
            <span className="absolute -top-6.5 left-0 h-2 w-px bg-ink/40" aria-hidden />
            <span className="text-[12px] font-mono text-ink-faint uppercase tracking-wider block">
              Alpine 极限内核体积
            </span>
            <div className="mt-2 font-display text-[52px] sm:text-[64px] font-semibold tracking-[-0.03em] leading-none text-ink tabular-nums">
              15 <span className="text-[18px] sm:text-[22px] font-mono font-normal text-accent">KB gzip</span>
            </div>
            <p className="mt-3 text-[13px] text-ink-subtle max-w-[38ch] leading-relaxed">
              约为 React 19 核心的三分之一，且不含任何打包编译产物。
            </p>
          </div>
          <dl className="divide-y divide-hairline">
            {SECONDARY_STATS.map((s) => (
              <div key={s.label} className="py-3.5 first:pt-0 last:pb-0">
                <dt className="font-mono text-[11px] uppercase tracking-wider text-ink-faint">
                  {s.label}
                </dt>
                <dd className="mt-1 font-display text-[26px] font-semibold tracking-[-0.02em] text-ink tabular-nums">
                  {s.value}
                </dd>
                <p className="text-[12.5px] text-ink-subtle mt-0.5">{s.note}</p>
              </div>
            ))}
          </dl>
        </div>
      </section>

      {/* 横向评测：6 行，仅在行间留发丝线 */}
      <section className="space-y-4">
        <h2 className="font-display text-[16px] font-semibold tracking-tight text-ink flex items-center gap-2">
          <Cpu className="w-4 h-4 text-accent" /> 核心指标横向评测
        </h2>
        <div className="rounded-section border border-hairline bg-panel overflow-hidden shadow-lift">
          <div className="overflow-x-auto">
            <table className="w-full text-left min-w-180">
              <thead>
                <tr className="border-b border-hairline bg-raised font-mono text-[11px] uppercase tracking-widest text-ink-faint">
                  <th className="p-3.5 font-medium">维度</th>
                  <th className="p-3.5 font-medium text-accent">Alpine 3</th>
                  <th className="p-3.5 font-medium">React 19</th>
                  <th className="p-3.5 font-medium">Vue 3</th>
                  <th className="p-3.5 font-medium">结论</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-hairline">
                {COMPARISON.map((row) => {
                  const alpineWins = row.winner === 'Alpine'
                  return (
                    <tr key={row.feature} className="hover:bg-raised/60 transition-colors">
                      <td className="p-3.5 text-[13px] font-medium text-ink whitespace-nowrap">
                        {row.feature}
                      </td>
                      <td className="p-3.5 font-mono text-[12px] text-accent font-semibold">{row.alpine}</td>
                      <td className="p-3.5 font-mono text-[12px] text-ink-muted">{row.react}</td>
                      <td className="p-3.5 font-mono text-[12px] text-ink-subtle">{row.vue}</td>
                      <td className="p-3.5">
                        <Badge variant={alpineWins ? 'accent' : 'neutral'}>{row.winner}</Badge>
                      </td>
                    </tr>
                  )
                })}
              </tbody>
            </table>
          </div>
        </div>
      </section>

      {/* 选型建议：左右权重不同，不做对称双栏 */}
      <section className="space-y-4">
        <h2 className="font-display text-[16px] font-semibold tracking-tight text-ink flex items-center gap-2">
          <Layers3 className="w-4 h-4 text-accent" /> 什么时候该选谁
        </h2>
        <div className="grid md:grid-cols-[1.25fr_0.75fr] gap-4">
          <div className="rounded-section border border-hairline bg-panel p-5 sm:p-6 shadow-lift relative">
            <h3 className="font-display text-[14.5px] font-semibold text-accent">强烈推荐 Alpine</h3>
            <div className="mt-3 space-y-3">
              {[
                { k: 'SSR / SSG 站点', v: '在 Next、Astro、Laravel 里增强局部交互，省掉水合成本。' },
                { k: '营销页与文档', v: '下拉、轮播、弹窗、表单校验，对体积极度敏感。' },
                { k: '孤岛嵌入', v: '给老系统注入响应式，不需要重构成单页应用。' },
              ].map((i) => (
                <div key={i.k} className="margin-note">
                  <div className="text-[13px] font-medium text-ink">{i.k}</div>
                  <p className="text-[12.5px] leading-relaxed text-ink-subtle mt-0.5">{i.v}</p>
                </div>
              ))}
            </div>
          </div>

          <div className="rounded-section border border-hairline bg-panel p-5 sm:p-6 shadow-lift">
            <h3 className="font-display text-[14.5px] font-semibold text-ink">适合 React 19</h3>
            <ul className="mt-3 space-y-2.5 text-[12.5px] leading-relaxed text-ink-subtle">
              <li className="flex items-start gap-2">
                <span className="w-1.5 h-1.5 rounded-full bg-accent/60 mt-1.5 shrink-0" />
                <span>大型后台与 SaaS：跨页面状态、复杂权限、数据可视化。</span>
              </li>
              <li className="flex items-start gap-2">
                <span className="w-1.5 h-1.5 rounded-full bg-accent/60 mt-1.5 shrink-0" />
                <span>企业组件库：强类型原子组件跨业务线复用。</span>
              </li>
              <li className="flex items-start gap-2">
                <span className="w-1.5 h-1.5 rounded-full bg-accent/60 mt-1.5 shrink-0" />
                <span>跨端诉求：一套代码延伸到 React Native。</span>
              </li>
            </ul>
          </div>
        </div>
      </section>

      <Reveal>
        <section className="space-y-4">
          <h2 className="font-display text-[16px] font-semibold tracking-tight text-ink flex items-center gap-2">
            <Zap className="w-4 h-4 text-accent" /> 孤岛架构：两者协同
          </h2>
          <p className="text-[13.5px] leading-relaxed text-ink-muted max-w-[62ch]">
            React 做外壳，Alpine 做微交互孤岛，用浏览器原生的 CustomEvent 双向通信。
          </p>
          <CodeBlock code={ISLANDS_BRIDGE} language="typescript" title="孤岛通信示例" />
        </section>
      </Reveal>
    </div>
  )
}
