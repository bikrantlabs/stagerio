'use client'

import { useState, useCallback, useRef } from 'react'
import { HexColorPicker } from 'react-colorful'
import { Popover, PopoverContent, PopoverTrigger } from './popover'
import { Button } from './button'
import { Input } from './input'
import { PaletteIcon } from '@phosphor-icons/react'
import { cn } from '@renderer/utils'
import { SOLID_COLOR_SWATCH } from '@renderer/store/editor.store'

export interface ColorPickerProps {
  /** Controlled color value (HEX format + alpha). Omit for uncontrolled usage. */
  value?: SOLID_COLOR_SWATCH
  /** Called whenever the color changes. */
  onChange?: (color: SOLID_COLOR_SWATCH) => void
  onSave?: (color: SOLID_COLOR_SWATCH) => void
  /** Extra Tailwind classes forwarded to the trigger button. */
  triggerClassName?: string
}

// Constant

const CHECKERBOARD_STYLE: React.CSSProperties = {
  backgroundImage:
    'linear-gradient(45deg,#ccc 25%,transparent 25%),linear-gradient(-45deg,#ccc 25%,transparent 25%),linear-gradient(45deg,transparent 75%,#ccc 75%),linear-gradient(-45deg,transparent 75%,#ccc 75%)',
  backgroundSize: '8px 8px',
  backgroundPosition: '0 0, 0 4px, 4px -4px, -4px 0px'
}

// Helpers

function isValidHex(hex: string): boolean {
  const clean = hex.startsWith('#') ? hex : '#' + hex
  return /^#[0-9a-fA-F]{3}$|^#[0-9a-fA-F]{6}$/.test(clean)
}

function normalizeHex(hex: string): string {
  const clean = hex.startsWith('#') ? hex : '#' + hex
  if (/^#[0-9a-fA-F]{6}$/.test(clean)) return clean.toUpperCase()
  if (/^#[0-9a-fA-F]{3}$/.test(clean)) {
    // Expand 3-digit to 6-digit
    const r = clean[1]
    const g = clean[2]
    const b = clean[3]
    return `#${r}${r}${g}${g}${b}${b}`.toUpperCase()
  }
  return '#000000'
}

function clamp(value: number, min: number, max: number): number {
  return Math.min(Math.max(value, min), max)
}

// Alpha Slider

interface AlphaSliderProps {
  hex: string
  alpha: number
  onChange: (alpha: number) => void
}

function AlphaSlider({ hex, alpha, onChange }: AlphaSliderProps) {
  const trackRef = useRef<HTMLDivElement>(null)

  const handlePointer = useCallback(
    (e: React.PointerEvent<HTMLDivElement>) => {
      if (!trackRef.current) return
      const rect = trackRef.current.getBoundingClientRect()
      const x = clamp(e.clientX - rect.left, 0, rect.width)
      onChange(Math.round((x / rect.width) * 100) / 100)
    },
    [onChange]
  )

  const handlePointerDown = (e: React.PointerEvent<HTMLDivElement>) => {
    e.currentTarget.setPointerCapture(e.pointerId)
    handlePointer(e)
  }

  return (
    <div
      ref={trackRef}
      className="relative h-3 rounded-full cursor-pointer select-none"
      style={{
        background: `linear-gradient(to right, transparent, ${hex})`,
        boxShadow: 'inset 0 0 0 1px rgba(0,0,0,0.08)'
      }}
      onPointerDown={handlePointerDown}
      onPointerMove={(e) => {
        if (e.buttons !== 1) return
        handlePointer(e)
      }}
    >
      {/* Checkerboard underneath */}
      <div className="absolute inset-0 rounded-full -z-10" style={CHECKERBOARD_STYLE} />
      {/* Thumb */}
      <div
        className="absolute top-1/2 -translate-y-1/2 w-4 h-4 rounded-full border-2 border-white shadow-md pointer-events-none"
        style={{
          left: `calc(${alpha * 100}% - 8px)`,
          background: hex
        }}
      />
    </div>
  )
}

// Saved Swatches

// function SavedSwatches({ saved, activeColor, onSelect, onAdd }: SavedSwatchesProps) {
//   return (
//     <div>
//       <div className="flex items-center justify-between mb-2">
//         <span className="text-xs font-medium text-muted-foreground">Saved</span>
//         <button
//           onClick={onAdd}
//           className="flex items-center gap-1 text-xs font-medium text-primary hover:opacity-70 transition-opacity"
//         >
//           <span>+</span> Add
//         </button>
//       </div>
//       <div className="flex flex-wrap gap-1.5">
//         {saved.map((color, i) => (
//           <button
//             key={i}
//             onClick={() => onSelect(color)}
//             className={cn(
//               'w-6 h-6 rounded-full border-2 transition-all hover:scale-110 relative overflow-hidden',
//               activeColor.hex.toLowerCase() === color.hex.toLowerCase() &&
//                 activeColor.alpha === color.alpha
//                 ? 'border-primary ring-2 ring-primary/30'
//                 : 'border-transparent'
//             )}
//             title={`${color.hex} - ${Math.round(color.alpha * 100)}%`}
//           >
//             <div className="absolute inset-0" style={CHECKERBOARD_STYLE} />
//             <div
//               className="absolute inset-0 rounded-full"
//               style={{ backgroundColor: color.hex, opacity: color.alpha }}
//             />
//           </button>
//         ))}
//       </div>
//     </div>
//   )
// }

// Color Picker

interface ColorPickerPanelProps {
  color: SOLID_COLOR_SWATCH
  onChange: (color: SOLID_COLOR_SWATCH) => void
  onSave?: (color: SOLID_COLOR_SWATCH) => void
}

function ColorPickerPanel({ color, onChange, onSave }: ColorPickerPanelProps) {
  const [draftInput, setDraftInput] = useState<string | null>(null)
  const [inputError, setInputError] = useState<boolean>(false)

  const normalizedHex = normalizeHex(color.hex)
  const displayValue = draftInput ?? normalizedHex

  function handleHexChange(newHex: string) {
    onChange({ hex: normalizeHex(newHex), alpha: color.alpha })
  }

  function handleAlphaChange(alpha: number) {
    onChange({ hex: color.hex, alpha })
  }

  return (
    <div className="w-70 p-3 space-y-3">
      {/* Color picker */}
      <div className="rounded-lg overflow-hidden">
        <HexColorPicker
          color={normalizedHex}
          style={{ width: '100%' }}
          onChange={handleHexChange}
        />
      </div>

      {/* Alpha slider */}
      <AlphaSlider hex={normalizedHex} alpha={color.alpha} onChange={handleAlphaChange} />

      {/* Color input row */}
      <div className="flex items-center gap-2">
        {/* Live swatch */}
        <div
          className="w-8 h-8 rounded-md shrink-0 border border-border relative overflow-hidden"
          title={`${normalizedHex} - ${Math.round(color.alpha * 100)}%`}
        >
          <div
            className="absolute inset-0"
            style={{
              ...CHECKERBOARD_STYLE,
              backgroundSize: '6px 6px',
              backgroundPosition: '0 0, 0 3px, 3px -3px, -3px 0px'
            }}
          />
          <div
            className="absolute inset-0 rounded-md"
            style={{ backgroundColor: normalizedHex, opacity: color.alpha }}
          />
        </div>

        {/* Color value input */}
        <Input
          className={cn(
            'h-8 text-xs font-mono flex-1',
            inputError && 'border-red-500 focus-visible:ring-red-500'
          )}
          value={displayValue}
          onChange={(e: React.ChangeEvent<HTMLInputElement>) => {
            const value = e.target.value.trim()

            setDraftInput(value)

            // Allow temporary empty state while typing
            if (value === '') {
              setInputError(false)
              return
            }

            if (isValidHex(value)) {
              const normalized = normalizeHex(value)

              onChange({
                hex: normalized,
                alpha: color.alpha
              })

              setInputError(false)
            } else {
              setInputError(true)
            }
          }}
          onBlur={() => {
            // Reset invalid value back to current color
            if (draftInput && !isValidHex(draftInput)) {
              setDraftInput(null)
              setInputError(false)
            } else {
              setDraftInput(null)
            }
          }}
        />

        {/* Alpha percentage */}
        <div className="text-xs text-muted-foreground w-8 text-right">
          {Math.round(color.alpha * 100)}%
        </div>
      </div>

      <Button onClick={() => onSave?.(color)} className={'w-full'} variant="outline">
        <PaletteIcon className="size-4" />
        Save Color
      </Button>
    </div>
  )
}

// ─── Public Component ─────────────────────────────────────────────────────────

export function ColorPicker({ value, onChange, onSave, triggerClassName }: ColorPickerProps) {
  const [internalColor, setInternalColor] = useState<SOLID_COLOR_SWATCH>(
    value ?? { hex: '#7B56D9', alpha: 1 }
  )

  const color = value ?? internalColor
  const normalizedHex = normalizeHex(color.hex)

  function handleChange(newColor: SOLID_COLOR_SWATCH) {
    const normalized = { hex: normalizeHex(newColor.hex), alpha: newColor.alpha }
    setInternalColor(normalized)
    onChange?.(normalized)
  }

  return (
    <Popover>
      <PopoverTrigger
        render={
          <Button
            variant="outline"
            className={cn('flex items-center gap-2 h-9 px-3', triggerClassName)}
          >
            {/* Color dot with checkerboard for transparency */}
            <span className="relative w-5 h-5 rounded-full overflow-hidden border border-border flex-shrink-0">
              <span
                className="absolute inset-0"
                style={{
                  ...CHECKERBOARD_STYLE,
                  backgroundSize: '6px 6px',
                  backgroundPosition: '0 0, 0 3px, 3px -3px, -3px 0px'
                }}
              />
              <span
                className="absolute inset-0 rounded-full"
                style={{ backgroundColor: normalizedHex, opacity: color.alpha }}
              />
            </span>
            <span className="ext-xs">Pick a color</span>
          </Button>
        }
      ></PopoverTrigger>
      <PopoverContent className="p-0 w-auto shadow-xl border-border" align="start" sideOffset={8}>
        <ColorPickerPanel color={color} onChange={handleChange} onSave={onSave} />
      </PopoverContent>
    </Popover>
  )
}
