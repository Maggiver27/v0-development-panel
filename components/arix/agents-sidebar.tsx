'use client'

import { Search, Plus, X, ChevronRight, Store, GitBranch, MessageCircle, AlertCircle } from 'lucide-react'
import { ScrollArea } from '@/components/ui/scroll-area'

interface AgentSession {
  id: string
  name: string
  time: string
  status?: 'active' | 'idle'
  changes?: string
  icon?: 'git' | 'alert' | 'default'
}

const todaySessions: AgentSession[] = [
  { id: '1', name: 'Fallback configuration in gover...', time: '14:32', icon: 'git', changes: 'Edited tauri.config.json, wait-for-dev...' },
  { id: '2', name: 'Refactor routing logic', time: '11:20', icon: 'git', changes: 'Changes in 3 files' },
  { id: '3', name: 'Add event bus', time: '09:47', icon: 'git', changes: 'Created 2 files' },
  { id: '4', name: 'Improve UI responsiveness', time: '08:15', icon: 'git', changes: 'Changes in 4 files' },
]

const yesterdaySessions: AgentSession[] = [
  { id: '5', name: 'Integrate storage layer', time: '18:33', icon: 'git', changes: 'Added unit tests' },
  { id: '6', name: 'Fix build pipeline', time: '16:12', icon: 'git', changes: 'Changes in 2 files' },
]

const archivedSessions: AgentSession[] = [
  { id: '7', name: 'Initial project setup', time: '2d ago', icon: 'default' },
  { id: '8', name: 'Add authentication', time: '3d ago', icon: 'default' },
  { id: '9', name: 'Database schema', time: '5d ago', icon: 'default' },
]

function SessionItem({ session }: { session: AgentSession }) {
  return (
    <button className="w-full px-2 py-1.5 text-left hover:bg-[var(--arix-bg-surface)] rounded group transition-colors">
      <div className="flex items-start gap-2">
        <div className="mt-0.5">
          {session.icon === 'git' ? (
            <GitBranch className="w-3.5 h-3.5 text-[var(--arix-accent-orange)]" />
          ) : session.icon === 'alert' ? (
            <AlertCircle className="w-3.5 h-3.5 text-[var(--arix-accent-red)]" />
          ) : (
            <MessageCircle className="w-3.5 h-3.5 text-[var(--arix-text-tertiary)]" />
          )}
        </div>
        <div className="flex-1 min-w-0">
          <div className="flex items-center justify-between gap-2">
            <span className="text-xs text-[var(--arix-text-primary)] truncate">{session.name}</span>
            <span className="text-[10px] text-[var(--arix-text-tertiary)] shrink-0">{session.time}</span>
          </div>
          {session.changes && (
            <p className="text-[10px] text-[var(--arix-text-tertiary)] truncate mt-0.5">{session.changes}</p>
          )}
        </div>
      </div>
    </button>
  )
}

function SessionSection({ title, sessions }: { title: string; sessions: AgentSession[] }) {
  return (
    <div className="mb-3">
      <div className="px-2 py-1">
        <span className="text-[10px] font-medium text-[var(--arix-text-tertiary)] uppercase tracking-wide">{title}</span>
      </div>
      <div className="space-y-0.5">
        {sessions.map((session) => (
          <SessionItem key={session.id} session={session} />
        ))}
      </div>
    </div>
  )
}

export function AgentsSidebar() {
  return (
    <div className="h-full flex flex-col bg-[var(--arix-bg-panel)] border-r border-[var(--arix-border-subtle)]">
      {/* Header */}
      <div className="shrink-0 p-2 border-b border-[var(--arix-border-subtle)]">
        <div className="flex items-center justify-between mb-2">
          <div className="flex items-center gap-1.5">
            <span className="text-xs font-semibold text-[var(--arix-text-primary)] uppercase tracking-wide">Agents</span>
            <X className="w-3 h-3 text-[var(--arix-text-tertiary)] cursor-pointer hover:text-[var(--arix-text-primary)]" />
          </div>
          <ChevronRight className="w-3.5 h-3.5 text-[var(--arix-text-tertiary)] rotate-45" />
        </div>
        
        {/* Search */}
        <div className="relative mb-2">
          <input
            type="text"
            placeholder="Search agents..."
            className="w-full h-6 pl-2 pr-16 text-[11px] bg-[var(--arix-bg-surface)] border border-[var(--arix-border-subtle)] rounded text-[var(--arix-text-secondary)] placeholder:text-[var(--arix-text-tertiary)] focus:outline-none focus:border-[var(--arix-accent-blue)]"
          />
          <span className="absolute right-2 top-1/2 -translate-y-1/2 text-[9px] text-[var(--arix-text-tertiary)] bg-[var(--arix-bg-elevated)] px-1 rounded">Ctrl+F</span>
        </div>
        
        {/* New Agent Button */}
        <button className="w-full h-7 flex items-center justify-center gap-1.5 bg-[var(--arix-accent-blue)] hover:bg-[var(--arix-accent-blue)]/90 text-white text-xs font-medium rounded transition-colors">
          <Plus className="w-3.5 h-3.5" />
          New Agent
          <span className="text-[9px] opacity-70 ml-1">Ctrl+N</span>
        </button>
      </div>

      {/* Sessions List */}
      <ScrollArea className="flex-1">
        <div className="p-1">
          <SessionSection title="Today" sessions={todaySessions} />
          <SessionSection title="Yesterday" sessions={yesterdaySessions} />
          <SessionSection title="Archived" sessions={archivedSessions} />
        </div>
      </ScrollArea>

      {/* Bottom: Browse Marketplace */}
      <div className="shrink-0 p-2 border-t border-[var(--arix-border-subtle)]">
        <button className="w-full flex items-center gap-2 px-2 py-1.5 text-xs text-[var(--arix-text-secondary)] hover:text-[var(--arix-text-primary)] hover:bg-[var(--arix-bg-surface)] rounded transition-colors">
          <Store className="w-3.5 h-3.5" />
          Browse Marketplace
        </button>
      </div>

      {/* Status Bar */}
      <div className="shrink-0 px-2 py-1 border-t border-[var(--arix-border-subtle)] flex items-center gap-2">
        <X className="w-3 h-3 text-[var(--arix-text-tertiary)]" />
        <div className="flex items-center gap-1">
          <div className="w-4 h-4 rounded-full bg-gradient-to-br from-blue-500 to-teal-400 flex items-center justify-center">
            <span className="text-[8px] font-bold text-white">A</span>
          </div>
          <span className="text-[10px] text-[var(--arix-text-secondary)]">ARIX</span>
          <ChevronRight className="w-3 h-3 text-[var(--arix-text-tertiary)] rotate-90" />
        </div>
        <GitBranch className="w-3 h-3 text-[var(--arix-text-tertiary)]" />
        <span className="text-[10px] text-[var(--arix-text-secondary)]">main</span>
        <ChevronRight className="w-3 h-3 text-[var(--arix-text-tertiary)] rotate-90" />
        <div className="flex items-center gap-2 ml-auto">
          <span className="flex items-center gap-1 text-[10px] text-[var(--arix-text-tertiary)]">
            <AlertCircle className="w-3 h-3" /> 0
          </span>
          <span className="flex items-center gap-1 text-[10px] text-[var(--arix-text-tertiary)]">
            <AlertCircle className="w-3 h-3" /> 0
          </span>
        </div>
      </div>
    </div>
  )
}
