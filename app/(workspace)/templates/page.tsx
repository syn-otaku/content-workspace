"use client"

import { motion } from "framer-motion"
import { useState } from "react"
import { Sparkles, FileText, BarChart2, Mail, MessageSquare, BookOpen, Zap, Star, Search } from "lucide-react"
import { useToast } from "@/components/ui/toast"

const templates = [
  { id: "1", icon: FileText,    title: "SEO記事テンプレート",       category: "Blog",       desc: "検索上位を狙うための構成と見出し設計が完成済み。内部リンク・メタ設定ガイド付き。", stars: 342, popular: true },
  { id: "2", icon: Mail,        title: "メールニュースレター",        category: "Email",      desc: "開封率を高めるサブジェクトライン例と本文構成。CTA配置のベストプラクティス。", stars: 218, popular: false },
  { id: "3", icon: BarChart2,   title: "ケーススタディ",              category: "Long-form",  desc: "顧客の課題→解決策→成果の流れを伝えるストーリー構成テンプレート。", stars: 195, popular: false },
  { id: "4", icon: MessageSquare, title: "SNS投稿 (X/Instagram)",  category: "Social",     desc: "プラットフォーム別の最適文字数・ハッシュタグ戦略込みのSNS投稿テンプレ。", stars: 410, popular: true },
  { id: "5", icon: BookOpen,    title: "ハウツーガイド",              category: "Blog",       desc: "ステップバイステップ形式で読者を誘導する解説記事の構成。スクリーンショット配置ガイド付き。", stars: 276, popular: false },
  { id: "6", icon: Zap,         title: "製品ランディングページ",       category: "Landing",    desc: "ヒーロー→ベネフィット→社会的証明→CTAの鉄板LP構成。CVR最大化設計。", stars: 389, popular: true },
  { id: "7", icon: Sparkles,    title: "AI生成コンテンツ補正テンプレ", category: "AI-assist",  desc: "AI出力をヒューマンライクに整えるための編集チェックリスト・プロンプト付き。", stars: 503, popular: true },
  { id: "8", icon: FileText,    title: "月次レポート",                category: "Report",     desc: "KPI・施策振り返り・来月計画を一枚でまとめる報告書テンプレート。", stars: 167, popular: false },
]

const categories = ["All", "Blog", "Email", "Social", "Long-form", "Landing", "AI-assist", "Report"]

export default function TemplatesPage() {
  const { toast } = useToast()
  const [cat, setCat] = useState("All")
  const [query, setQuery] = useState("")

  const filtered = templates.filter(t =>
    (cat === "All" || t.category === cat) &&
    t.title.toLowerCase().includes(query.toLowerCase())
  )

  return (
    <div className="flex flex-col gap-6">
      <div>
        <h1 className="text-xl font-semibold tracking-tight text-zinc-50">Templates</h1>
        <p className="mt-1 text-sm text-zinc-500">{templates.length} 種類のコンテンツテンプレート</p>
      </div>

      {/* Toolbar */}
      <div className="flex flex-wrap items-center gap-3">
        <div className="relative flex-1 min-w-[180px] max-w-xs">
          <Search className="absolute left-3 top-1/2 h-3.5 w-3.5 -translate-y-1/2 text-zinc-500" />
          <input
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="テンプレートを検索..."
            className="w-full rounded-lg border border-white/[0.08] bg-white/[0.04] pl-9 pr-4 py-2 text-sm text-zinc-300 placeholder:text-zinc-500 focus:border-cyan-400/50 focus:outline-none transition-colors"
          />
        </div>
        <div className="flex flex-wrap items-center gap-1.5">
          {categories.map((c) => (
            <button
              key={c}
              onClick={() => setCat(c)}
              className={[
                "rounded-full px-3 py-1 text-[11px] font-medium transition-colors",
                cat === c
                  ? "bg-cyan-500/20 text-cyan-300 ring-1 ring-cyan-500/30"
                  : "text-zinc-500 hover:text-zinc-300 hover:bg-white/[0.04]",
              ].join(" ")}
            >
              {c}
            </button>
          ))}
        </div>
      </div>

      <div className="grid grid-cols-1 gap-3 sm:grid-cols-2 xl:grid-cols-3">
        {filtered.map((t, i) => (
          <motion.div
            key={t.id}
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.25, delay: i * 0.04 }}
            className="group relative rounded-xl border border-white/[0.08] bg-[#111113] p-5 hover:border-white/[0.13] transition-all duration-150"
            style={{ boxShadow: "0 1px 2px rgba(0,0,0,0.5),0 6px 20px rgba(0,0,0,0.18),inset 0 1px 0 rgba(255,255,255,0.06)" }}
          >
            {t.popular && (
              <span className="absolute top-3 right-3 text-[9px] font-semibold bg-amber-500/20 text-amber-300 border border-amber-500/20 rounded-full px-2 py-0.5">Popular</span>
            )}
            <div className="flex items-center gap-3 mb-3">
              <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-cyan-500/10 ring-1 ring-cyan-500/20">
                <t.icon className="h-4 w-4 text-cyan-400" />
              </div>
              <div>
                <p className="text-sm font-semibold text-zinc-100">{t.title}</p>
                <p className="text-[10px] text-zinc-600">{t.category}</p>
              </div>
            </div>
            <p className="text-[11px] text-zinc-500 leading-relaxed mb-4">{t.desc}</p>
            <div className="flex items-center justify-between border-t border-white/[0.05] pt-3">
              <div className="flex items-center gap-1 text-[10px] text-zinc-600">
                <Star className="h-3 w-3 fill-amber-400 text-amber-400" />
                {t.stars}
              </div>
              <button
                onClick={() => toast(`「${t.title}」を使用中のドラフトに適用しました`, "info")}
                className="rounded-lg border border-white/[0.08] bg-white/[0.04] hover:bg-white/[0.08] px-3 py-1 text-[11px] text-zinc-300 transition-colors"
              >
                使用する
              </button>
            </div>
          </motion.div>
        ))}
      </div>
    </div>
  )
}
