'use client'

import { 
  Plus, ChevronDown, ChevronRight, Edit3, Settings, Folder, FileText,
  Search, FileOutput, Edit, Play, Globe, TestTube, GitBranch, BookOpen,
  Cpu, Sliders, Lock, Database, Plug, Activity, MoreHorizontal, Check, Palette
} from 'lucide-react'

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
import { ScrollArea } from '@/components/ui/scroll-area'

interface SectionProps {
  title: string
  badge?: string
  badgeColor?: string
  action?: React.ReactNode
  children: React.ReactNode
  defaultOpen?: boolean
}

function Section({ title, badge, badgeColor = 'text-[var(--arix-text-tertiary)]', action, children, defaultOpen = true }: SectionProps) {
  return (
    <div className="border-b border-[var(--arix-border-subtle)]">
      <div className="flex items-center justify-between px-3 py-2 hover:bg-[var(--arix-bg-surface)] cursor-pointer">
        <div className="flex items-center gap-2">
          <ChevronDown className="w-3 h-3 text-[var(--arix-text-tertiary)]" />
          <span className="text-[11px] font-medium text-[var(--arix-text-primary)]">{title}</span>
          {badge && (
            <span className={`text-[10px] ${badgeColor}`}>{badge}</span>
          )}
        </div>
        {action}
      </div>
      <div className="px-3 pb-2">
        {children}
      </div>
    </div>
  )
}

export function SessionPanel() {
  return (
    <div className="h-full flex flex-col bg-[var(--arix-bg-panel)] border-l border-[var(--arix-border-subtle)]">
      {/* Header */}
      <div className="shrink-0 px-3 py-2 border-b border-[var(--arix-border-subtle)]">
        <div className="flex items-center justify-between">
          <span className="text-xs font-semibold text-[var(--arix-text-primary)] uppercase tracking-wide">Session</span>
          <div className="flex items-center gap-1">
            <ChevronRight className="w-3.5 h-3.5 text-[var(--arix-text-tertiary)]" />
            <ChevronRight className="w-3.5 h-3.5 text-[var(--arix-text-tertiary)]" />
            <MoreHorizontal className="w-3.5 h-3.5 text-[var(--arix-text-tertiary)]" />
          </div>
        </div>
        <p className="text-[10px] text-[var(--arix-text-tertiary)] mt-0.5">Configure how the agent works in this session.</p>
      </div>

      <ScrollArea className="flex-1">
        {/* Context */}
        <Section 
          title="Context" 
          action={
            <button className="flex items-center gap-1 text-[10px] text-[var(--arix-accent-blue)]">
              <Plus className="w-3 h-3" /> Add
              <ChevronDown className="w-3 h-3" />
            </button>
          }
        >
          <div className="space-y-1">
            <div className="flex items-center gap-2 text-[10px] text-[var(--arix-text-secondary)]">
              <Folder className="w-3 h-3 text-[var(--arix-text-tertiary)]" />
              <span>3 folders, 8 files</span>
            </div>
            <div className="flex items-center gap-2 text-[10px] text-[var(--arix-text-tertiary)] ml-5">
              <span>app/</span>
            </div>
            <div className="flex items-center gap-2 text-[10px] text-[var(--arix-text-tertiary)] ml-5">
              <span>src/</span>
            </div>
            <div className="flex items-center gap-2 text-[10px] text-[var(--arix-text-tertiary)] ml-5">
              <span>tauri.config.json</span>
            </div>
          </div>
        </Section>

        {/* Model */}
        <Section 
          title="Model"
          action={<ChevronDown className="w-3 h-3 text-[var(--arix-text-tertiary)]" />}
        >
          <div className="flex items-center gap-2">
            <div className="flex items-center gap-1.5 px-2 py-1 bg-[var(--arix-bg-surface)] rounded text-[10px] text-[var(--arix-text-primary)]">
              <Cpu className="w-3 h-3 text-[var(--arix-accent-blue)]" />
              ARIX-Dev-1.5
            </div>
            <div className="flex items-center gap-1 px-2 py-1 bg-[var(--arix-bg-surface)] rounded text-[10px] text-[var(--arix-text-tertiary)]">
              <Sliders className="w-3 h-3" />
              Balanced
              <ChevronDown className="w-3 h-3" />
            </div>
          </div>
        </Section>

        {/* Behavior */}
        <Section 
          title="Behavior"
          badge="Custom"
          badgeColor="text-[var(--arix-text-secondary)]"
          action={
            <button className="text-[10px] text-[var(--arix-accent-blue)]">Edit</button>
          }
        >
          <p className="text-[10px] text-[var(--arix-text-tertiary)] leading-relaxed">
            Focus on code quality, tests and clear documentation.
          </p>
        </Section>

        {/* Tools */}
        <Section 
          title="Tools"
          badge="8 enabled"
          action={<ChevronDown className="w-3 h-3 text-[var(--arix-text-tertiary)]" />}
        >
          <div className="grid grid-cols-4 gap-1">
            {[
              { icon: Search, label: 'Search' },
              { icon: FileText, label: 'Read' },
              { icon: Edit, label: 'Edit' },
              { icon: Play, label: 'Run' },
              { icon: Globe, label: 'Web' },
              { icon: TestTube, label: 'Tests' },
              { icon: GitBranch, label: 'Git' },
              { icon: BookOpen, label: 'Docs' },
            ].map((tool) => (
              <button
                key={tool.label}
                className="flex flex-col items-center gap-0.5 p-1.5 text-[var(--arix-text-tertiary)] hover:text-[var(--arix-text-primary)] hover:bg-[var(--arix-bg-surface)] rounded transition-colors"
              >
                <tool.icon className="w-3.5 h-3.5" />
                <span className="text-[8px]">{tool.label}</span>
              </button>
            ))}
          </div>
        </Section>

        {/* Runtime */}
        <Section 
          title="Runtime"
          badge="Local"
          badgeColor="text-[var(--arix-accent-green)]"
          action={<ChevronDown className="w-3 h-3 text-[var(--arix-text-tertiary)]" />}
        >
          <div className="text-[10px] text-[var(--arix-text-tertiary)] space-y-0.5">
            <div>Node 22.3.0 · Rust 1.76.0</div>
          </div>
        </Section>

        {/* Permissions */}
        <Section 
          title="Permissions"
          badge="Sandboxed"
          action={
            <button className="text-[10px] text-[var(--arix-accent-blue)]">Configure</button>
          }
        >
          <div className="flex items-center gap-2 text-[10px] text-[var(--arix-text-tertiary)]">
            <Lock className="w-3 h-3" />
            <span>Read, Write (workspace)</span>
          </div>
        </Section>

        {/* Memory */}
        <Section 
          title="Memory"
          badge="Session scope"
          action={
            <button className="text-[10px] text-[var(--arix-accent-blue)]">Change</button>
          }
        >
          <p className="text-[10px] text-[var(--arix-text-tertiary)]">
            Agent remembers this session only
          </p>
        </Section>

        {/* Integrations */}
        <Section 
          title="Integrations"
          badge="3 connected"
          action={<ChevronDown className="w-3 h-3 text-[var(--arix-text-tertiary)]" />}
        >
          <div className="flex items-center gap-2">
            <div className="w-6 h-6 rounded bg-[var(--arix-bg-surface)] flex items-center justify-center">
              <GitBranch className="w-3.5 h-3.5 text-[var(--arix-text-secondary)]" />
            </div>
            <div className="w-6 h-6 rounded bg-[var(--arix-bg-surface)] flex items-center justify-center">
              <svg viewBox="0 0 24 24" className="w-3.5 h-3.5 text-[#5865F2]" fill="currentColor">
                <path d="M20.317 4.37a19.791 19.791 0 0 0-4.885-1.515.074.074 0 0 0-.079.037c-.21.375-.444.864-.608 1.25a18.27 18.27 0 0 0-5.487 0 12.64 12.64 0 0 0-.617-1.25.077.077 0 0 0-.079-.037A19.736 19.736 0 0 0 3.677 4.37a.07.07 0 0 0-.032.027C.533 9.046-.32 13.58.099 18.057a.082.082 0 0 0 .031.057 19.9 19.9 0 0 0 5.993 3.03.078.078 0 0 0 .084-.028 14.09 14.09 0 0 0 1.226-1.994.076.076 0 0 0-.041-.106 13.107 13.107 0 0 1-1.872-.892.077.077 0 0 1-.008-.128 10.2 10.2 0 0 0 .372-.292.074.074 0 0 1 .077-.01c3.928 1.793 8.18 1.793 12.062 0a.074.074 0 0 1 .078.01c.12.098.246.198.373.292a.077.077 0 0 1-.006.127 12.299 12.299 0 0 1-1.873.892.077.077 0 0 0-.041.107c.36.698.772 1.362 1.225 1.993a.076.076 0 0 0 .084.028 19.839 19.839 0 0 0 6.002-3.03.077.077 0 0 0 .032-.054c.5-5.177-.838-9.674-3.549-13.66a.061.061 0 0 0-.031-.03zM8.02 15.33c-1.183 0-2.157-1.085-2.157-2.419 0-1.333.956-2.419 2.157-2.419 1.21 0 2.176 1.096 2.157 2.42 0 1.333-.956 2.418-2.157 2.418zm7.975 0c-1.183 0-2.157-1.085-2.157-2.419 0-1.333.955-2.419 2.157-2.419 1.21 0 2.176 1.096 2.157 2.42 0 1.333-.946 2.418-2.157 2.418z"/>
              </svg>
            </div>
            <div className="w-6 h-6 rounded bg-[var(--arix-accent-green)]/20 flex items-center justify-center">
              <Plug className="w-3.5 h-3.5 text-[var(--arix-accent-green)]" />
            </div>
          </div>
        </Section>

        {/* Status */}
        <Section 
          title="Status"
          action={<ChevronDown className="w-3 h-3 text-[var(--arix-text-tertiary)]" />}
        >
          <div className="flex items-center gap-2 text-[10px]">
            <span className="w-1.5 h-1.5 rounded-full bg-[var(--arix-accent-green)]"></span>
            <span className="text-[var(--arix-text-secondary)]">Ready for your command</span>
          </div>
        </Section>

        {/* Theme */}
        <Section 
          title="Theme"
          action={<ChevronDown className="w-3 h-3 text-[var(--arix-text-tertiary)]" />}
        >
          <div className="space-y-3">
            <div className="flex items-center gap-2">
              {themeColors.map((theme) => (
                <button
                  key={theme.id}
                  className={`w-5 h-5 rounded-full ${theme.color} flex items-center justify-center transition-transform hover:scale-110 ${
                    theme.active ? 'ring-2 ring-white/30 ring-offset-1 ring-offset-[var(--arix-bg-panel)]' : ''
                  }`}
                >
                  {theme.active && <Check className="w-2.5 h-2.5 text-white" />}
                </button>
              ))}
            </div>
            <p className="text-[9px] text-[var(--arix-text-tertiary)]">Accent color for UI elements</p>
          </div>
        </Section>

        {/* Background */}
        <Section 
          title="Background"
          action={<ChevronDown className="w-3 h-3 text-[var(--arix-text-tertiary)]" />}
        >
          <div className="space-y-2">
            <div className="flex items-center gap-2">
              {backgrounds.map((bg) => (
                <button
                  key={bg.id}
                  className={`w-10 h-6 rounded ${bg.preview} border ${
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
            <p className="text-[9px] text-[var(--arix-text-tertiary)]">All colors and backgrounds are fully customizable.</p>
          </div>
        </Section>
      </ScrollArea>
    </div>
  )
}
