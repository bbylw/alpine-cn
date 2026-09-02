import React, { useState, useEffect, Suspense } from 'react'
import { TabId } from '@/types'
import { Header } from '@/components/Header'
import { Footer } from '@/components/Footer'
import { CommandPalette } from '@/components/CommandPalette'
import { initAlpine } from '@/lib/alpine-init'
import { parseRoute, setRoute } from '@/lib/router'

// 路由级代码分割 (Code Splitting)，将 600KB+ 单一大包拆解为按需加载的极小 chunk
const StartHereView = React.lazy(() => import('@/views/StartHereView').then(m => ({ default: m.StartHereView })))
const DirectivesView = React.lazy(() => import('@/views/DirectivesView').then(m => ({ default: m.DirectivesView })))
const MagicsView = React.lazy(() => import('@/views/MagicsView').then(m => ({ default: m.MagicsView })))
const PluginsView = React.lazy(() => import('@/views/PluginsView').then(m => ({ default: m.PluginsView })))
const SandboxView = React.lazy(() => import('@/views/SandboxView').then(m => ({ default: m.SandboxView })))
const ComparisonView = React.lazy(() => import('@/views/ComparisonView').then(m => ({ default: m.ComparisonView })))
const CheatSheetView = React.lazy(() => import('@/views/CheatSheetView').then(m => ({ default: m.CheatSheetView })))

/* 极简骨架加载器：贴合手册纸面与发丝线，加载 chunk 时不闪刺眼白 */
const SuspenseFallback: React.FC = () => (
  <div className="space-y-6 py-6 animate-pulse">
    <div className="h-8 w-48 rounded-control bg-raised border border-hairline" />
    <div className="h-4 w-96 rounded-control bg-raised/60" />
    <div className="h-96 w-full rounded-section bg-sunken border border-hairline" />
  </div>
)

export const App: React.FC = () => {
  const initialRoute = parseRoute()
  const [activeTab, setActiveTab] = useState<TabId>(initialRoute.tab)
  const [activeItemId, setActiveItemId] = useState<string | undefined>(initialRoute.id)
  const [sandboxCode, setSandboxCode] = useState<string | undefined>(undefined)
  const [searchOpen, setSearchOpen] = useState(false)

  useEffect(() => {
    initAlpine()
  }, [])

  // 监听浏览器前进/后退 hash 变化
  useEffect(() => {
    const handleHashChange = () => {
      const r = parseRoute()
      setActiveTab(r.tab)
      setActiveItemId(r.id)
    }

    window.addEventListener('hashchange', handleHashChange)
    return () => window.removeEventListener('hashchange', handleHashChange)
  }, [])

  // 全局快捷键：Cmd+K / Ctrl+K 或按下 '/' (不在输入框聚焦时) 唤起命令面板
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === 'k') {
        e.preventDefault()
        setSearchOpen((prev) => !prev)
      } else if (e.key === '/' && !searchOpen) {
        const target = e.target as HTMLElement | null
        const isInput =
          target?.tagName === 'INPUT' ||
          target?.tagName === 'TEXTAREA' ||
          target?.isContentEditable
        if (!isInput) {
          e.preventDefault()
          setSearchOpen(true)
        }
      }
    }

    window.addEventListener('keydown', handleKeyDown)
    return () => window.removeEventListener('keydown', handleKeyDown)
  }, [searchOpen])

  const go = (tab: TabId, itemId?: string) => {
    setActiveTab(tab)
    setActiveItemId(itemId)
    setRoute(tab, itemId)
    window.scrollTo({ top: 0, behavior: 'smooth' })
  }

  const handleOpenInSandbox = (code: string) => {
    setSandboxCode(code)
    go('sandbox')
  }

  return (
    <div className="min-h-dvh flex flex-col bg-canvas text-ink selection:bg-accent/25">
      {/* 环境层 - 冰川纸上的等高线场，单一强调色，无第二色相、无光斑 */}
      <div aria-hidden className="fixed inset-0 z-0 pointer-events-none overflow-hidden">
        <div className="absolute inset-[-20%] topo-field opacity-70" />
      </div>

      {/* 颗粒 - fixed 独立层 */}
      <div aria-hidden className="grain" />

      <Header
        activeTab={activeTab}
        onTabChange={(tab) => go(tab)}
        onOpenSearch={() => setSearchOpen(true)}
      />

      <main className="relative z-10 flex-1 w-full">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 sm:py-10">
          <Suspense fallback={<SuspenseFallback />}>
            {activeTab === 'start-here' && (
              <StartHereView
                onNavigateToSandbox={handleOpenInSandbox}
                onNavigateToDirectives={() => go('directives')}
              />
            )}
            {activeTab === 'directives' && (
              <DirectivesView
                onOpenInSandbox={handleOpenInSandbox}
                initialActiveId={activeItemId}
              />
            )}
            {activeTab === 'magics' && (
              <MagicsView
                onOpenInSandbox={handleOpenInSandbox}
                initialActiveId={activeItemId}
              />
            )}
            {activeTab === 'plugins' && (
              <PluginsView
                onOpenInSandbox={handleOpenInSandbox}
                initialActiveId={activeItemId}
              />
            )}
            {activeTab === 'sandbox' && <SandboxView initialCode={sandboxCode} />}
            {activeTab === 'comparison' && <ComparisonView />}
            {activeTab === 'cheatsheet' && <CheatSheetView />}
          </Suspense>
        </div>
      </main>

      <Footer />

      {/* Cmd+K 全局极速命令面板 */}
      <CommandPalette
        open={searchOpen}
        onClose={() => setSearchOpen(false)}
        onSelect={(tab, itemId) => go(tab, itemId)}
      />
    </div>
  )
}

export default App
