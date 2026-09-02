import React, { useEffect, useRef, useState } from 'react'
import { TabId } from '@/types'
import { AlpineMark, GithubMark } from '@/components/ui/icons'
import { Sparkles, Layers, Wand2, Puzzle, FlaskConical, Scale, BookMarked, Menu, X, Search } from 'lucide-react'
import { cn } from '@/lib/utils'

interface HeaderProps {
  activeTab: TabId
  onTabChange: (tab: TabId) => void
  onOpenSearch?: () => void
}

const NAV: { id: TabId; label: string; icon: React.ReactNode }[] = [
  { id: 'start-here', label: '开始', icon: <Sparkles className="w-3.5 h-3.5" /> },
  { id: 'directives', label: '指令', icon: <Layers className="w-3.5 h-3.5" /> },
  { id: 'magics', label: '魔法', icon: <Wand2 className="w-3.5 h-3.5" /> },
  { id: 'plugins', label: '插件', icon: <Puzzle className="w-3.5 h-3.5" /> },
  { id: 'sandbox', label: '实验室', icon: <FlaskConical className="w-3.5 h-3.5" /> },
  { id: 'comparison', label: '对比', icon: <Scale className="w-3.5 h-3.5" /> },
  { id: 'cheatsheet', label: '速查', icon: <BookMarked className="w-3.5 h-3.5" /> },
]

export const Header: React.FC<HeaderProps> = ({ activeTab, onTabChange, onOpenSearch }) => {
  const [mobileOpen, setMobileOpen] = useState(false)
  const [lifted, setLifted] = useState(false)
  const sentinelRef = useRef<HTMLDivElement>(null)

  // 报头投影：哨兵 + IntersectionObserver，不使用 scroll 监听。
  useEffect(() => {
    const el = sentinelRef.current
    if (!el) return
    const io = new IntersectionObserver(([entry]) => setLifted(!entry.isIntersecting), {
      threshold: 0,
    })
    io.observe(el)
    return () => io.disconnect()
  }, [])

  const select = (id: TabId) => {
    onTabChange(id)
    setMobileOpen(false)
  }

  return (
    <>
      <div ref={sentinelRef} aria-hidden className="h-px w-full" />

      <header
        className={cn(
          'sticky top-0 z-40 w-full border-b bg-canvas/85 backdrop-blur-xl transition-shadow duration-200',
          lifted ? 'border-hairline-strong shadow-[0_8px_28px_rgba(0,0,0,0.45)]' : 'border-hairline'
        )}
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 h-16 flex items-center justify-between gap-4">
          <button onClick={() => select('start-here')} className="flex items-center gap-2.5 shrink-0 text-left group">
            <span className="grid place-items-center w-8 h-8 rounded-control border border-accent/25 bg-accent/10 text-accent transition-colors group-hover:bg-accent/15">
              <AlpineMark className="w-4.25 h-4.25" />
            </span>
            <span className="leading-none">
              <span className="block font-semibold tracking-tight text-[15px] text-ink">Alpine.js</span>
              <span className="hidden sm:block text-[11px] text-ink-subtle font-mono mt-1">中文交互探索站</span>
            </span>
          </button>

          {/* 桌面导航：单行，高度 64px */}
          <nav className="hidden lg:flex items-center gap-0.5 h-full">
            {NAV.map((item) => {
              const active = activeTab === item.id
              return (
                <button
                  key={item.id}
                  onClick={() => select(item.id)}
                  aria-current={active ? 'page' : undefined}
                  className={cn(
                    'relative h-9 px-3 rounded-control inline-flex items-center gap-1.5 text-[13px] font-medium tracking-tight transition-colors cursor-pointer whitespace-nowrap',
                    active ? 'text-ink bg-white/6' : 'text-ink-subtle hover:text-ink hover:bg-white/4'
                  )}
                >
                  <span className={active ? 'text-accent' : 'text-ink-faint'}>{item.icon}</span>
                  {item.label}
                </button>
              )
            })}
          </nav>

          <div className="flex items-center gap-2 shrink-0">
            {/* 快速搜索/命令面板触发按钮 */}
            {onOpenSearch && (
              <button
                onClick={onOpenSearch}
                aria-label="打开命令面板 (Cmd+K)"
                className="inline-flex items-center gap-2 h-9 px-2.5 sm:px-3 rounded-control border border-hairline bg-raised text-ink-subtle hover:text-ink hover:border-hairline-strong transition cursor-pointer text-xs"
              >
                <Search className="w-3.5 h-3.5" />
                <span className="hidden sm:inline text-[12px]">搜索…</span>
                <kbd className="hidden sm:inline-flex items-center gap-0.5 px-1.5 py-0.2 rounded border border-hairline bg-sunken text-[10px] font-mono text-ink-faint">
                  ⌘K
                </kbd>
              </button>
            )}

            <a
              href="https://github.com/alpinejs/alpine"
              target="_blank"
              rel="noopener noreferrer"
              aria-label="在 GitHub 上查看 Alpine.js"
              className="inline-flex items-center justify-center w-9 h-9 rounded-control border border-hairline bg-raised text-ink-subtle hover:text-ink hover:border-hairline-strong transition"
            >
              <GithubMark className="w-4 h-4" />
            </a>

            <button
              onClick={() => setMobileOpen(!mobileOpen)}
              aria-label={mobileOpen ? '关闭菜单' : '打开菜单'}
              aria-expanded={mobileOpen}
              className="lg:hidden inline-flex items-center justify-center w-9 h-9 rounded-control border border-hairline bg-raised text-ink-subtle hover:text-ink transition cursor-pointer"
            >
              {mobileOpen ? <X className="w-4 h-4" /> : <Menu className="w-4 h-4" />}
            </button>
          </div>
        </div>

        {mobileOpen && (
          <div className="lg:hidden border-t border-hairline bg-canvas/95 backdrop-blur-xl">
            <div className="px-4 py-3 grid grid-cols-2 gap-1.5">
              {NAV.map((item) => {
                const active = activeTab === item.id
                return (
                  <button
                    key={item.id}
                    onClick={() => select(item.id)}
                    className={cn(
                      'flex items-center gap-2 px-3 py-2.5 rounded-control text-[13px] font-medium text-left transition cursor-pointer border',
                      active
                        ? 'bg-accent text-accent-ink border-accent font-semibold'
                        : 'bg-raised text-ink-muted border-hairline hover:text-ink'
                    )}
                  >
                    {item.icon}
                    {item.label}
                  </button>
                )
              })}
            </div>
          </div>
        )}
      </header>
    </>
  )
}
