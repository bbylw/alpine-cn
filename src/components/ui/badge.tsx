import React from 'react'
import { cn } from '@/lib/utils'

export interface BadgeProps extends React.HTMLAttributes<HTMLDivElement> {
  /** accent 仅用于需要被强调的语义（如「核心」），其余一律 neutral。全站不出现第二种色相。 */
  variant?: 'accent' | 'neutral'
}

export const Badge: React.FC<BadgeProps> = ({ className, variant = 'neutral', ...props }) => {
  const variants = {
    accent: 'border-accent/25 bg-accent/10 text-accent',
    neutral: 'border-hairline bg-panel text-ink-subtle',
  }
  return (
    <div
      className={cn(
        'inline-flex items-center rounded-full border px-2.5 py-1 text-[11px] font-medium leading-none font-mono tracking-wide',
        variants[variant],
        className
      )}
      {...props}
    />
  )
}
