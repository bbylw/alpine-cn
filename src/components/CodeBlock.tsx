import React, { useState } from 'react'
import { Check, Copy, TriangleAlert } from 'lucide-react'
import { cn } from '@/lib/utils'

interface CodeBlockProps {
  code: string
  language?: string
  title?: string
  className?: string
  showLineNumbers?: boolean
}

type CopyState = 'idle' | 'done' | 'error'

export const CodeBlock: React.FC<CodeBlockProps> = ({
  code,
  language = 'html',
  title,
  className,
  showLineNumbers = true,
}) => {
  const [copyState, setCopyState] = useState<CopyState>('idle')
  const lines = code.trim().split('\n')

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(code)
      setCopyState('done')
    } catch {
      setCopyState('error')
    }
    setTimeout(() => setCopyState('idle'), 2000)
  }

  return (
    <div className={cn('rounded-panel border border-hairline bg-sunken overflow-hidden', className)}>
      <div className="flex items-center justify-between gap-3 px-3.5 h-10 border-b border-hairline bg-raised">
        <span className="font-mono text-[11.5px] text-ink-subtle truncate">
          {title ?? language}
        </span>
        <button
          onClick={handleCopy}
          aria-label={copyState === 'done' ? '已复制' : '复制代码'}
          className="inline-flex items-center gap-1.5 h-7 px-2.5 rounded-control border border-hairline bg-panel text-[11.5px] font-medium text-ink-muted hover:text-ink hover:border-hairline-strong transition cursor-pointer active:translate-y-px"
        >
          {copyState === 'done' && <Check className="w-3 h-3 text-accent" />}
          {copyState === 'error' && <TriangleAlert className="w-3 h-3" />}
          {copyState === 'idle' && <Copy className="w-3 h-3" />}
          {copyState === 'done' ? '已复制' : copyState === 'error' ? '复制失败' : '复制'}
        </button>
      </div>

      <div className="overflow-x-auto py-3">
        <pre className="text-[12.5px] leading-[1.75] font-mono">
          <code>
            {lines.map((line, idx) => (
              <div key={idx} className="flex gap-4 px-3.5">
                {showLineNumbers && (
                  <span className="select-none text-right w-5 shrink-0 text-[11px] text-ink-faint tabular-nums">
                    {idx + 1}
                  </span>
                )}
                <span className="whitespace-pre text-ink-muted">{line}</span>
              </div>
            ))}
          </code>
        </pre>
      </div>
    </div>
  )
}
