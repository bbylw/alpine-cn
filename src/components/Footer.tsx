import React from 'react'
import { AlpineMark, GithubMark } from '@/components/ui/icons'
import { BookOpen } from 'lucide-react'

const LINKS = [
  { href: 'https://alpinejs.dev', label: '官方文档', icon: <BookOpen className="w-3.5 h-3.5" /> },
  { href: 'https://alpinejs.dev/start-here', label: 'Start Here', icon: null },
  { href: 'https://github.com/alpinejs/alpine', label: 'GitHub', icon: <GithubMark className="w-3.5 h-3.5" /> },
]

export const Footer: React.FC = () => {
  return (
    <footer className="relative z-10 mt-auto border-t border-hairline bg-canvas">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 py-10">
        <div className="flex flex-col md:flex-row md:items-start justify-between gap-8">
          <div className="max-w-[46ch]">
            <div className="flex items-center gap-2.5">
              <span className="grid place-items-center w-7 h-7 rounded-control border border-accent/25 bg-accent/10 text-accent">
                <AlpineMark className="w-4 h-4" />
              </span>
              <span className="text-[13.5px] font-semibold tracking-tight text-ink">
                Alpine.js 中文交互探索站
              </span>
            </div>
            <p className="text-[12.5px] leading-relaxed text-ink-subtle mt-3">
              把交互写在 HTML 里。15 条指令、6 组魔法属性、8 个官方插件，全部可在页面内实时运行。
            </p>
          </div>

          <nav aria-label="外部链接" className="flex flex-wrap gap-2">
            {LINKS.map((l) => (
              <a
                key={l.href}
                href={l.href}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 h-8 px-3 rounded-control border border-hairline bg-raised text-[12px] font-medium text-ink-muted hover:text-ink hover:border-hairline-strong transition"
              >
                {l.icon}
                {l.label}
              </a>
            ))}
          </nav>
        </div>

        <p className="mt-8 pt-5 border-t border-hairline text-[11.5px] font-mono text-ink-faint">
          © {new Date().getFullYear()} Alpine.js 中文社区 · 非官方中文参考与实验室
        </p>
      </div>
    </footer>
  )
}
