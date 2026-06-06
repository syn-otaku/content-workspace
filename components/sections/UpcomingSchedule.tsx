"use client"

import { motion } from "framer-motion"
import { CalendarDays, ArrowRight } from "lucide-react"
import { upcoming } from "@/lib/data"

export function UpcomingSchedule() {
  return (
    <motion.div
      initial={{ opacity: 0, y: 10 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.35, delay: 0.25, ease: "easeOut" }}
      className="rounded-xl border border-white/[0.08] bg-[#111113] p-5"
      style={{ boxShadow: "0 1px 2px rgba(0,0,0,0.5),0 6px 20px rgba(0,0,0,0.18),inset 0 1px 0 rgba(255,255,255,0.06)" }}
    >
      <div className="flex items-center justify-between mb-4">
        <div className="flex items-center gap-2">
          <CalendarDays className="h-4 w-4 text-cyan-400" />
          <h2 className="text-sm font-semibold text-zinc-200">公開予定</h2>
        </div>
        <button className="flex items-center gap-1 text-[11px] text-cyan-400 hover:text-cyan-300 transition-colors">
          カレンダーを見る
          <ArrowRight className="h-3 w-3" />
        </button>
      </div>

      <div className="space-y-2">
        {upcoming.map((item, i) => (
          <div
            key={i}
            className="flex items-center gap-3 rounded-lg border border-white/[0.05] bg-white/[0.02] px-3 py-2.5 transition-colors hover:border-white/[0.09] hover:bg-white/[0.04] cursor-pointer"
          >
            <div className="flex flex-col items-center text-center w-8 shrink-0">
              <span className="text-[10px] font-bold text-cyan-400">{item.date}</span>
              <span className="text-[9px] text-zinc-600">{item.time}</span>
            </div>
            <div className="h-full w-px bg-white/[0.07] shrink-0" />
            <p className="text-xs text-zinc-300 line-clamp-1 flex-1">{item.title}</p>
          </div>
        ))}
      </div>
    </motion.div>
  )
}
