// useShortcuts.ts
// Drop this hook into any page/component to register only the shortcuts
// relevant to that context. The config map drives everything.

import { useEffect, useRef } from 'react'
import { ShortcutAction, loadShortcuts, matchesShortcut } from '../utils/keyboard-shortcuts'

export type ShortcutHandlers = Partial<Record<ShortcutAction, () => void>>

interface UseShortcutsOptions {
  /**
   * Set to false to disable all shortcuts temporarily
   * (e.g. when a modal is open that has its own shortcuts).
   */
  enabled?: boolean
  /**
   * The DOM element to attach the listener to.
   * Defaults to window.
   */
  target?: HTMLElement | null
}

/**
 * Registers keyboard shortcuts for the given handlers.
 *
 * Usage:
 *   useShortcuts({
 *     'open-search': () => setSearchOpen(true),
 *     'save-document': handleSave,
 *   });
 */
export function useShortcuts(handlers: ShortcutHandlers, options: UseShortcutsOptions = {}) {
  const { enabled = true, target = null } = options

  // Keep handlers in a ref so the effect doesn't need to re-run when
  // handler function references change (avoids add/remove listener churn).
  const handlersRef = useRef(handlers)
  useEffect(() => {
    handlersRef.current = handlers
  }, [handlers])

  useEffect(() => {
    if (!enabled) return

    const shortcuts = loadShortcuts() // reads from localStorage + defaults

    const listener = (e: KeyboardEvent) => {
      // Ignore events originating from text inputs unless explicitly wanted
      const tag = (e.target as HTMLElement)?.tagName
      if (['INPUT', 'TEXTAREA', 'SELECT'].includes(tag)) return

      for (const [action, handler] of Object.entries(handlersRef.current) as [
        ShortcutAction,
        (() => void) | undefined
      ][]) {
        const def = shortcuts[action]
        if (!def || def.scope !== 'renderer') continue // main-process ones go via IPC
        if (matchesShortcut(e, def)) {
          e.preventDefault()
          handler?.()
          break // first match wins
        }
      }
    }

    const el: EventTarget = target ?? window
    el.addEventListener('keydown', listener as EventListener)
    return () => el.removeEventListener('keydown', listener as EventListener)
  }, [enabled, target])
}
