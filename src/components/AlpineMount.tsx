import React, { useEffect, useRef } from 'react'
import { mountAlpineSubtree, unmountAlpineSubtree } from '@/lib/alpine-init'

interface AlpineMountProps {
  html: string
  className?: string
  style?: React.CSSProperties
  onError?: (err: string) => void
  onMounted?: (el: HTMLElement) => void
}

export const AlpineMount: React.FC<AlpineMountProps> = ({
  html,
  className = '',
  style,
  onError,
  onMounted
}) => {
  const containerRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    const el = containerRef.current
    if (!el) return

    // 卸载并清理上一次的 Alpine 子树，避免内联状态残留与内存泄漏
    unmountAlpineSubtree(el)

    try {
      el.innerHTML = html
      mountAlpineSubtree(el)
      if (onMounted) {
        onMounted(el)
      }
    } catch (err) {
      const msg = err instanceof Error ? err.message : String(err)
      if (onError) {
        onError(msg)
      } else {
        console.warn('AlpineMount render notice:', err)
      }
    }

    return () => {
      unmountAlpineSubtree(el)
      el.innerHTML = ''
    }
  }, [html, onError, onMounted])

  return (
    <div
      ref={containerRef}
      className={className}
      style={style}
    />
  )
}
