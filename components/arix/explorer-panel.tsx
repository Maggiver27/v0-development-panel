'use client'

import { 
  ChevronDown, ChevronRight, Folder, FolderOpen, FileText, FileCode, FileJson,
  Settings, Database, MoreHorizontal
} from 'lucide-react'
import { ScrollArea } from '@/components/ui/scroll-area'

interface FileNode {
  name: string
  type: 'folder' | 'file'
  icon?: 'folder' | 'file' | 'code' | 'json' | 'config' | 'env' | 'md'
  children?: FileNode[]
  expanded?: boolean
  color?: string
}

const fileTree: FileNode[] = [
  {
    name: 'MEGIVER-AI',
    type: 'folder',
    expanded: true,
    children: [
      {
        name: 'app',
        type: 'folder',
        expanded: true,
        children: [
          { name: 'core', type: 'folder' },
          { name: 'development', type: 'folder' },
          { name: 'domain', type: 'folder', expanded: true, children: [
            { name: 'event_bus', type: 'folder' },
            { name: 'integrations', type: 'folder' },
            { name: 'interface', type: 'folder', expanded: true, children: [
              { name: 'modules', type: 'folder' },
              { name: 'orchestration', type: 'folder' },
              { name: 'routing', type: 'folder' },
              { name: 'storage', type: 'folder' },
              { name: 'trading', type: 'folder' },
            ]},
            { name: 'main.py', type: 'file', icon: 'code', color: 'text-yellow-400' },
          ]},
          { name: 'build', type: 'folder' },
          { name: 'config', type: 'folder' },
          { name: 'data', type: 'folder' },
          { name: 'dist', type: 'folder' },
          { name: 'docs', type: 'folder' },
          { name: 'logs', type: 'folder' },
          { name: 'packages', type: 'folder' },
          { name: 'sandbox', type: 'folder' },
          { name: 'scripts', type: 'folder' },
          { name: 'tests', type: 'folder' },
          { name: 'var', type: 'folder' },
        ],
      },
      { name: '.env', type: 'file', icon: 'env', color: 'text-yellow-500' },
      { name: '.gitignore', type: 'file', icon: 'config', color: 'text-red-400' },
      { name: '.pre-commit-config.yaml', type: 'file', icon: 'config' },
      { name: 'AEGIS_BLUEPRINT.md', type: 'file', icon: 'md', color: 'text-blue-400' },
      { name: 'AGENTS.md', type: 'file', icon: 'md', color: 'text-blue-400' },
      { name: 'README.md', type: 'file', icon: 'md', color: 'text-blue-400' },
    ],
  },
]

function FileIcon({ node }: { node: FileNode }) {
  const colorClass = node.color || 'text-[var(--arix-text-tertiary)]'
  
  if (node.type === 'folder') {
    return node.expanded ? (
      <FolderOpen className={`w-3.5 h-3.5 text-[var(--arix-accent-blue)]`} />
    ) : (
      <Folder className={`w-3.5 h-3.5 text-[var(--arix-accent-blue)]`} />
    )
  }
  
  switch (node.icon) {
    case 'code':
      return <FileCode className={`w-3.5 h-3.5 ${colorClass}`} />
    case 'json':
      return <FileJson className={`w-3.5 h-3.5 ${colorClass}`} />
    case 'config':
      return <Settings className={`w-3.5 h-3.5 ${colorClass}`} />
    case 'env':
      return <Database className={`w-3.5 h-3.5 ${colorClass}`} />
    case 'md':
      return <FileText className={`w-3.5 h-3.5 ${colorClass}`} />
    default:
      return <FileText className={`w-3.5 h-3.5 ${colorClass}`} />
  }
}

function TreeNode({ node, depth = 0 }: { node: FileNode; depth?: number }) {
  const paddingLeft = depth * 12 + 8
  
  return (
    <div>
      <button
        className={`w-full flex items-center gap-1 py-0.5 pr-2 text-left hover:bg-[var(--arix-bg-surface)] transition-colors`}
        style={{ paddingLeft }}
      >
        {node.type === 'folder' && (
          <ChevronRight 
            className={`w-3 h-3 text-[var(--arix-text-tertiary)] shrink-0 transition-transform ${
              node.expanded ? 'rotate-90' : ''
            }`} 
          />
        )}
        {node.type === 'file' && <span className="w-3" />}
        <FileIcon node={node} />
        <span className={`text-[11px] truncate ${
          node.type === 'folder' 
            ? 'text-[var(--arix-text-primary)]' 
            : 'text-[var(--arix-text-secondary)]'
        }`}>
          {node.name}
        </span>
      </button>
      {node.expanded && node.children && (
        <div>
          {node.children.map((child, index) => (
            <TreeNode key={`${child.name}-${index}`} node={child} depth={depth + 1} />
          ))}
        </div>
      )}
    </div>
  )
}

export function ExplorerPanel() {
  return (
    <div className="h-full flex flex-col bg-[var(--arix-bg-panel)] border-l border-[var(--arix-border-subtle)]">
      {/* Header */}
      <div className="shrink-0 px-3 py-2 border-b border-[var(--arix-border-subtle)]">
        <div className="flex items-center justify-between">
          <span className="text-xs font-semibold text-[var(--arix-text-primary)] uppercase tracking-wide">Explorer</span>
          <div className="flex items-center gap-1">
            <ChevronRight className="w-3.5 h-3.5 text-[var(--arix-text-tertiary)]" />
            <ChevronRight className="w-3.5 h-3.5 text-[var(--arix-text-tertiary)]" />
            <MoreHorizontal className="w-3.5 h-3.5 text-[var(--arix-text-tertiary)]" />
          </div>
        </div>
      </div>

      {/* File Tree */}
      <ScrollArea className="flex-1">
        <div className="py-1">
          {fileTree.map((node, index) => (
            <TreeNode key={`${node.name}-${index}`} node={node} />
          ))}
        </div>
      </ScrollArea>

      {/* Bottom Sections */}
      <div className="shrink-0 border-t border-[var(--arix-border-subtle)]">
        {/* Outline */}
        <div className="border-b border-[var(--arix-border-subtle)]">
          <button className="w-full flex items-center gap-2 px-3 py-2 hover:bg-[var(--arix-bg-surface)]">
            <ChevronRight className="w-3 h-3 text-[var(--arix-text-tertiary)]" />
            <span className="text-[11px] font-medium text-[var(--arix-text-primary)]">OUTLINE</span>
          </button>
        </div>
        
        {/* Timeline */}
        <div>
          <button className="w-full flex items-center gap-2 px-3 py-2 hover:bg-[var(--arix-bg-surface)]">
            <ChevronRight className="w-3 h-3 text-[var(--arix-text-tertiary)]" />
            <span className="text-[11px] font-medium text-[var(--arix-text-primary)]">TIMELINE</span>
          </button>
        </div>
      </div>
    </div>
  )
}
