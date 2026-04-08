'use client'

import { Search, Settings, Square, Minus, X, ChevronDown } from 'lucide-react'

const menuItems = ['File', 'Edit', 'Selection', 'View', 'Go', 'Run', 'Terminal', 'Help']

export function TopMenuBar() {
  return (
    <div className="h-9 bg-[var(--arix-bg-panel)] border-b border-[var(--arix-border-subtle)] flex items-center justify-between px-2 select-none shrink-0">
      {/* Left: Logo + Menu */}
      <div className="flex items-center gap-1">
        {/* ARIX Logo */}
        <div className="flex items-center gap-1.5 px-2">
          <div className="w-5 h-5 rounded bg-gradient-to-br from-blue-500 to-teal-400 flex items-center justify-center">
            <span className="text-[10px] font-bold text-white">A</span>
          </div>
          <span className="text-sm font-semibold text-[var(--arix-text-primary)]">ARIX</span>
        </div>
        
        {/* Menu Items */}
        <div className="flex items-center">
          {menuItems.map((item) => (
            <button
              key={item}
              className="px-2 py-1 text-xs text-[var(--arix-text-secondary)] hover:text-[var(--arix-text-primary)] hover:bg-[var(--arix-bg-surface)] rounded transition-colors"
            >
              {item}
            </button>
          ))}
        </div>
      </div>

      {/* Center: Search */}
      <div className="flex-1 max-w-md mx-4">
        <div className="relative">
          <Search className="absolute left-2.5 top-1/2 -translate-y-1/2 w-3.5 h-3.5 text-[var(--arix-text-tertiary)]" />
          <input
            type="text"
            placeholder="Search in project (Ctrl+K)"
            className="w-full h-7 pl-8 pr-3 text-xs bg-[var(--arix-bg-surface)] border border-[var(--arix-border-subtle)] rounded text-[var(--arix-text-secondary)] placeholder:text-[var(--arix-text-tertiary)] focus:outline-none focus:border-[var(--arix-accent-blue)] focus:ring-1 focus:ring-[var(--arix-accent-blue)]/20"
          />
        </div>
      </div>

      {/* Right: Agents Window + Window Controls */}
      <div className="flex items-center gap-2">
        <button className="flex items-center gap-1.5 px-2.5 py-1 text-xs text-[var(--arix-text-secondary)] hover:text-[var(--arix-text-primary)] hover:bg-[var(--arix-bg-surface)] rounded transition-colors">
          Agents Window
          <ChevronDown className="w-3 h-3" />
        </button>
        
        <div className="flex items-center gap-0.5 ml-2">
          <button className="p-1.5 text-[var(--arix-text-tertiary)] hover:text-[var(--arix-text-primary)] hover:bg-[var(--arix-bg-surface)] rounded transition-colors">
            <Square className="w-3 h-3" />
          </button>
          <button className="p-1.5 text-[var(--arix-text-tertiary)] hover:text-[var(--arix-text-primary)] hover:bg-[var(--arix-bg-surface)] rounded transition-colors">
            <Settings className="w-3.5 h-3.5" />
          </button>
        </div>
        
        {/* Window Controls */}
        <div className="flex items-center gap-0.5 ml-1 pl-2 border-l border-[var(--arix-border-subtle)]">
          <button className="p-1.5 text-[var(--arix-text-tertiary)] hover:text-[var(--arix-text-primary)] hover:bg-[var(--arix-bg-surface)] rounded transition-colors">
            <Minus className="w-3.5 h-3.5" />
          </button>
          <button className="p-1.5 text-[var(--arix-text-tertiary)] hover:text-[var(--arix-text-primary)] hover:bg-[var(--arix-bg-surface)] rounded transition-colors">
            <Square className="w-3 h-3" />
          </button>
          <button className="p-1.5 text-[var(--arix-text-tertiary)] hover:text-[var(--arix-text-primary)] hover:bg-red-500/20 hover:text-red-400 rounded transition-colors">
            <X className="w-3.5 h-3.5" />
          </button>
        </div>
      </div>
    </div>
  )
}
