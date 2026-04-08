'use client'

import { useState } from 'react'
import { 
  Bot, Zap, Monitor, Plus, X, Terminal as TerminalIcon, 
  AlertCircle, FileOutput, Bug, ChevronDown, Paperclip, Image, Mic,
  Search, FileText, Edit3, Play, Globe, TestTube, GitBranch, BookOpen,
  Check, Send, ArrowRight, MoreHorizontal
} from 'lucide-react'
import { ScrollArea } from '@/components/ui/scroll-area'

const terminalTabs = [
  { id: 'terminal', label: 'TERMINAL', active: true },
  { id: 'problems', label: 'Problems', active: false },
  { id: 'output', label: 'Output', active: false },
  { id: 'debug', label: 'Debug Console', active: false },
]

const terminalOutput = `PS C:\\Megiver-ai> npm run dev

> megiver-ai@0.1.0 dev
> tauri dev

Dev server running at http://localhost:1420/
Tauri v2.0.0 - ready in 532ms
✓ Built successfully in 1.92s

23:35:15 [plugin:tauri] Watching C:\\Megiver-ai\\src-tauri for changes...
23:35:16 [TAURI] Bundling application...
23:35:18 [TAURI] Running app...
:`

const actionButtons = [
  { icon: Search, label: 'Search' },
  { icon: FileText, label: 'Read' },
  { icon: Edit3, label: 'Edit' },
  { icon: Play, label: 'Run' },
  { icon: Globe, label: 'Web' },
  { icon: TestTube, label: 'Tests' },
  { icon: GitBranch, label: 'Git' },
  { icon: BookOpen, label: 'Docs' },
]

const quickActions = [
  { icon: Search, label: 'Add context' },
  { icon: FileText, label: 'Plan' },
  { icon: Edit3, label: 'Build' },
  { icon: Play, label: 'Run' },
  { icon: TestTube, label: 'Test' },
  { icon: BookOpen, label: 'Document' },
]

export function MainWorkspace() {
  const [inputValue, setInputValue] = useState('')

  return (
    <div className="h-full flex flex-col bg-[var(--arix-bg-deep)]">
      {/* Terminal Panel */}
      <div className="h-[180px] shrink-0 flex flex-col border-b border-[var(--arix-border-subtle)]">
        {/* Terminal Tabs */}
        <div className="h-8 flex items-center justify-between px-2 bg-[var(--arix-bg-panel)] border-b border-[var(--arix-border-subtle)]">
          <div className="flex items-center gap-1">
            {terminalTabs.map((tab) => (
              <button
                key={tab.id}
                className={`px-2.5 py-1 text-[11px] rounded transition-colors ${
                  tab.active
                    ? 'bg-[var(--arix-bg-surface)] text-[var(--arix-text-primary)] font-medium'
                    : 'text-[var(--arix-text-tertiary)] hover:text-[var(--arix-text-secondary)]'
                }`}
              >
                {tab.label}
              </button>
            ))}
          </div>
          <div className="flex items-center gap-1">
            <div className="flex items-center gap-1 px-2 py-0.5 bg-[var(--arix-bg-surface)] rounded text-[10px] text-[var(--arix-text-secondary)]">
              <span className="w-1.5 h-1.5 rounded-full bg-red-500"></span>
              powershell
            </div>
            <button className="p-1 text-[var(--arix-text-tertiary)] hover:text-[var(--arix-text-primary)] rounded">
              <Plus className="w-3 h-3" />
            </button>
            <button className="p-1 text-[var(--arix-text-tertiary)] hover:text-[var(--arix-text-primary)] rounded">
              <MoreHorizontal className="w-3 h-3" />
            </button>
          </div>
        </div>

        {/* Terminal Content */}
        <ScrollArea className="flex-1 bg-[var(--arix-bg-deep)]">
          <pre className="p-2 font-mono text-[11px] text-[var(--arix-text-secondary)] whitespace-pre-wrap leading-relaxed">
            <span className="text-[var(--arix-text-tertiary)]">PS C:\Megiver-ai&gt; </span>
            <span className="text-[var(--arix-accent-teal)]">npm</span>
            <span className="text-[var(--arix-text-primary)]"> run dev</span>
            {'\n\n'}
            <span className="text-[var(--arix-text-tertiary)]">&gt; megiver-ai@0.1.0 dev</span>
            {'\n'}
            <span className="text-[var(--arix-text-tertiary)]">&gt; tauri dev</span>
            {'\n\n'}
            <span className="text-[var(--arix-text-secondary)]">Dev server running at </span>
            <span className="text-[var(--arix-accent-blue)]">http://localhost:1420/</span>
            {'\n'}
            <span className="text-[var(--arix-accent-teal)]">Tauri v2.0.0</span>
            <span className="text-[var(--arix-text-secondary)]"> - ready in </span>
            <span className="text-[var(--arix-accent-green)]">532ms</span>
            {'\n'}
            <span className="text-[var(--arix-accent-green)]">✓ Built successfully</span>
            <span className="text-[var(--arix-text-secondary)]"> in </span>
            <span className="text-[var(--arix-accent-green)]">1.92s</span>
            {'\n\n'}
            <span className="text-[var(--arix-text-tertiary)]">23:35:15 </span>
            <span className="text-[var(--arix-accent-blue)]">[plugin:tauri]</span>
            <span className="text-[var(--arix-text-secondary)]"> Watching C:\Megiver-ai\src-tauri for changes...</span>
            {'\n'}
            <span className="text-[var(--arix-text-tertiary)]">23:35:16 </span>
            <span className="text-[var(--arix-accent-orange)]">[TAURI]</span>
            <span className="text-[var(--arix-text-secondary)]"> Bundling application...</span>
            {'\n'}
            <span className="text-[var(--arix-text-tertiary)]">23:35:18 </span>
            <span className="text-[var(--arix-accent-orange)]">[TAURI]</span>
            <span className="text-[var(--arix-text-secondary)]"> Running app...</span>
            {'\n'}
            <span className="text-[var(--arix-text-primary)] animate-pulse">:</span>
          </pre>
        </ScrollArea>
      </div>

      {/* Main Content Area */}
      <div className="flex-1 flex flex-col overflow-hidden">
        {/* Agent Composer */}
        <div className="shrink-0 mx-4 mt-4">
          <div className="bg-[var(--arix-bg-panel)] border border-[var(--arix-border-subtle)] rounded-lg overflow-hidden">
            {/* Composer Header */}
            <div className="flex items-center justify-between px-3 py-2 border-b border-[var(--arix-border-subtle)]">
              <div className="flex items-center gap-2">
                <span className="text-xs font-medium text-[var(--arix-text-primary)]">New Agent</span>
                <X className="w-3.5 h-3.5 text-[var(--arix-text-tertiary)] cursor-pointer hover:text-[var(--arix-text-primary)]" />
              </div>
              <MoreHorizontal className="w-4 h-4 text-[var(--arix-text-tertiary)]" />
            </div>

            {/* Input Area */}
            <div className="p-3">
              <textarea
                value={inputValue}
                onChange={(e) => setInputValue(e.target.value)}
                placeholder="Plan, build, / for commands, @ for context..."
                className="w-full h-16 bg-transparent text-sm text-[var(--arix-text-primary)] placeholder:text-[var(--arix-text-tertiary)] resize-none focus:outline-none"
              />
            </div>

            {/* Composer Controls */}
            <div className="px-3 pb-3 flex items-center justify-between">
              <div className="flex items-center gap-2">
                <button className="flex items-center gap-1.5 px-2.5 py-1.5 bg-[var(--arix-accent-teal)] text-[var(--arix-bg-deep)] text-xs font-medium rounded-md hover:opacity-90 transition-opacity">
                  <Bot className="w-3.5 h-3.5" />
                  Agent
                  <ChevronDown className="w-3 h-3" />
                </button>
                <button className="flex items-center gap-1.5 px-2.5 py-1.5 text-[var(--arix-text-secondary)] text-xs hover:bg-[var(--arix-bg-surface)] rounded-md transition-colors">
                  <Zap className="w-3.5 h-3.5 text-yellow-400" />
                  Auto
                  <ChevronDown className="w-3 h-3" />
                </button>
                <button className="flex items-center gap-1.5 px-2.5 py-1.5 text-[var(--arix-text-secondary)] text-xs hover:bg-[var(--arix-bg-surface)] rounded-md transition-colors">
                  <Monitor className="w-3.5 h-3.5" />
                  Local
                  <ChevronDown className="w-3 h-3" />
                </button>
              </div>
              <div className="flex items-center gap-1">
                <button className="p-1.5 text-[var(--arix-text-tertiary)] hover:text-[var(--arix-text-primary)] rounded transition-colors">
                  <Paperclip className="w-4 h-4" />
                </button>
                <button className="p-1.5 text-[var(--arix-text-tertiary)] hover:text-[var(--arix-text-primary)] rounded transition-colors">
                  <Image className="w-4 h-4" />
                </button>
                <button className="p-1.5 text-[var(--arix-text-tertiary)] hover:text-[var(--arix-text-primary)] rounded transition-colors">
                  <Mic className="w-4 h-4" />
                </button>
              </div>
            </div>

            {/* Quick Actions */}
            <div className="px-3 pb-3 flex items-center justify-between">
              <div className="flex items-center gap-1">
                {quickActions.map((action) => (
                  <button
                    key={action.label}
                    className="flex items-center gap-1 px-2 py-1 text-[10px] text-[var(--arix-text-tertiary)] hover:text-[var(--arix-text-secondary)] hover:bg-[var(--arix-bg-surface)] rounded transition-colors"
                  >
                    <action.icon className="w-3 h-3" />
                    {action.label}
                  </button>
                ))}
              </div>
              <span className="text-[10px] text-[var(--arix-text-tertiary)]">ARIX thinks...</span>
            </div>

            {/* Tool Buttons */}
            <div className="px-3 pb-3 pt-1 border-t border-[var(--arix-border-subtle)] flex items-center gap-1">
              {actionButtons.map((btn) => (
                <button
                  key={btn.label}
                  className="flex flex-col items-center gap-1 px-3 py-2 text-[var(--arix-text-tertiary)] hover:text-[var(--arix-text-primary)] hover:bg-[var(--arix-bg-surface)] rounded transition-colors"
                >
                  <btn.icon className="w-4 h-4" />
                  <span className="text-[9px]">{btn.label}</span>
                </button>
              ))}
            </div>
          </div>
        </div>

        {/* Conversation Area */}
        <ScrollArea className="flex-1 px-4 py-4">
          {/* ARIX Message */}
          <div className="mb-4">
            <div className="flex items-start gap-3">
              <div className="w-6 h-6 rounded-full bg-gradient-to-br from-blue-500 to-teal-400 flex items-center justify-center shrink-0">
                <span className="text-[9px] font-bold text-white">A</span>
              </div>
              <div className="flex-1 min-w-0">
                <div className="flex items-center gap-2 mb-1">
                  <span className="text-xs font-medium text-[var(--arix-text-primary)]">ARIX</span>
                  <span className="text-[10px] text-[var(--arix-text-tertiary)]">23:36</span>
                </div>
                <div className="text-xs text-[var(--arix-text-secondary)] leading-relaxed space-y-2">
                  <p>Przeanalizowałem strukturę projektu. Widzę, że pracujemy nad interfejsem routingu w aplikacji.</p>
                  <p>Oto co mogę dla Ciebie zrobić:</p>
                  <ul className="space-y-1 ml-1">
                    <li className="flex items-center gap-2">
                      <Check className="w-3.5 h-3.5 text-[var(--arix-accent-green)]" />
                      <span>Zoptymalizować logikę routingu</span>
                    </li>
                    <li className="flex items-center gap-2">
                      <Check className="w-3.5 h-3.5 text-[var(--arix-accent-green)]" />
                      <span>Dodać obsługę błędów i fallbacki</span>
                    </li>
                    <li className="flex items-center gap-2">
                      <Check className="w-3.5 h-3.5 text-[var(--arix-accent-green)]" />
                      <span>Poprawić responsywność UI</span>
                    </li>
                  </ul>
                  <p>Powiedz mi, na czym chcesz się skupić w pierwszej kolejności.</p>
                </div>
                <div className="flex items-center gap-3 mt-2 text-[10px] text-[var(--arix-text-tertiary)]">
                  <span className="flex items-center gap-1">
                    <FileText className="w-3 h-3" />
                    3 files analyzed
                  </span>
                  <span className="flex items-center gap-1">
                    ⏱ 2.3s
                  </span>
                  <button className="text-[var(--arix-accent-blue)] hover:underline">Show details</button>
                  <ChevronDown className="w-3 h-3" />
                </div>
              </div>
            </div>
          </div>

          {/* User Message */}
          <div className="mb-4">
            <div className="flex items-start gap-3">
              <div className="w-6 h-6 rounded-full bg-[var(--arix-bg-surface)] flex items-center justify-center shrink-0">
                <span className="text-[9px] font-medium text-[var(--arix-text-secondary)]">You</span>
              </div>
              <div className="flex-1 min-w-0">
                <div className="flex items-center gap-2 mb-1">
                  <span className="text-xs font-medium text-[var(--arix-text-primary)]">You</span>
                  <span className="text-[10px] text-[var(--arix-text-tertiary)]">23:36</span>
                </div>
                <div className="text-xs text-[var(--arix-text-secondary)]">
                  Zoptymalizuj logikę routingu i dodaj lepszą obsługę błędów.
                </div>
              </div>
            </div>
          </div>

          {/* ARIX Response */}
          <div className="mb-4">
            <div className="flex items-start gap-3">
              <div className="w-6 h-6 rounded-full bg-gradient-to-br from-blue-500 to-teal-400 flex items-center justify-center shrink-0">
                <span className="text-[9px] font-bold text-white">A</span>
              </div>
              <div className="flex-1 min-w-0">
                <div className="flex items-center gap-2 mb-1">
                  <span className="text-xs font-medium text-[var(--arix-text-primary)]">ARIX</span>
                  <span className="text-[10px] text-[var(--arix-text-tertiary)]">23:37</span>
                </div>
                <div className="text-xs text-[var(--arix-text-secondary)]">
                  Świetnie. Zaczynam od analizy obecnej implementacji routingu.
                </div>
                <div className="flex items-center gap-2 mt-2">
                  <div className="flex items-center gap-1.5 px-2 py-1 bg-[var(--arix-bg-surface)] rounded text-[10px] text-[var(--arix-accent-blue)]">
                    <div className="w-1.5 h-1.5 rounded-full bg-[var(--arix-accent-blue)] animate-pulse"></div>
                    Running...
                  </div>
                </div>
              </div>
            </div>
          </div>
        </ScrollArea>

        {/* Input Bar */}
        <div className="shrink-0 px-4 pb-4">
          <div className="flex items-center gap-2 px-3 py-2 bg-[var(--arix-bg-panel)] border border-[var(--arix-border-subtle)] rounded-lg">
            <input
              type="text"
              placeholder="Message ARIX..."
              className="flex-1 bg-transparent text-sm text-[var(--arix-text-primary)] placeholder:text-[var(--arix-text-tertiary)] focus:outline-none"
            />
            <span className="text-[10px] text-[var(--arix-text-tertiary)]">Shift + Enter to new line, Enter to send</span>
            <button className="p-1.5 bg-[var(--arix-accent-teal)] text-[var(--arix-bg-deep)] rounded-md hover:opacity-90 transition-opacity">
              <Send className="w-4 h-4" />
            </button>
          </div>
        </div>
      </div>
    </div>
  )
}
