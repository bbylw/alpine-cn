import React from 'react'
import { cn } from '@/lib/utils'

export interface ButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  /** accent = 强调实心（深墨字，对比 9.2:1）；light = 浅底深字；outline / ghost / link 为次级。 */
  variant?: 'accent' | 'light' | 'outline' | 'ghost' | 'link'
  size?: 'sm' | 'default' | 'lg' | 'icon'
}

export const Button = React.forwardRef<HTMLButtonElement, ButtonProps>(
  ({ className, variant = 'light', size = 'default', ...props }, ref) => {
    const base =
      'inline-flex items-center justify-center whitespace-nowrap rounded-control text-[13px] font-medium tracking-tight transition-[background-color,border-color,color,transform] duration-150 select-none cursor-pointer active:translate-y-px disabled:opacity-45 disabled:pointer-events-none [&_svg]:shrink-0'

    const variants: Record<string, string> = {
      accent: 'bg-accent text-accent-ink hover:bg-accent/85 font-semibold',
      light: 'bg-ink text-canvas hover:bg-ink/90 font-semibold',
      outline:
        'border border-hairline-strong bg-raised text-ink-muted hover:text-ink hover:border-ink-faint',
      ghost: 'text-ink-muted hover:text-ink hover:bg-white/[0.05]',
      link: 'text-accent underline-offset-4 hover:underline p-0 h-auto rounded-none',
    }

    const sizes: Record<string, string> = {
      sm: 'h-8 px-3 text-[12px] gap-1.5',
      default: 'h-9 px-4 gap-2',
      lg: 'h-10 px-5 text-[14px] gap-2',
      icon: 'h-9 w-9 p-0',
    }

    return <button ref={ref} className={cn(base, variants[variant], sizes[size], className)} {...props} />
  }
)
Button.displayName = 'Button'
