import { TabId } from '@/types'

export interface RouteState {
  tab: TabId
  id?: string
}

const VALID_TABS: TabId[] = [
  'start-here',
  'directives',
  'magics',
  'plugins',
  'sandbox',
  'comparison',
  'cheatsheet',
]

/**
 * 解析当前 URL hash，提取 tab 和可选的 item id
 * 例如：#directives?id=x-teleport -> { tab: 'directives', id: 'x-teleport' }
 */
export function parseRoute(): RouteState {
  if (typeof window === 'undefined') {
    return { tab: 'start-here' }
  }

  const hash = window.location.hash.replace(/^#\/?/, '')
  if (!hash) {
    return { tab: 'start-here' }
  }

  const [tabPart, queryPart] = hash.split('?')
  const tab = VALID_TABS.includes(tabPart as TabId) ? (tabPart as TabId) : 'start-here'

  let id: string | undefined
  if (queryPart) {
    const params = new URLSearchParams(queryPart)
    id = params.get('id') || undefined
  }

  return { tab, id }
}

/**
 * 更新 URL hash 并同步浏览器历史
 */
export function setRoute(tab: TabId, id?: string, replace = false) {
  if (typeof window === 'undefined') return

  let newHash = `#${tab}`
  if (id) {
    newHash += `?id=${encodeURIComponent(id)}`
  }

  if (window.location.hash === newHash) return

  if (replace) {
    window.history.replaceState(null, '', newHash)
  } else {
    window.history.pushState(null, '', newHash)
  }
}
