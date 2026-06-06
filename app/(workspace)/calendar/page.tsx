"use client"

import { useState } from "react"
import { motion } from "framer-motion"
import { ChevronLeft, ChevronRight, Plus, Clock } from "lucide-react"
import { statusConfig } from "@/lib/data"

const DAYS = ["日", "月", "火", "水", "木", "金", "土"]

const events: Record<string, { title: string; status: string; time: string }[]> = {
  "2026-05-30": [{ title: "AI活用で変わる中小企業のDX戦略", status: "scheduled", time: "10:00" }],
  "2026-06-02": [{ title: "週刊ニュースレター #42", status: "scheduled", time: "14:00" }],
  "2026-06-05": [{ title: "動画コンテンツ制作入門ガイド", status: "draft", time: "09:00" }],
  "2026-06-10": [{ title: "2026年下半期コンテンツ計画", status: "draft", time: "11:00" }],
  "2026-06-15": [{ title: "SEOトレンド月次レポート", status: "review", time: "13:00" }],
  "2026-06-20": [{ title: "ソーシャルメディア週次配信", status: "scheduled", time: "09:30" }],
  "2026-06-22": [
    { title: "メールキャンペーン #8", status: "scheduled", time: "10:00" },
    { title: "ブログ投稿：AI自動化入門", status: "draft", time: "15:00" },
  ],
  "2026-06-28": [{ title: "月末振り返りレポート", status: "review", time: "17:00" }],
}

function getDaysInMonth(year: number, month: number) {
  return new Date(year, month + 1, 0).getDate()
}

function getFirstDay(year: number, month: number) {
  return new Date(year, month, 1).getDay()
}

export default function CalendarPage() {
  const [year, setYear] = useState(2026)
  const [month, setMonth] = useState(5) // June
  const [selected, setSelected] = useState<string | null>(null)

  const daysInMonth = getDaysInMonth(year, month)
  const firstDay = getFirstDay(year, month)
  const cells: (number | null)[] = [
    ...Array(firstDay).fill(null),
    ...Array.from({ length: daysInMonth }, (_, i) => i + 1),
  ]
  while (cells.length % 7 !== 0) cells.push(null)

  const prevMonth = () => {
    if (month === 0) { setMonth(11); setYear(y => y - 1) }
    else setMonth(m => m - 1)
  }
  const nextMonth = () => {
    if (month === 11) { setMonth(0); setYear(y => y + 1) }
    else setMonth(m => m + 1)
  }

  const monthLabel = new Date(year, month).toLocaleString("ja-JP", { year: "numeric", month: "long" })

  const selectedKey = selected
  const selectedEvents = selectedKey ? (events[selectedKey] ?? []) : []

  return (
    <div className="flex flex-col gap-6">
      <div className="flex items-end justify-between gap-4">
        <div>
          <h1 className="text-xl font-semibold tracking-tight text-zinc-50">Calendar</h1>
          <p className="mt-1 text-sm text-zinc-500">コンテンツ投稿スケジュール</p>
        </div>
        <button className="flex items-center gap-1.5 rounded-lg bg-cyan-600 hover:bg-cyan-500 px-3 py-1.5 text-xs font-medium text-white transition-colors">
          <Plus className="h-3.5 w-3.5" />
          予定を追加
        </button>
      </div>

      <div className="grid grid-cols-1 gap-4 lg:grid-cols-3">
        {/* Calendar grid */}
        <motion.div
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.3 }}
          className="lg:col-span-2 rounded-xl border border-white/[0.08] bg-[#111113] p-5"
          style={{ boxShadow: "0 1px 2px rgba(0,0,0,0.5),0 6px 20px rgba(0,0,0,0.18),inset 0 1px 0 rgba(255,255,255,0.06)" }}
        >
          {/* Nav */}
          <div className="flex items-center justify-between mb-5">
            <h2 className="text-sm font-semibold text-zinc-200">{monthLabel}</h2>
            <div className="flex items-center gap-1">
              <button onClick={prevMonth} className="rounded-md p-1.5 text-zinc-500 hover:text-zinc-300 hover:bg-white/[0.06] transition-colors">
                <ChevronLeft className="h-4 w-4" />
              </button>
              <button onClick={nextMonth} className="rounded-md p-1.5 text-zinc-500 hover:text-zinc-300 hover:bg-white/[0.06] transition-colors">
                <ChevronRight className="h-4 w-4" />
              </button>
            </div>
          </div>

          {/* Day headers */}
          <div className="grid grid-cols-7 mb-2">
            {DAYS.map((d) => (
              <div key={d} className="text-center text-[10px] font-medium uppercase tracking-widest text-zinc-600 py-1">{d}</div>
            ))}
          </div>

          {/* Cells */}
          <div className="grid grid-cols-7 gap-px">
            {cells.map((day, i) => {
              if (!day) return <div key={`e-${i}`} className="h-14 rounded-lg" />
              const key = `${year}-${String(month + 1).padStart(2, "0")}-${String(day).padStart(2, "0")}`
              const dayEvents = events[key] ?? []
              const isSelected = selected === key
              const isToday = key === "2026-06-06"

              return (
                <button
                  key={key}
                  onClick={() => setSelected(isSelected ? null : key)}
                  className={[
                    "relative h-14 rounded-lg p-1.5 text-left transition-colors",
                    isSelected
                      ? "border border-cyan-500/40 bg-cyan-500/10"
                      : "hover:bg-white/[0.04] border border-transparent",
                  ].join(" ")}
                >
                  <span className={[
                    "flex h-5 w-5 items-center justify-center rounded-full text-[11px] font-medium",
                    isToday ? "bg-cyan-500 text-white" : "text-zinc-400",
                  ].join(" ")}>
                    {day}
                  </span>
                  <div className="mt-0.5 flex flex-col gap-0.5">
                    {dayEvents.slice(0, 2).map((ev, j) => (
                      <div
                        key={j}
                        className="truncate rounded text-[8px] px-1 py-0.5 leading-tight"
                        style={{ background: ev.status === "published" ? "rgba(52,211,153,0.2)" : ev.status === "scheduled" ? "rgba(139,92,246,0.2)" : "rgba(255,255,255,0.06)", color: ev.status === "published" ? "#34d399" : ev.status === "scheduled" ? "#a78bfa" : "#71717a" }}
                      >
                        {ev.title}
                      </div>
                    ))}
                    {dayEvents.length > 2 && <span className="text-[8px] text-zinc-600 px-1">+{dayEvents.length - 2}</span>}
                  </div>
                </button>
              )
            })}
          </div>
        </motion.div>

        {/* Sidebar: selected day / upcoming */}
        <motion.div
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.3, delay: 0.1 }}
          className="rounded-xl border border-white/[0.08] bg-[#111113] p-5"
          style={{ boxShadow: "0 1px 2px rgba(0,0,0,0.5),0 6px 20px rgba(0,0,0,0.18),inset 0 1px 0 rgba(255,255,255,0.06)" }}
        >
          <h3 className="text-xs font-semibold text-zinc-300 mb-4">
            {selected ? selected.replace(/-/g, "/") + " の予定" : "今後の予定"}
          </h3>

          {(selected ? selectedEvents : Object.entries(events).flatMap(([k, vs]) => vs.map(v => ({ ...v, date: k })))).length === 0 ? (
            <p className="text-xs text-zinc-600">予定がありません</p>
          ) : (
            <div className="flex flex-col gap-2">
              {(selected
                ? selectedEvents.map(v => ({ ...v, date: selected }))
                : Object.entries(events).sort(([a], [b]) => a.localeCompare(b)).flatMap(([k, vs]) => vs.map(v => ({ ...v, date: k })))
              ).map((ev, i) => {
                const s = statusConfig[ev.status as keyof typeof statusConfig]
                return (
                  <div key={i} className="rounded-lg border border-white/[0.06] bg-white/[0.02] p-3">
                    <div className="flex items-center gap-1.5 mb-1.5">
                      <Clock className="h-3 w-3 text-zinc-600" />
                      <span className="text-[10px] text-zinc-500">{!selected && `${"date" in ev ? ev.date : ""} · `}{ev.time}</span>
                      <span className={`ml-auto inline-flex rounded-full px-1.5 py-0.5 text-[9px] font-medium ${s.color}`}>{s.label}</span>
                    </div>
                    <p className="text-xs text-zinc-300 leading-snug">{ev.title}</p>
                  </div>
                )
              })}
            </div>
          )}
        </motion.div>
      </div>
    </div>
  )
}
