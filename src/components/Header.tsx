import React, { useEffect, useRef, useState } from 'react'
import { motion, useReducedMotion } from 'motion/react'
import { TabId } from '@/types'
import { AlpineMark, GithubMark } from '@/components/ui/icons'
import { Moon, Sun, Menu, X, Search } from 'lucide-react'
import { cn } from '@/lib/utils'
import { applyTheme, persistTheme, type Theme } from '@/lib/theme'

interface HeaderProps {
  activeTab: TabId
  onTabChange: (tab: TabId) => void
  onOpenSearch?: () => void
}

const NAV: { id: TabId; label: string }[] = [
  { id: 'start-here', label: '入门' },
  { id: 'directives', label: '指令' },
  { id: 'magics', label: '魔法' },
  { id: 'plugins', label: '插件' },
  { id: 'sandbox', label: '实验室' },
  { id: 'comparison', label: '对比' },
  { id: 'cheatsheet', label: '速查' },
]

function currentTheme(): Theme {
  if (typeof document === 'undefined') return 'light'
  return document.documentElement.getAttribute('data-theme') === 'dark' ? 'dark' : 'light'
}

const ThemeToggle: React.FC = () => {
  const [theme, setTheme] = useState<Theme>(() => currentTheme())
  const toggle = () => {
    const next: Theme = theme === 'dark' ? 'light' : 'dark'
    applyTheme(next)
    persistTheme(next)
    setTheme(next)
  }
  return (
    <button
      onClick={toggle}
      aria-label={theme === 'dark' ? '切换到纸面亮色' : '切换到夜行暗色'}
      title={theme === 'dark' ? '纸面亮色' : '夜行暗色'}
      className="inline-flex items-center justify-center w-9 h-9 rounded-control border border-hairline bg-raised text-ink-subtle hover:text-accent hover:border-accent/40 transition cursor-pointer"
    >
      {theme === 'dark' ? <Sun className="w-4 h-4" /> : <Moon className="w-4 h-4" />}
    </button>
  )
}

export const Header: React.FC<HeaderProps> = ({ activeTab, onTabChange, onOpenSearch }) => {
  const [mobileOpen, setMobileOpen] = useState(false)
  const [lifted, setLifted] = useState(false)
  const sentinelRef = useRef<HTMLDivElement>(null)
  const reduce = useReducedMotion()

  // 报头投影：哨兵 + IntersectionObserver，不使用 scroll 监听。
  useEffect(() => {
    const el = sentinelRef.current
    if (!el) return
    const io = new IntersectionObserver(([entry]) => setLifted(!entry.isIntersecting), { threshold: 0 })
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
          lifted ? 'border-hairline-strong shadow-lift' : 'border-hairline'
        )}
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 h-16 flex items-center justify-between gap-4">
          {/* 刊头：山形印章 + 品牌字，测绘小标为真实版本信息 */}
          <button onClick={() => select('start-here')} className="flex items-center gap-2.5 shrink-0 text-left group">
            <span className="grid place-items-center w-8 h-8 rounded-control border border-accent/30 text-accent transition-colors group-hover:bg-accent/8">
              <AlpineMark className="w-4.5 h-4.5" />
            </span>
            <span className="leading-none">
              <span className="block font-display font-semibold tracking-tight text-[17px] text-ink">Alpine</span>
              <span className="hidden sm:block text-[10px] text-ink-faint font-mono mt-1 tabular-nums">
                FIELD MANUAL · v3.17
              </span>
            </span>
          </button>

          {/* 桌面导航：纯文字单行，主动线用平滑滑动的松针下标 */}
          <nav className="hidden lg:flex items-center gap-0.5 h-full">
            {NAV.map((item) => {
              const active = activeTab === item.id
              return (
                <button
                  key={item.id}
                  onClick={() => select(item.id)}
                  aria-current={active ? 'page' : undefined}
                  className={cn(
                    'relative h-full px-3 inline-flex items-center text-[13.5px] font-medium tracking-tight transition-colors cursor-pointer whitespace-nowrap',
                    active ? 'text-ink' : 'text-ink-subtle hover:text-ink'
                  )}
                >
                  {item.label}
                  {active && (
                    <motion.span
                      layoutId={reduce ? undefined : 'header-active-line'}
                      transition={{ type: 'spring', stiffness: 450, damping: 35 }}
                      className="absolute left-3 right-3 bottom-3 h-0.5 rounded-full bg-accent"
                    />
                  )}
                </button>
              )
            })}
          </nav>

          <div className="flex items-center gap-2 shrink-0">
            {onOpenSearch && (
              <button
                onClick={onOpenSearch}
                aria-label="打开命令面板 (Cmd+K)"
                className="inline-flex items-center gap-2 h-9 px-2.5 sm:px-3 rounded-control border border-hairline bg-raised text-ink-subtle hover:text-ink hover:border-hairline-strong transition cursor-pointer text-xs"
              >
                <Search className="w-3.5 h-3.5" />
                <span className="hidden sm:inline text-[12px]">搜索</span>
                <kbd className="hidden sm:inline-flex items-center gap-0.5 px-1.5 py-0.5 rounded border border-hairline bg-sunken text-[10px] font-mono text-ink-faint">
                  ⌘K
                </kbd>
              </button>
            )}

            <ThemeToggle />

            <a
              href="https://github.com/alpinejs/alpine"
              target="_blank"
              rel="noopener noreferrer"
              aria-label="在 GitHub 上查看 Alpine.js"
              className="hidden sm:inline-flex items-center justify-center w-9 h-9 rounded-control border border-hairline bg-raised text-ink-subtle hover:text-ink hover:border-hairline-strong transition"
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
          <div className="lg:hidden border-t border-hairline bg-canvas/97 backdrop-blur-xl">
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
