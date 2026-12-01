import React from 'react'
import { AlpineMark, GithubMark } from '@/components/ui/icons'
import { BookOpen } from 'lucide-react'

const LINKS = [
  { href: 'https://alpinejs.dev', label: '官方文档', icon: <BookOpen className="w-3.5 h-3.5" /> },
  { href: 'https://alpinejs.dev/start-here', label: 'Start Here', icon: null },
  { href: 'https://github.com/alpinejs/alpine', label: 'GitHub', icon: <GithubMark className="w-3.5 h-3.5" /> },
]

/** 山脊剪线：作为版权页的起头，收束全站。 */
const Ridge: React.FC<{ className?: string }> = ({ className }) => (
  <svg viewBox="0 0 1200 60" preserveAspectRatio="none" aria-hidden className={className}>
    <polyline
      points="0,52 120,30 220,44 340,12 470,40 560,26 690,48 820,18 940,42 1060,28 1200,50"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.5"
      strokeLinejoin="round"
      vectorEffect="non-scaling-stroke"
    />
  </svg>
)

export const Footer: React.FC = () => {
  return (
    <footer className="relative z-10 mt-auto">
      <div className="border-t border-hairline bg-panel/60">
        <Ridge className="w-full h-10 text-accent/40" />
      </div>
      <div className="border-t border-hairline bg-canvas">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 py-12">
          <div className="flex flex-col md:flex-row md:items-start justify-between gap-10">
            <div className="max-w-[46ch]">
              <div className="flex items-center gap-2.5">
                <span className="grid place-items-center w-8 h-8 rounded-control border border-accent/30 text-accent">
                  <AlpineMark className="w-4.5 h-4.5" />
                </span>
                <span className="font-display text-[19px] font-semibold tracking-tight text-ink">
                  Alpine.js
                </span>
              </div>
              <p className="text-[13px] leading-relaxed text-ink-muted mt-4">
                把交互写进 HTML。15 条指令、6 组魔法属性、9 个官方插件，全部在页内实时运行。
                这是一本可以动手翻的野外手册，不是静态文档。
              </p>
            </div>

            <nav aria-label="外部链接" className="flex flex-col gap-2.5">
              {LINKS.map((l) => (
                <a
                  key={l.href}
                  href={l.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 text-[13px] font-medium text-ink-muted hover:text-accent transition"
                >
                  <span className="text-ink-faint">{l.icon}</span>
                  {l.label}
                </a>
              ))}
            </nav>
          </div>

          <div className="mt-10 pt-6 border-t border-hairline flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3">
            <p className="text-[11.5px] font-mono text-ink-faint">
              © {new Date().getFullYear()} Alpine.js 中文社区 · 非官方参考与实验室
            </p>
            <p className="text-[11px] font-mono text-ink-faint tabular-nums">
              ELEV. 3.17.6 · MADE FOR CHINESE FRONTENDERS
            </p>
          </div>
        </div>
      </div>
    </footer>
  )
}
