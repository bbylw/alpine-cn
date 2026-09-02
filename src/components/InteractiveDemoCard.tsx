import React, { useState } from 'react'
import { motion } from 'motion/react'
import { AlpineMount } from './AlpineMount'
import { CodeBlock } from './CodeBlock'
import { Badge } from './ui/badge'
import { Play, Code2, BookOpen, ArrowUpRight, Lightbulb } from 'lucide-react'
import { cn } from '@/lib/utils'

export interface InteractiveDemoCardProps {
  id: string
  title: string
  syntax: string
  badgeText: string
  badgeVariant?: 'accent' | 'neutral'
  description: string
  code: string
  explanation?: { title: string; content: string }[]
  tips?: string[]
  onOpenInSandbox?: (code: string) => void
  className?: string
}

export const InteractiveDemoCard: React.FC<InteractiveDemoCardProps> = ({
  title,
  syntax,
  badgeText,
  badgeVariant = 'neutral',
  description,
  code,
  explanation,
  tips,
  onOpenInSandbox,
  className,
}) => {
  const [tab, setTab] = useState<'preview' | 'code' | 'explain'>('preview')
  const tabs = [
    { id: 'preview' as const, label: '演示', icon: <Play className="w-3 h-3" /> },
    { id: 'code' as const, label: '源码', icon: <Code2 className="w-3 h-3" /> },
    ...(explanation?.length
      ? [{ id: 'explain' as const, label: '解析', icon: <BookOpen className="w-3 h-3" /> }]
      : []),
  ]

  return (
    <div
      className={cn(
        'rounded-panel border border-hairline bg-panel overflow-hidden transition-colors hover:border-hairline-strong',
        className
      )}
    >
      <div className="px-4 sm:px-5 pt-4 sm:pt-5 pb-4">
        <div className="flex flex-wrap items-start justify-between gap-3">
          <div className="min-w-0 space-y-1.5">
            <div className="flex flex-wrap items-center gap-2">
              <h3 className="text-[15px] font-semibold tracking-tight text-ink">{title}</h3>
              <code className="px-2 py-0.5 rounded-full border border-accent/25 bg-accent/10 text-accent text-[11px] font-mono font-semibold">
                {syntax}
              </code>
              <Badge variant={badgeVariant}>{badgeText}</Badge>
            </div>
            <p className="text-[13px] leading-relaxed text-ink-muted max-w-[62ch]">{description}</p>
          </div>

          {onOpenInSandbox && (
            <button
              onClick={() => onOpenInSandbox(code)}
              className="shrink-0 inline-flex items-center gap-1.5 h-8 px-3 rounded-control border border-hairline-strong bg-raised text-[12px] font-medium text-ink-muted hover:text-ink hover:border-ink-faint transition cursor-pointer active:translate-y-px"
            >
              在实验室打开 <ArrowUpRight className="w-3.5 h-3.5" />
            </button>
          )}
        </div>

        <div className="mt-4 inline-flex p-1 rounded-control bg-sunken border border-hairline gap-1">
          {tabs.map((t) => (
            <button
              key={t.id}
              onClick={() => setTab(t.id)}
              aria-pressed={tab === t.id}
              className={cn(
                'inline-flex items-center gap-1.5 h-7 px-3 rounded-full text-[12px] font-medium transition cursor-pointer',
                tab === t.id ? 'bg-accent text-accent-ink font-semibold' : 'text-ink-subtle hover:text-ink'
              )}
            >
              {t.icon}
              {t.label}
            </button>
          ))}
        </div>
      </div>

      <div className="px-4 sm:px-5 pb-4 sm:pb-5">
        {tab === 'preview' && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.2, ease: [0.16, 1, 0.3, 1] }}
          >
            <div className="rounded-panel border border-hairline bg-sunken p-3 sm:p-4 overflow-hidden relative">
              <span className="absolute right-3 top-2.5 font-mono text-[9.5px] uppercase tracking-[0.16em] text-ink-faint select-none">
                live
              </span>
              <AlpineMount html={code} className="w-full" />
            </div>
          </motion.div>
        )}

        {tab === 'code' && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.2, ease: [0.16, 1, 0.3, 1] }}
          >
            <CodeBlock code={code} language="html" />
          </motion.div>
        )}

        {tab === 'explain' && explanation && (
          <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="grid gap-3">
            {explanation.map((item, i) => (
              <div key={i} className="margin-note">
                <div className="text-[13px] font-semibold text-ink">{item.title}</div>
                <p className="text-[13px] leading-relaxed text-ink-muted mt-0.5">{item.content}</p>
              </div>
            ))}
          </motion.div>
        )}

        {tips && tips.length > 0 && (
          <div className="mt-4 rounded-panel border border-hairline bg-panel p-3.5 flex gap-2.5 contour-stripes">
            <Lightbulb className="w-4 h-4 text-accent shrink-0 mt-0.5" />
            <div className="space-y-1">
              {tips.map((tip, i) => (
                <p key={i} className="text-[12.5px] leading-relaxed text-ink-muted">
                  {tip}
                </p>
              ))}
            </div>
          </div>
        )}
      </div>
    </div>
  )
}
