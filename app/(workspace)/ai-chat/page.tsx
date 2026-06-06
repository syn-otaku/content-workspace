"use client"

import { useState, useRef, useEffect } from "react"
import { motion, AnimatePresence } from "framer-motion"
import { Send, Sparkles, RotateCcw } from "lucide-react"

type Message = { role: "user" | "ai"; text: string; id: number }

const QUICK_PROMPTS = [
  "今週公開すべきコンテンツは？",
  "SEOを改善するアドバイスを教えて",
  "エンゲージメントが低い原因は？",
  "来月のコンテンツ計画を作って",
]

const MOCK_REPLIES: Record<string, string> = {
  default0: "良い質問ですね！コンテンツのエンゲージメントを上げるには、冒頭3行で読者の課題を提示することが最も効果的です。あなたのデータでは火曜10時台の投稿がベストパフォーマンスを記録しています。",
  default1: "SEOの観点では、H2/H3見出しにターゲットキーワードを自然に含めることが重要です。現在の記事を分析すると、メタディスクリプションの最適化余地が大きいことが分かります。",
  default2: "読了率を上げるには段落を3文以内にし、箇条書きを積極活用するのが効果的です。また、スマートフォンでのプレビュー確認も必須です。",
  default3: "競合分析によると、あなたのニッチで「AI活用」「自動化」に関するロングテールキーワードが未開拓です。このトピックで月2〜3本書くと、6ヶ月で検索流入が約40%増加する見込みです。",
  default4: "コンテンツカレンダーを最適化するには、週1本の「エバーグリーンコンテンツ」と週2本の「トレンドコンテンツ」のバランスが理想的です。具体的な計画を作りましょうか？",
}

let counter = 0

export default function AIChatPage() {
  const [messages, setMessages] = useState<Message[]>([
    { id: 0, role: "ai", text: "こんにちは！ContentAI アシスタントです。コンテンツ戦略、SEO、スケジュール管理など、何でもお気軽にご質問ください。" },
  ])
  const [input, setInput] = useState("")
  const [loading, setLoading] = useState(false)
  const bottomRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    bottomRef.current?.scrollIntoView({ behavior: "smooth" })
  }, [messages, loading])

  function send(text?: string) {
    const msg = (text ?? input).trim()
    if (!msg || loading) return
    setInput("")
    const id = ++counter
    setMessages(prev => [...prev, { id, role: "user", text: msg }])
    setLoading(true)
    setTimeout(() => {
      const replyKey = `default${id % 5}`
      const reply = MOCK_REPLIES[replyKey] ?? MOCK_REPLIES["default0"]
      setMessages(prev => [...prev, { id: ++counter, role: "ai", text: reply }])
      setLoading(false)
    }, 900)
  }

  function reset() {
    setMessages([{ id: 0, role: "ai", text: "会話をリセットしました。何でもお気軽にどうぞ！" }])
    counter = 0
  }

  return (
    <div className="flex flex-col h-[calc(100vh-8rem)]">
      {/* Header */}
      <div className="flex items-center justify-between mb-4">
        <div>
          <h1 className="text-xl font-semibold tracking-tight text-zinc-50">AI Chat</h1>
          <p className="mt-1 text-sm text-zinc-500">ContentAI アシスタントと対話</p>
        </div>
        <button
          onClick={reset}
          className="flex items-center gap-1.5 rounded-lg border border-white/[0.08] bg-white/[0.04] px-3 py-1.5 text-xs text-zinc-400 hover:text-zinc-200 hover:bg-white/[0.08] transition-colors"
        >
          <RotateCcw className="h-3 w-3" /> リセット
        </button>
      </div>

      {/* Messages */}
      <div className="flex-1 overflow-y-auto rounded-xl border border-white/[0.08] bg-[#111113] p-4 flex flex-col gap-3"
        style={{ boxShadow: "0 1px 2px rgba(0,0,0,0.5),0 6px 20px rgba(0,0,0,0.18),inset 0 1px 0 rgba(255,255,255,0.06)" }}>
        <AnimatePresence initial={false}>
          {messages.map((m) => (
            <motion.div
              key={m.id}
              initial={{ opacity: 0, y: 8 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.2 }}
              className={`flex gap-2.5 ${m.role === "user" ? "flex-row-reverse" : ""}`}
            >
              {m.role === "ai" && (
                <div className="h-7 w-7 shrink-0 flex items-center justify-center rounded-full bg-cyan-500/20 ring-1 ring-cyan-500/30">
                  <Sparkles className="h-3.5 w-3.5 text-cyan-400" />
                </div>
              )}
              <div
                className={[
                  "rounded-2xl px-4 py-2.5 text-sm leading-relaxed max-w-[80%]",
                  m.role === "ai"
                    ? "rounded-tl-none bg-white/[0.04] border border-white/[0.06] text-zinc-300"
                    : "rounded-tr-none bg-cyan-600 text-white",
                ].join(" ")}
              >
                {m.text}
              </div>
            </motion.div>
          ))}
        </AnimatePresence>

        {loading && (
          <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="flex gap-2.5">
            <div className="h-7 w-7 shrink-0 flex items-center justify-center rounded-full bg-cyan-500/20 ring-1 ring-cyan-500/30">
              <Sparkles className="h-3.5 w-3.5 text-cyan-400" />
            </div>
            <div className="rounded-2xl rounded-tl-none bg-white/[0.04] border border-white/[0.06] px-4 py-3 flex items-center gap-1">
              {[0, 1, 2].map(i => (
                <span key={i} className="h-1.5 w-1.5 rounded-full bg-zinc-500 animate-bounce" style={{ animationDelay: `${i * 0.15}s` }} />
              ))}
            </div>
          </motion.div>
        )}

        <div ref={bottomRef} />
      </div>

      {/* Quick prompts */}
      <div className="flex gap-2 mt-3 flex-wrap">
        {QUICK_PROMPTS.map((p) => (
          <button
            key={p}
            onClick={() => send(p)}
            disabled={loading}
            className="rounded-full border border-white/[0.08] bg-white/[0.03] px-3 py-1 text-[11px] text-zinc-400 hover:text-zinc-200 hover:border-white/[0.14] transition-colors disabled:opacity-40"
          >
            {p}
          </button>
        ))}
      </div>

      {/* Input */}
      <div className="mt-3 flex items-center gap-2 rounded-xl border border-white/[0.08] bg-white/[0.04] px-4 py-3 focus-within:border-cyan-400/40 transition-colors">
        <input
          value={input}
          onChange={(e) => setInput(e.target.value)}
          onKeyDown={(e) => e.key === "Enter" && !e.shiftKey && send()}
          placeholder="メッセージを入力... (Enter で送信)"
          className="flex-1 bg-transparent text-sm text-zinc-300 placeholder:text-zinc-600 outline-none"
          disabled={loading}
        />
        <button
          onClick={() => send()}
          disabled={!input.trim() || loading}
          className="rounded-lg bg-cyan-600 hover:bg-cyan-500 disabled:opacity-30 p-1.5 transition-colors"
        >
          <Send className="h-3.5 w-3.5 text-white" />
        </button>
      </div>
    </div>
  )
}
