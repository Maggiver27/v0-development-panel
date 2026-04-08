'use client'

import { 
  ResizablePanelGroup, 
  ResizablePanel, 
  ResizableHandle 
} from '@/components/ui/resizable'
import { TopMenuBar } from '@/components/arix/top-menu-bar'
import { AgentsSidebar } from '@/components/arix/agents-sidebar'
import { MainWorkspace } from '@/components/arix/main-workspace'
import { SessionPanel } from '@/components/arix/session-panel'
import { ExplorerPanel } from '@/components/arix/explorer-panel'
import { ThemeStrip } from '@/components/arix/theme-strip'

export default function ARIXWorkbench() {
  return (
    <div className="h-screen w-screen flex flex-col bg-[var(--arix-bg-deep)] overflow-hidden">
      {/* Top Menu Bar */}
      <TopMenuBar />

      {/* Main Content Area */}
      <div className="flex-1 min-h-0">
        <ResizablePanelGroup direction="horizontal" className="h-full">
          {/* Left: Agents Sidebar */}
          <ResizablePanel 
            defaultSize={14} 
            minSize={10} 
            maxSize={25}
            className="min-w-[180px]"
          >
            <AgentsSidebar />
          </ResizablePanel>

          <ResizableHandle className="w-px bg-[var(--arix-border-subtle)] hover:bg-[var(--arix-accent-blue)] transition-colors" />

          {/* Center: Main Workspace */}
          <ResizablePanel defaultSize={48} minSize={30}>
            <MainWorkspace />
          </ResizablePanel>

          <ResizableHandle className="w-px bg-[var(--arix-border-subtle)] hover:bg-[var(--arix-accent-blue)] transition-colors" />

          {/* Right: Session Panel */}
          <ResizablePanel 
            defaultSize={20} 
            minSize={15} 
            maxSize={30}
            className="min-w-[200px]"
          >
            <SessionPanel />
          </ResizablePanel>

          <ResizableHandle className="w-px bg-[var(--arix-border-subtle)] hover:bg-[var(--arix-accent-blue)] transition-colors" />

          {/* Far Right: Explorer Panel */}
          <ResizablePanel 
            defaultSize={18} 
            minSize={12} 
            maxSize={25}
            className="min-w-[180px]"
          >
            <ExplorerPanel />
          </ResizablePanel>
        </ResizablePanelGroup>
      </div>

      {/* Bottom Theme Strip */}
      <ThemeStrip />
    </div>
  )
}
