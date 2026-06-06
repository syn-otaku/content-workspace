import { KPIGrid } from "@/components/sections/KPIGrid"
import { RecentDrafts } from "@/components/sections/RecentDrafts"
import { PerformanceChart } from "@/components/sections/PerformanceChart"
import { UpcomingSchedule } from "@/components/sections/UpcomingSchedule"

export default function DashboardPage() {
  return (
    <div className="flex flex-col gap-6">
      {/* Page heading */}
      <div className="flex items-end justify-between gap-4">
        <div>
          <h1 className="text-xl font-semibold tracking-tight text-zinc-50">Dashboard</h1>
          <p className="mt-1 text-sm text-zinc-500">May 2026 · All Content</p>
        </div>
        <div className="flex items-center gap-2">
          <div className="hidden sm:flex items-center gap-1.5 rounded-full border border-cyan-500/20 bg-cyan-500/[0.08] px-2.5 py-1 text-[11px] font-medium text-cyan-400">
            <span className="h-1.5 w-1.5 animate-pulse rounded-full bg-cyan-400" />
            AI Active
          </div>
          <div className="hidden sm:flex items-center gap-1.5 rounded-full border border-white/[0.08] bg-white/[0.03] px-2.5 py-1 text-[11px] text-zinc-500">
            Last 30 days
          </div>
        </div>
      </div>

      {/* KPI cards */}
      <KPIGrid />

      {/* Chart + Schedule 2-col */}
      <div className="grid grid-cols-1 gap-4 lg:grid-cols-3">
        <div className="lg:col-span-2">
          <PerformanceChart />
        </div>
        <div>
          <UpcomingSchedule />
        </div>
      </div>

      {/* Draft grid */}
      <RecentDrafts />

      {/* Footer */}
      <div className="flex items-center justify-between border-t border-white/[0.04] pt-5 pb-2">
        <p className="text-xs text-zinc-700">ContentAI · Workspace</p>
        <p className="text-xs text-zinc-700">Updated May 30, 2026 · 13:30</p>
      </div>
    </div>
  )
}
