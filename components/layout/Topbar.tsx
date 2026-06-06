"use client"

import { Search, Bell, Menu, Plus, Sparkles } from "lucide-react"

interface TopbarProps {
  onMenuClick: () => void
  onAiClick?: () => void
}

export function Topbar({ onMenuClick, onAiClick }: TopbarProps) {
  return (
    <header className="sticky top-0 z-30 flex h-14 items-center gap-3 border-b border-white/[0.07] bg-[#09090b]/80 px-4 backdrop-blur-md sm:px-6">
      <button
        onClick={onMenuClick}
        className="rounded-md p-1.5 text-zinc-500 transition-colors hover:text-zinc-300 lg:hidden"
      >
        <Menu className="h-5 w-5" />
      </button>

      {/* Search */}
      <div className="relative flex-1 max-w-sm">
        <Search className="absolute left-3 top-1/2 h-3.5 w-3.5 -translate-y-1/2 text-zinc-500" />
        <input
          type="search"
          placeholder="検索... (⌘K)"
          className="w-full rounded-lg bg-white/[0.04] border border-white/[0.08] pl-9 pr-4 py-2 text-sm text-zinc-300 placeholder:text-zinc-500 focus:bg-white/[0.06] focus:border-cyan-400/50 focus:outline-none transition-all duration-200"
        />
      </div>

      <div className="ml-auto flex items-center gap-2">
        {/* New content button */}
        <button className="flex items-center gap-1.5 rounded-lg bg-cyan-600 hover:bg-cyan-500 px-3 py-1.5 text-xs font-medium text-white transition-colors duration-200 active:scale-[0.97]">
          <Plus className="h-3.5 w-3.5" />
          <span className="hidden sm:block">新規作成</span>
        </button>

        {/* AI panel toggle (mobile only) */}
        <button
          onClick={onAiClick}
          className="relative rounded-md p-1.5 text-zinc-500 transition-colors hover:text-cyan-400 xl:hidden"
          title="AI Assistant"
        >
          <Sparkles className="h-4 w-4" />
          <span className="absolute top-1 right-1 h-1.5 w-1.5 rounded-full bg-cyan-400" />
        </button>

        {/* Notifications */}
        <button className="relative rounded-md p-1.5 text-zinc-500 transition-colors hover:text-zinc-300">
          <Bell className="h-4 w-4" />
          <span className="absolute top-1 right-1 h-1.5 w-1.5 rounded-full bg-cyan-400" />
        </button>

        {/* Avatar */}
        <div className="flex h-7 w-7 items-center justify-center rounded-full bg-gradient-to-br from-cyan-500 to-blue-600 text-xs font-semibold text-white cursor-pointer">
          S
        </div>
      </div>
    </header>
  )
}
