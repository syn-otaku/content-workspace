"use client"

import { motion } from "framer-motion"
import { Eye, Heart, FileCheck, Sparkles, TrendingUp, TrendingDown } from "lucide-react"
import { kpiData } from "@/lib/data"

const iconMap: Record<string, React.ElementType> = { Eye, Heart, FileCheck, Sparkles }

const accentColors = [
  { icon: "text-cyan-400",    dot: "bg-cyan-400" },
  { icon: "text-emerald-400", dot: "bg-emerald-400" },
  { icon: "text-blue-400",    dot: "bg-blue-400" },
  { icon: "text-violet-400",  dot: "bg-violet-400" },
]

export function KPIGrid() {
  return (
    <div className="grid grid-cols-2 gap-3 lg:grid-cols-4">
      {kpiData.map((kpi, i) => {
        const Icon = iconMap[kpi.icon] || Eye
        const accent = accentColors[i % accentColors.length]
        const isPositive = kpi.change >= 0

        return (
          <motion.div
            key={kpi.label}
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.28, delay: i * 0.06, ease: "easeOut" }}
            className="relative rounded-xl border border-white/[0.08] bg-[#111113] px-4 py-4 transition-all duration-150 hover:border-white/[0.13] cursor-default"
            style={{ boxShadow: "0 1px 2px rgba(0,0,0,0.5),0 6px 20px rgba(0,0,0,0.18),inset 0 1px 0 rgba(255,255,255,0.06)" }}
          >
            <p className="text-[26px] font-semibold leading-none tracking-tight tabular-nums text-zinc-50">
              {kpi.value}
            </p>
            <div className="mt-2.5 flex items-center gap-1.5">
              <Icon className={`h-3.5 w-3.5 flex-shrink-0 ${accent.icon}`} />
              <span className="text-[11px] font-medium uppercase tracking-widest text-zinc-500">
                {kpi.label}
              </span>
            </div>
            <div className="mt-3 flex items-center gap-1.5 border-t border-white/[0.05] pt-3">
              <span className={["flex items-center gap-0.5 text-[11px] font-medium tabular-nums", isPositive ? "text-emerald-400" : "text-red-400"].join(" ")}>
                {isPositive ? <TrendingUp className="h-3 w-3" /> : <TrendingDown className="h-3 w-3" />}
                {isPositive ? "+" : ""}{kpi.change}%
              </span>
              <span className="text-[10px] text-zinc-600">vs 先月</span>
            </div>
          </motion.div>
        )
      })}
    </div>
  )
}
