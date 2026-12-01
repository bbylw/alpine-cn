import Alpine from 'alpinejs'
import collapse from '@alpinejs/collapse'
import focus from '@alpinejs/focus'
import intersect from '@alpinejs/intersect'
import mask from '@alpinejs/mask'
import morph from '@alpinejs/morph'
import persist from '@alpinejs/persist'
import resize from '@alpinejs/resize'
import anchor from '@alpinejs/anchor'
import sort from '@alpinejs/sort'

let isAlpineInitialized = false

export function initAlpine() {
  if (isAlpineInitialized || typeof window === 'undefined') {
    return Alpine
  }

  // Register all 9 official Alpine.js monorepo plugins
  Alpine.plugin(collapse)
  Alpine.plugin(focus)
  Alpine.plugin(intersect)
  Alpine.plugin(mask)
  Alpine.plugin(morph)
  Alpine.plugin(persist)
  Alpine.plugin(resize)
  Alpine.plugin(anchor)
  Alpine.plugin(sort)

  // Configure global stores for inter-component reactive communication
  Alpine.store('app', {
    version: '3.17.6',
    theme: 'dark',
    activeDemo: 'counter',
    counter: 42,
    increment() {
      (this as any).counter++
    },
    notifications: [] as { id: number; text: string; type: 'info' | 'success' | 'warning' }[],
    notify(text: string, type: 'info' | 'success' | 'warning' = 'success') {
      const id = Date.now()
      ;(this as any).notifications.push({ id, text, type })
      setTimeout(() => {
        ;(this as any).notifications = (this as any).notifications.filter((n: any) => n.id !== id)
      }, 3500)
    }
  })

  // Global reusable Alpine.data component
  Alpine.data('dropdownMenu', () => ({
    open: false,
    toggle() {
      ;(this as any).open = !(this as any).open
    },
    close() {
      ;(this as any).open = false
    }
  }))

  window.Alpine = Alpine
  Alpine.start()
  isAlpineInitialized = true

  return Alpine
}

/**
 * Safely initialize or re-initialize Alpine directives inside a specific DOM element.
 */
export function mountAlpineSubtree(el: HTMLElement) {
  const alpine = initAlpine()
  try {
    alpine.initTree(el)
  } catch (err) {
    console.warn('Alpine tree initialization notice:', err)
  }
}

/**
 * Safely tear down Alpine directives and reactive observers inside a DOM element.
 */
export function unmountAlpineSubtree(el: HTMLElement) {
  if (typeof window !== 'undefined' && window.Alpine) {
    try {
      window.Alpine.destroyTree(el)
    } catch (err) {
      console.warn('Alpine tree cleanup notice:', err)
    }
  }
}
