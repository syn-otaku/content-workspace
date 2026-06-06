"use client"

import { motion } from "framer-motion"
import { Edit3, Eye, Trash2, Sparkles } from "lucide-react"
import { drafts, statusConfig } from "@/lib/data"

export function RecentDrafts() {
  return (
    <div>
      <div className="flex items-center justify-between mb-4">
        <h2 className="text-sm font-semibold text-zinc-200">最近のドラフト</h2>
        <button className="text-xs text-cyan-400 hover:text-cyan-300 transition-colors">
          すべて見る →
        </button>
      </div>

      <div className="grid grid-cols-1 gap-3 sm:grid-cols-2 xl:grid-cols-3">
        {drafts.map((draft, i) => {
          const status = statusConfig[draft.status as keyof typeof statusConfig]

          return (
            <motion.div
              key={draft.id}
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.28, delay: 0.1 + i * 0.05, ease: "easeOut" }}
              className="group relative rounded-xl border border-white/[0.08] bg-[#111113] p-4 transition-all duration-150 hover:border-white/[0.13] cursor-pointer"
              style={{ boxShadow: "0 1px 2px rgba(0,0,0,0.5),0 6px 20px rgba(0,0,0,0.18),inset 0 1px 0 rgba(255,255,255,0.06)" }}
            >
              {/* Status badge */}
              <div className="flex items-start justify-between mb-2.5">
                <span className={`inline-flex items-center rounded-full px-2 py-0.5 text-[10px] font-medium ${status.color}`}>
                  {status.label}
                </span>
                {/* Hover actions */}
                <div className="flex items-center gap-1 opacity-0 group-hover:opacity-100 transition-opacity">
                  <button className="rounded p-1 text-zinc-500 hover:text-cyan-400 hover:bg-cyan-400/10 transition-colors">
                    <Sparkles className="h-3 w-3" />
                  </button>
                  <button className="rounded p-1 text-zinc-500 hover:text-zinc-300 hover:bg-white/[0.06] transition-colors">
                    <Eye className="h-3 w-3" />
                  </button>
                  <button className="rounded p-1 text-zinc-500 hover:text-zinc-300 hover:bg-white/[0.06] transition-colors">
                    <Edit3 className="h-3 w-3" />
                  </button>
                  <button className="rounded p-1 text-zinc-500 hover:text-red-400 hover:bg-red-400/10 transition-colors">
                    <Trash2 className="h-3 w-3" />
                  </button>
                </div>
              </div>

              {/* Title */}
              <p className="text-sm font-medium text-zinc-100 leading-snug mb-1.5 line-clamp-2">
                {draft.title}
              </p>

              {/* Snippet */}
              <p className="text-[11px] text-zinc-500 leading-relaxed line-clamp-2 mb-3">
                {draft.snippet}
              </p>

              {/* Footer */}
              <div className="flex items-center justify-between border-t border-white/[0.05] pt-2.5">
                <span className="text-[10px] text-zinc-600">{draft.updatedAt}</span>
                <span className="text-[10px] text-zinc-600">{draft.words.toLocaleString()} words</span>
              </div>
            </motion.div>
          )
        })}
      </div>
    </div>
  )
}
