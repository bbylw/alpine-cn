import React, { createContext, useContext } from 'react'
import { cn } from '@/lib/utils'

interface TabsContextType {
  value: string
  onChange: (value: string) => void
}

const TabsContext = createContext<TabsContextType | undefined>(undefined)

export const Tabs: React.FC<{
  value: string
  onValueChange: (value: string) => void
  className?: string
  children: React.ReactNode
}> = ({ value, onValueChange, className, children }) => {
  return (
    <TabsContext.Provider value={{ value, onChange: onValueChange }}>
      <div className={cn('w-full', className)}>{children}</div>
    </TabsContext.Provider>
  )
}

export const TabsList: React.FC<{
  className?: string
  children: React.ReactNode
}> = ({ className, children }) => {
  return (
    <div
      className={cn(
        'inline-flex h-9 items-center justify-center rounded-panel bg-sunken/90 p-1 text-ink-subtle border border-hairline',
        className
      )}
    >
      {children}
    </div>
  )
}

export const TabsTrigger: React.FC<{
  value: string
  className?: string
  children: React.ReactNode
  icon?: React.ReactNode
}> = ({ value, className, children, icon }) => {
  const ctx = useContext(TabsContext)
  if (!ctx) throw new Error('TabsTrigger must be used within Tabs')
  const isSelected = ctx.value === value

  return (
    <button
      type="button"
      onClick={() => ctx.onChange(value)}
      className={cn(
        'inline-flex items-center justify-center gap-1.5 whitespace-nowrap rounded-md px-3 py-1 text-xs font-medium transition-all duration-150 cursor-pointer select-none',
        isSelected
          ? 'bg-accent text-accent-ink font-semibold border border-accent shadow-sm'
          : 'text-ink-subtle hover:text-ink hover:bg-raised',
        className
      )}
    >
      {icon}
      {children}
    </button>
  )
}

export const TabsContent: React.FC<{
  value: string
  className?: string
  children: React.ReactNode
}> = ({ value, className, children }) => {
  const ctx = useContext(TabsContext)
  if (!ctx) throw new Error('TabsContent must be used within Tabs')
  if (ctx.value !== value) return null

  return <div className={cn('mt-3 outline-none', className)}>{children}</div>
}
