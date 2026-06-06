"use client"

import { useState } from "react"
import { Sidebar } from "@/components/layout/Sidebar"
import { Topbar } from "@/components/layout/Topbar"
import { AIPanel } from "@/components/layout/AIPanel"

export default function WorkspaceLayout({ children }: { children: React.ReactNode }) {
  const [sidebarOpen, setSidebarOpen] = useState(false)
  const [aiPanelOpen, setAiPanelOpen] = useState(false)

  return (
    <div className="relative flex h-screen bg-[#09090b] overflow-hidden">
      <div className="pointer-events-none fixed inset-0 z-0">
        <div className="absolute inset-x-0 top-0 h-[400px] bg-[radial-gradient(ellipse_80%_50%_at_50%_-10%,rgba(6,182,212,0.06),transparent)]" />
      </div>

      <Sidebar open={sidebarOpen} onClose={() => setSidebarOpen(false)} />

      <div className="relative z-10 flex flex-1 flex-col lg:pl-[220px] xl:pr-[300px] overflow-hidden">
        <Topbar
          onMenuClick={() => setSidebarOpen(true)}
          onAiClick={() => setAiPanelOpen(true)}
        />
        <main className="flex-1 overflow-y-auto px-4 py-6 sm:px-6 lg:px-8">
          {children}
        </main>
      </div>

      <AIPanel mobileOpen={aiPanelOpen} onMobileClose={() => setAiPanelOpen(false)} />
    </div>
  )
}
