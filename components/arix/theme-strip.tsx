'use client'

import { Check } from 'lucide-react'

const themeColors = [
  { id: 'blue', color: 'bg-blue-500', active: true },
  { id: 'blue-light', color: 'bg-blue-400', active: false },
  { id: 'green', color: 'bg-green-400', active: false },
  { id: 'yellow', color: 'bg-yellow-400', active: false },
  { id: 'red', color: 'bg-red-400', active: false },
  { id: 'purple', color: 'bg-purple-400', active: false },
]

const backgrounds = [
  { id: 'dark-gradient', active: true, preview: 'bg-gradient-to-br from-slate-900 via-slate-800 to-slate-900' },
  { id: 'dots', active: false, preview: 'bg-slate-900' },
  { id: 'texture', active: false, preview: 'bg-slate-800' },
]

export function ThemeStrip() {
  return (
    <div className="h-10 bg-[var(--arix-bg-panel)] border-t border-[var(--arix-border-subtle)] flex items-center justify-between px-4 shrink-0">
      {/* Theme Label */}
      <div className="flex items-center gap-4">
        <span className="text-[11px] font-medium text-[var(--arix-text-secondary)] uppercase tracking-wide">Theme</span>
        
        {/* Color Options */}
        <div className="flex items-center gap-2">
          {themeColors.map((theme) => (
            <button
              key={theme.id}
              className={`w-6 h-6 rounded-full ${theme.color} flex items-center justify-center transition-transform hover:scale-110 ${
                theme.active ? 'ring-2 ring-white/30 ring-offset-2 ring-offset-[var(--arix-bg-panel)]' : ''
              }`}
            >
              {theme.active && <Check className="w-3 h-3 text-white" />}
            </button>
          ))}
        </div>
      </div>

      {/* Background Options */}
      <div className="flex items-center gap-3">
        <span className="text-[11px] font-medium text-[var(--arix-text-secondary)]">Background</span>
        
        <div className="flex items-center gap-2">
          {backgrounds.map((bg) => (
            <button
              key={bg.id}
              className={`w-14 h-7 rounded ${bg.preview} border ${
                bg.active 
                  ? 'border-[var(--arix-accent-blue)]' 
                  : 'border-[var(--arix-border-subtle)] hover:border-[var(--arix-text-tertiary)]'
              } transition-colors overflow-hidden`}
            >
              {bg.id === 'dots' && (
                <div className="w-full h-full flex items-center justify-center">
                  <div className="w-1 h-1 rounded-full bg-[var(--arix-text-tertiary)]"></div>
                </div>
              )}
            </button>
          ))}
        </div>

        <span className="text-[10px] text-[var(--arix-text-tertiary)] ml-2">All colors and background are fully customizable.</span>
      </div>
    </div>
  )
}
