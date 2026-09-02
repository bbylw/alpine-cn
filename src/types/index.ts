export type TabId = 
  | 'start-here' 
  | 'directives' 
  | 'magics' 
  | 'plugins' 
  | 'sandbox' 
  | 'comparison' 
  | 'cheatsheet'

export interface FeatureDemo {
  id: string
  name: string
  syntax: string
  badge: string
  description: string
  details: string
  category: 'core' | 'event' | 'binding' | 'lifecycle' | 'structural' | 'magic' | 'plugin'
  code: string
  explanation: {
    title: string
    content: string
  }[]
  tips?: string[]
}

export interface PluginMeta {
  name: string
  pkg: string
  version: string
  description: string
  features: string[]
  code: string
  interactiveDemoHtml: string
}

export interface SandboxPreset {
  id: string
  title: string
  category: string
  description: string
  html: string
}
