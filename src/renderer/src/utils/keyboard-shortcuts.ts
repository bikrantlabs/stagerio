// shortcutConfig.ts
// Central map of all keyboard shortcuts in the app.
// Modify here to change keys, or add new actions.

export type ShortcutAction =
  | 'open-search'
  | 'save-document'
  | 'toggle-sidebar'
  | 'new-file'
  | 'close-tab'
  | 'go-back'
  | 'go-forward'
  | 'zoom-in'
  | 'zoom-out'
  | 'copy-image'

export interface ShortcutDefinition {
  /** Keys to match, e.g. ['ctrl', 'k'] or ['meta', 'shift', 's'] */
  keys: string[]
  /** Description shown in help/settings UI */
  description: string
  /** Which process handles this: 'renderer' = React, 'main' = Electron main via IPC */
  scope: 'renderer' | 'main'
}

export type ShortcutMap = Record<ShortcutAction, ShortcutDefinition>

const defaultShortcuts: ShortcutMap = {
  'open-search': {
    keys: ['ctrl', 'k'],
    description: 'Open command palette / search',
    scope: 'renderer'
  },
  'copy-image': {
    keys: ['ctrl', 'c'],
    description: 'Copy editedimage to clipboard',
    scope: 'renderer'
  },
  'save-document': {
    keys: ['ctrl', 's'],
    description: 'Save current document',
    scope: 'renderer'
  },
  'toggle-sidebar': {
    keys: ['ctrl', 'b'],
    description: 'Toggle sidebar visibility',
    scope: 'renderer'
  },
  'new-file': {
    keys: ['ctrl', 'n'],
    description: 'Create a new file',
    scope: 'main'
  },
  'close-tab': {
    keys: ['ctrl', 'w'],
    description: 'Close current tab',
    scope: 'renderer'
  },
  'go-back': {
    keys: ['alt', 'ArrowLeft'],
    description: 'Navigate back',
    scope: 'renderer'
  },
  'go-forward': {
    keys: ['alt', 'ArrowRight'],
    description: 'Navigate forward',
    scope: 'renderer'
  },
  'zoom-in': {
    keys: ['ctrl', '='],
    description: 'Zoom in',
    scope: 'main'
  },
  'zoom-out': {
    keys: ['ctrl', '-'],
    description: 'Zoom out',
    scope: 'main'
  }
}

// ---------------------------------------------------------------------------
// Runtime override support
// Loads user-customised shortcuts from localStorage and merges over defaults.
// ---------------------------------------------------------------------------

const STORAGE_KEY = 'app:shortcuts'

export function loadShortcuts(): ShortcutMap {
  try {
    const stored = localStorage.getItem(STORAGE_KEY)
    if (!stored) return defaultShortcuts
    const overrides: Partial<ShortcutMap> = JSON.parse(stored)
    return { ...defaultShortcuts, ...overrides }
  } catch {
    return defaultShortcuts
  }
}

export function saveShortcuts(map: ShortcutMap): void {
  localStorage.setItem(STORAGE_KEY, JSON.stringify(map))
}

export function resetShortcuts(): ShortcutMap {
  localStorage.removeItem(STORAGE_KEY)
  return defaultShortcuts
}

/** Converts a KeyboardEvent into the same format used in ShortcutDefinition.keys */
export function eventToKeys(e: KeyboardEvent): string[] {
  const keys: string[] = []
  if (e.ctrlKey) keys.push('ctrl')
  if (e.metaKey) keys.push('meta')
  if (e.altKey) keys.push('alt')
  if (e.shiftKey) keys.push('shift')
  // Avoid duplicating modifier keys in the key list
  const nonModifiers = ['Control', 'Meta', 'Alt', 'Shift']
  if (!nonModifiers.includes(e.key)) keys.push(e.key)
  return keys
}

/** Returns true if a KeyboardEvent matches a shortcut definition */
export function matchesShortcut(e: KeyboardEvent, def: ShortcutDefinition): boolean {
  const pressed = eventToKeys(e)
  if (pressed.length !== def.keys.length) return false
  return def.keys.every((k) => pressed.includes(k))
}
