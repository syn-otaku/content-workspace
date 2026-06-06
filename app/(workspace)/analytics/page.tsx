"use client"

import { motion } from "framer-motion"
import {
  ResponsiveContainer, BarChart, Bar, LineChart, Line,
  XAxis, YAxis, Tooltip, CartesianGrid,
} from "recharts"

const monthlyData = [
  { month: "12月", views: 28000, engagement: 2100, published: 3 },
  { month: "1月",  views: 32000, engagement: 2400, published: 4 },
  { month: "2月",  views: 27000, engagement: 1900, published: 2 },
  { month: "3月",  views: 38000, engagement: 3100, published: 5 },
  { month: "4月",  views: 43000, engagement: 3400, published: 6 },
  { month: "5月",  views: 48200, engagement: 3841, published: 4 },
]

const topContent = [
  { title: "2026年のSEOトレンド完全ガイド",           views: 12400, engagement: 8.2 },
  { title: "AI活用で変わる中小企業のDX戦略",           views: 9800,  engagement: 7.6 },
  { title: "コンテンツマーケティング ROI測定方法",      views: 7300,  engagement: 6.1 },
  { title: "ソーシャルメディア戦略2026",               views: 6100,  engagement: 5.4 },
  { title: "メールマーケティング自動化の実践",          views: 4900,  engagement: 4.8 },
]

function CustomTooltip({ active, payload, label }: { active?: boolean; payload?: { value: number; dataKey: string }[]; label?: string }) {
  if (!active || !payload?.length) return null
  return (
    <div className="rounded-lg border border-white/[0.10] bg-[#111113] px-3 py-2 text-xs shadow-xl">
      <p className="text-zinc-400 mb-1">{label}</p>
      {payload.map((p) => (
        <p key={p.dataKey} className="text-cyan-400">
          {p.value.toLocaleString()}
        </p>
      ))}
    </div>
  )
}

const kpis = [
  { label: "Total Views",  value: "48.2K", sub: "+12.4% vs 先月", color: "text-cyan-400" },
  { label: "Avg. Read Time", value: "4m 12s", sub: "+0.8min vs 先月", color: "text-emerald-400" },
  { label: "CTR",          value: "3.7%",  sub: "+0.4pt vs 先月", color: "text-blue-400" },
  { label: "Subscribers",  value: "1,284", sub: "+89 vs 先月",    color: "text-violet-400" },
]

export default function AnalyticsPage() {
  return (
    <div className="flex flex-col gap-6">
      <div>
        <h1 className="text-xl font-semibold tracking-tight text-zinc-50">Analytics</h1>
        <p className="mt-1 text-sm text-zinc-500">過去6ヶ月のコンテンツパフォーマンス</p>
      </div>

      {/* KPI row */}
      <div className="grid grid-cols-2 gap-3 lg:grid-cols-4">
        {kpis.map((k, i) => (
          <motion.div
            key={k.label}
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.25, delay: i * 0.06, ease: "easeOut" }}
            className="rounded-xl border border-white/[0.08] bg-[#111113] px-4 py-4"
            style={{ boxShadow: "0 1px 2px rgba(0,0,0,0.5),0 6px 20px rgba(0,0,0,0.18),inset 0 1px 0 rgba(255,255,255,0.06)" }}
          >
            <p className={`text-2xl font-semibold tabular-nums ${k.color}`}>{k.value}</p>
            <p className="mt-1 text-[11px] font-medium uppercase tracking-widest text-zinc-500">{k.label}</p>
            <p className="mt-2 text-[10px] text-emerald-400">{k.sub}</p>
          </motion.div>
        ))}
      </div>

      {/* Charts */}
      <div className="grid grid-cols-1 gap-4 lg:grid-cols-2">
        {/* Views bar chart */}
        <motion.div
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.3, delay: 0.2 }}
          className="rounded-xl border border-white/[0.08] bg-[#111113] p-5"
          style={{ boxShadow: "0 1px 2px rgba(0,0,0,0.5),0 6px 20px rgba(0,0,0,0.18),inset 0 1px 0 rgba(255,255,255,0.06)" }}
        >
          <h2 className="text-sm font-semibold text-zinc-200 mb-1">月別ビュー数</h2>
          <p className="text-[11px] text-zinc-500 mb-4">過去6ヶ月</p>
          <ResponsiveContainer width="100%" height={180}>
            <BarChart data={monthlyData} margin={{ top: 4, right: 4, bottom: 0, left: -20 }}>
              <CartesianGrid strokeDasharray="3 3" stroke="rgba(255,255,255,0.04)" />
              <XAxis dataKey="month" tick={{ fontSize: 10, fill: "#52525b" }} axisLine={false} tickLine={false} />
              <YAxis tick={{ fontSize: 10, fill: "#52525b" }} axisLine={false} tickLine={false} tickFormatter={(v) => `${v / 1000}K`} />
              <Tooltip content={<CustomTooltip />} />
              <Bar dataKey="views" fill="#06b6d4" radius={[4, 4, 0, 0]} opacity={0.85} />
            </BarChart>
          </ResponsiveContainer>
        </motion.div>

        {/* Engagement line chart */}
        <motion.div
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.3, delay: 0.28 }}
          className="rounded-xl border border-white/[0.08] bg-[#111113] p-5"
          style={{ boxShadow: "0 1px 2px rgba(0,0,0,0.5),0 6px 20px rgba(0,0,0,0.18),inset 0 1px 0 rgba(255,255,255,0.06)" }}
        >
          <h2 className="text-sm font-semibold text-zinc-200 mb-1">エンゲージメント推移</h2>
          <p className="text-[11px] text-zinc-500 mb-4">過去6ヶ月</p>
          <ResponsiveContainer width="100%" height={180}>
            <LineChart data={monthlyData} margin={{ top: 4, right: 4, bottom: 0, left: -20 }}>
              <CartesianGrid strokeDasharray="3 3" stroke="rgba(255,255,255,0.04)" />
              <XAxis dataKey="month" tick={{ fontSize: 10, fill: "#52525b" }} axisLine={false} tickLine={false} />
              <YAxis tick={{ fontSize: 10, fill: "#52525b" }} axisLine={false} tickLine={false} />
              <Tooltip content={<CustomTooltip />} />
              <Line type="monotone" dataKey="engagement" stroke="#34d399" strokeWidth={2} dot={false} activeDot={{ r: 4, fill: "#34d399", strokeWidth: 0 }} />
            </LineChart>
          </ResponsiveContainer>
        </motion.div>
      </div>

      {/* Top content table */}
      <motion.div
        initial={{ opacity: 0, y: 10 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.3, delay: 0.35 }}
        className="rounded-xl border border-white/[0.08] bg-[#111113] overflow-hidden"
        style={{ boxShadow: "0 1px 2px rgba(0,0,0,0.5),0 6px 20px rgba(0,0,0,0.18),inset 0 1px 0 rgba(255,255,255,0.06)" }}
      >
        <div className="flex items-center justify-between px-5 py-4 border-b border-white/[0.06]">
          <h2 className="text-sm font-semibold text-zinc-200">上位コンテンツ</h2>
          <span className="text-[11px] text-zinc-500">5月実績</span>
        </div>
        <table className="w-full text-xs">
          <thead>
            <tr className="border-b border-white/[0.05]">
              <th className="px-5 py-2.5 text-left font-medium text-zinc-600 uppercase tracking-widest text-[10px]">#</th>
              <th className="px-5 py-2.5 text-left font-medium text-zinc-600 uppercase tracking-widest text-[10px]">タイトル</th>
              <th className="px-5 py-2.5 text-right font-medium text-zinc-600 uppercase tracking-widest text-[10px]">Views</th>
              <th className="px-5 py-2.5 text-right font-medium text-zinc-600 uppercase tracking-widest text-[10px]">Eng. Rate</th>
            </tr>
          </thead>
          <tbody>
            {topContent.map((row, i) => (
              <tr key={i} className="border-b border-white/[0.04] hover:bg-white/[0.02] transition-colors">
                <td className="px-5 py-3 text-zinc-600">{i + 1}</td>
                <td className="px-5 py-3 text-zinc-300 max-w-[260px] truncate">{row.title}</td>
                <td className="px-5 py-3 text-right text-zinc-300 tabular-nums">{row.views.toLocaleString()}</td>
                <td className="px-5 py-3 text-right text-emerald-400 tabular-nums">{row.engagement}%</td>
              </tr>
            ))}
          </tbody>
        </table>
      </motion.div>
    </div>
  )
}
