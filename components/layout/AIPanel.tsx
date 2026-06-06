"use client"

import { useState, useRef, useEffect } from "react"
import { Lightbulb, TrendingUp, MessageSquare, Sparkles, Send, X, Check } from "lucide-react"
import { aiSuggestions } from "@/lib/data"
import { useToast } from "@/components/ui/toast"

const iconMap: Record<string, React.ElementType> = { Lightbulb, TrendingUp, MessageSquare, Sparkles }

type Message = { role: "user" | "ai"; text: string }

const mockReplies = [
  "良い質問ですね！コンテンツのエンゲージメントを上げるには、冒頭の3行で読者の課題を提示するのが効果的です。",
  "SEOの観点では、見出し（H2/H3）にターゲットキーワードを自然に含めることが重要です。",
  "読了率を上げるには、段落を短くし、箇条書きを活用するのがベストプラクティスです。",
  "投稿タイミングとして、火曜〜木曜の朝10時前後が最もエンゲージメントが高い傾向にあります。",
  "内部リンクを2〜3本追加することで、サイト滞在時間が平均1.4倍になるデータがあります。",
]

let replyIndex = 0

interface AIPanelProps {
  mobileOpen?: boolean
  onMobileClose?: () => void
}

export function AIPanel({ mobileOpen = false, onMobileClose }: AIPanelProps) {
  const { toast } = useToast()
  const [messages, setMessages] = useState<Message[]>([
    { role: "ai", text: "こんにちは！コンテンツの改善や新しいアイデアを一緒に考えましょう。" },
  ])
  const [input, setInput] = useState("")
  const [applied, setApplied] = useState<Set<number>>(new Set())
  const bottomRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    bottomRef.current?.scrollIntoView({ behavior: "smooth" })
  }, [messages])

  function send() {
    const text = input.trim()
    if (!text) return
    setInput("")
    setMessages((prev) => [...prev, { role: "user", text }])
    setTimeout(() => {
      const reply = mockReplies[replyIndex % mockReplies.length]
      replyIndex++
      setMessages((prev) => [...prev, { role: "ai", text: reply }])
    }, 800)
  }

  function applysuggestion(i: number, action: string) {
    setApplied((prev) => new Set(prev).add(i))
    toast(`「${action}」を適用しました`, "success")
  }

  const panelContent = (
    <>
      {/* Header */}
      <div className="flex h-14 items-center gap-2 border-b border-white/[0.07] px-4 shrink-0">
        <div className="flex h-6 w-6 items-center justify-center rounded-md bg-cyan-500/20 ring-1 ring-cyan-500/30">
          <Sparkles className="h-3.5 w-3.5 text-cyan-400" />
        </div>
        <span className="text-sm font-semibold text-zinc-200">AI Assistant</span>
        <span className="ml-auto text-[10px] font-medium text-cyan-400 bg-cyan-400/10 px-2 py-0.5 rounded-full">3 new</span>
        {onMobileClose && (
          <button onClick={onMobileClose} className="ml-2 rounded-md p-1 text-zinc-500 hover:text-zinc-300 transition-colors xl:hidden">
            <X className="h-4 w-4" />
          </button>
        )}
      </div>

      {/* Suggestions */}
      <div className="shrink-0 overflow-y-auto p-3 space-y-2 border-b border-white/[0.07] max-h-[45vh]">
        <p className="px-1 text-[10px] font-medium uppercase tracking-widest text-zinc-600 mb-3">Suggestions</p>
        {aiSuggestions.map((s, i) => {
          const Icon = iconMap[s.icon] || Lightbulb
          const isApplied = applied.has(i)
          return (
            <div
              key={i}
              className="rounded-xl border border-white/[0.06] bg-white/[0.02] p-3.5 transition-all duration-150 hover:border-white/[0.10] hover:bg-white/[0.04]"
            >
              <div className="flex items-start gap-2.5 mb-2">
                <div className="flex h-6 w-6 shrink-0 items-center justify-center rounded-md bg-cyan-500/15">
                  <Icon className="h-3.5 w-3.5 text-cyan-400" />
                </div>
                <p className="text-xs font-semibold text-zinc-200 leading-snug">{s.title}</p>
              </div>
              <p className="text-[11px] leading-relaxed text-zinc-500 mb-3">{s.description}</p>
              <button
                onClick={() => applysuggestion(i, s.action)}
                disabled={isApplied}
                className={[
                  "flex items-center gap-1 text-[10px] font-medium px-2.5 py-1 rounded-md transition-colors",
                  isApplied
                    ? "bg-emerald-500/10 text-emerald-400 cursor-default"
                    : "text-cyan-400 bg-cyan-400/10 hover:bg-cyan-400/20",
                ].join(" ")}
              >
                {isApplied ? <><Check className="h-2.5 w-2.5" /> 適用済み</> : s.action}
              </button>
            </div>
          )
        })}
      </div>

      {/* Chat */}
      <div className="flex-1 overflow-y-auto p-3 space-y-2">
        <p className="px-1 text-[10px] font-medium uppercase tracking-widest text-zinc-600 mb-2">AI Chat</p>
        {messages.map((m, i) => (
          <div key={i} className={`flex gap-2 ${m.role === "user" ? "flex-row-reverse" : ""}`}>
            {m.role === "ai" && (
              <div className="h-5 w-5 shrink-0 flex items-center justify-center rounded-full bg-cyan-500/20 text-[8px] font-bold text-cyan-300">AI</div>
            )}
            <div
              className={[
                "rounded-xl p-2.5 text-[11px] leading-relaxed max-w-[85%]",
                m.role === "ai"
                  ? "rounded-tl-none bg-white/[0.04] border border-white/[0.06] text-zinc-400"
                  : "rounded-tr-none bg-cyan-500/15 border border-cyan-500/20 text-cyan-200",
              ].join(" ")}
            >
              {m.text}
            </div>
          </div>
        ))}
        <div ref={bottomRef} />
      </div>

      {/* Input */}
      <div className="border-t border-white/[0.07] p-3 shrink-0">
        <div className="flex items-center gap-2 rounded-xl border border-white/[0.08] bg-white/[0.04] px-3 py-2 focus-within:border-cyan-400/40 transition-colors">
          <input
            type="text"
            value={input}
            onChange={(e) => setInput(e.target.value)}
            onKeyDown={(e) => e.key === "Enter" && send()}
            placeholder="AIに質問する..."
            className="flex-1 bg-transparent text-xs text-zinc-300 placeholder:text-zinc-600 outline-none"
          />
          <button
            onClick={send}
            className="text-zinc-500 hover:text-cyan-400 transition-colors disabled:opacity-30"
            disabled={!input.trim()}
          >
            <Send className="h-3.5 w-3.5" />
          </button>
        </div>
      </div>
    </>
  )

  return (
    <>
      {/* Desktop */}
      <aside className="fixed inset-y-0 right-0 z-20 hidden xl:flex w-[300px] flex-col border-l border-white/[0.07] bg-[#0c0c0e]">
        {panelContent}
      </aside>

      {/* Mobile overlay */}
      {mobileOpen && (
        <div className="xl:hidden">
          <div className="fixed inset-0 z-40 bg-black/60 backdrop-blur-sm" onClick={onMobileClose} />
          <aside className="fixed inset-y-0 right-0 z-50 flex w-[300px] flex-col border-l border-white/[0.07] bg-[#0c0c0e]">
            {panelContent}
          </aside>
        </div>
      )}
    </>
  )
}
