"use client"

import { useState } from "react"
import { motion } from "framer-motion"
import { Sparkles, TrendingUp, Lightbulb, FileText, Zap, ArrowRight } from "lucide-react"
import { useToast } from "@/components/ui/toast"

const insights = [
  {
    icon: TrendingUp,
    title: "エンゲージメント急上昇の予兆",
    body: "過去14日間のデータを分析した結果、火曜日10時台に投稿したコンテンツのエンゲージメントが他の時間帯の2.3倍になっています。次回投稿のスケジュールを調整することをお勧めします。",
    action: "スケジュール調整",
    color: "emerald",
  },
  {
    icon: Lightbulb,
    title: "SEO機会を検出",
    body: "「AI コンテンツ 自動化」というキーワードで月間9,800件の検索があるにも関わらず、競合度が低い状態です。このトピックで記事を作成すると検索流入増加が見込めます。",
    action: "記事を作成",
    color: "cyan",
  },
  {
    icon: FileText,
    title: "コンテンツギャップを発見",
    body: "競合他社は「中小企業のDX」に関連するコンテンツを月4本以上公開していますが、あなたのサイトでは月1本にとどまっています。発行頻度を上げることで差別化が図れます。",
    action: "計画を立てる",
    color: "violet",
  },
]

const automations = [
  { title: "毎週月曜にパフォーマンスレポートを生成",      status: "active",   runs: 12 },
  { title: "ドラフト完成時にSEOチェックを自動実行",       status: "active",   runs: 8 },
  { title: "公開7日後にSNS二次投稿をスケジュール",        status: "paused",   runs: 3 },
  { title: "月末に上位コンテンツをメールでレポート送信",   status: "active",   runs: 2 },
]

export default function AIAssistantPage() {
  const { toast } = useToast()
  const [automationStates, setAutomationStates] = useState(automations.map(a => a.status))

  function toggleAutomation(i: number) {
    setAutomationStates(prev => {
      const next = [...prev]
      next[i] = next[i] === "active" ? "paused" : "active"
      toast(next[i] === "active" ? "自動化を有効にしました" : "自動化を一時停止しました", next[i] === "active" ? "success" : "info")
      return next
    })
  }

  return (
    <div className="flex flex-col gap-6">
      <div className="flex items-end justify-between">
        <div>
          <h1 className="text-xl font-semibold tracking-tight text-zinc-50">AI Assistant</h1>
          <p className="mt-1 text-sm text-zinc-500">インサイトと自動化の管理</p>
        </div>
        <div className="flex items-center gap-1.5 rounded-full border border-cyan-500/20 bg-cyan-500/[0.08] px-2.5 py-1 text-[11px] font-medium text-cyan-400">
          <span className="h-1.5 w-1.5 animate-pulse rounded-full bg-cyan-400" />
          AI Active
        </div>
      </div>

      {/* Insights */}
      <div>
        <h2 className="text-xs font-semibold uppercase tracking-widest text-zinc-500 mb-3">AI インサイト</h2>
        <div className="flex flex-col gap-3">
          {insights.map((ins, i) => (
            <motion.div
              key={ins.title}
              initial={{ opacity: 0, x: -10 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.25, delay: i * 0.07 }}
              className="rounded-xl border border-white/[0.08] bg-[#111113] p-5"
              style={{ boxShadow: "0 1px 2px rgba(0,0,0,0.5),0 6px 20px rgba(0,0,0,0.18),inset 0 1px 0 rgba(255,255,255,0.06)" }}
            >
              <div className="flex items-start gap-3">
                <div className={`mt-0.5 flex h-8 w-8 shrink-0 items-center justify-center rounded-xl bg-${ins.color}-500/10 ring-1 ring-${ins.color}-500/20`}>
                  <ins.icon className={`h-4 w-4 text-${ins.color}-400`} />
                </div>
                <div className="flex-1">
                  <p className="text-sm font-semibold text-zinc-100 mb-1.5">{ins.title}</p>
                  <p className="text-[11px] text-zinc-500 leading-relaxed mb-3">{ins.body}</p>
                  <button
                    onClick={() => toast(`「${ins.action}」を実行しました`, "success")}
                    className="flex items-center gap-1 text-[11px] font-medium text-cyan-400 hover:text-cyan-300 transition-colors"
                  >
                    {ins.action} <ArrowRight className="h-3 w-3" />
                  </button>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>

      {/* Automations */}
      <div>
        <h2 className="text-xs font-semibold uppercase tracking-widest text-zinc-500 mb-3">自動化フロー</h2>
        <div className="rounded-xl border border-white/[0.08] bg-[#111113] overflow-hidden"
          style={{ boxShadow: "0 1px 2px rgba(0,0,0,0.5),0 6px 20px rgba(0,0,0,0.18),inset 0 1px 0 rgba(255,255,255,0.06)" }}>
          {automations.map((a, i) => (
            <div
              key={i}
              className={["flex items-center gap-4 px-5 py-4", i < automations.length - 1 ? "border-b border-white/[0.05]" : ""].join(" ")}
            >
              <div className={["flex h-6 w-6 shrink-0 items-center justify-center rounded-md", automationStates[i] === "active" ? "bg-emerald-500/15" : "bg-zinc-700/40"].join(" ")}>
                <Zap className={["h-3 w-3", automationStates[i] === "active" ? "text-emerald-400" : "text-zinc-500"].join(" ")} />
              </div>
              <div className="flex-1 min-w-0">
                <p className="truncate text-sm text-zinc-300">{a.title}</p>
                <p className="text-[10px] text-zinc-600 mt-0.5">{a.runs} 回実行済み</p>
              </div>
              <button
                onClick={() => toggleAutomation(i)}
                className={[
                  "relative inline-flex h-5 w-9 shrink-0 rounded-full border-2 transition-colors duration-200",
                  automationStates[i] === "active" ? "border-emerald-500 bg-emerald-500" : "border-zinc-600 bg-zinc-700",
                ].join(" ")}
              >
                <span className={[
                  "inline-block h-3.5 w-3.5 transform rounded-full bg-white shadow transition-transform duration-200",
                  automationStates[i] === "active" ? "translate-x-3.5" : "translate-x-0",
                ].join(" ")} />
              </button>
            </div>
          ))}
        </div>
      </div>

      <motion.div
        initial={{ opacity: 0, y: 8 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.35 }}
        className="rounded-xl border border-cyan-500/[0.18] bg-gradient-to-b from-cyan-500/[0.06] to-transparent p-5 flex items-center gap-4"
      >
        <Sparkles className="h-6 w-6 text-cyan-400 shrink-0" />
        <div className="flex-1">
          <p className="text-sm font-semibold text-zinc-200">新しい自動化を作成</p>
          <p className="text-[11px] text-zinc-500 mt-0.5">AIがあなたのワークフローに合わせたカスタム自動化を提案します。</p>
        </div>
        <button
          onClick={() => toast("自動化ビルダーを起動しました（デモ）", "info")}
          className="shrink-0 rounded-lg bg-cyan-600 hover:bg-cyan-500 px-3 py-1.5 text-xs font-medium text-white transition-colors"
        >
          作成する
        </button>
      </motion.div>
    </div>
  )
}
