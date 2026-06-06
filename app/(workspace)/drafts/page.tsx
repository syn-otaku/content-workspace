"use client"

import { motion, AnimatePresence } from "framer-motion"
import {
  Edit3, Eye, Trash2, Sparkles, Search, Filter,
  Plus, SlidersHorizontal, X, FileText,
} from "lucide-react"
import { drafts as initialDrafts, statusConfig } from "@/lib/data"
import { useState } from "react"
import { Modal } from "@/components/ui/modal"
import { useToast } from "@/components/ui/toast"

const STATUS_FILTERS = ["All", "Draft", "In Review", "Scheduled", "Published"] as const
type StatusFilter = (typeof STATUS_FILTERS)[number]

const statusKey: Record<StatusFilter, string | null> = {
  All: null,
  Draft: "draft",
  "In Review": "review",
  Scheduled: "scheduled",
  Published: "published",
}

type Draft = (typeof initialDrafts)[number]

export default function DraftsPage() {
  const { toast } = useToast()
  const [items, setItems] = useState<Draft[]>(initialDrafts)
  const [activeFilter, setActiveFilter] = useState<StatusFilter>("All")
  const [query, setQuery] = useState("")
  const [viewDraft, setViewDraft] = useState<Draft | null>(null)
  const [editDraft, setEditDraft] = useState<Draft | null>(null)
  const [deleteDraft, setDeleteDraft] = useState<Draft | null>(null)
  const [createOpen, setCreateOpen] = useState(false)
  const [newTitle, setNewTitle] = useState("")
  const [aiDraft, setAiDraft] = useState<Draft | null>(null)

  const filtered = items.filter((d) => {
    const matchStatus = !statusKey[activeFilter] || d.status === statusKey[activeFilter]
    const matchQuery = d.title.toLowerCase().includes(query.toLowerCase())
    return matchStatus && matchQuery
  })

  function handleDelete() {
    if (!deleteDraft) return
    setItems((prev) => prev.filter((d) => d.id !== deleteDraft.id))
    setDeleteDraft(null)
    toast("ドラフトを削除しました", "error")
  }

  function handleCreate() {
    if (!newTitle.trim()) return
    const id = String(Date.now())
    setItems((prev) => [
      {
        id,
        title: newTitle.trim(),
        status: "draft",
        updatedAt: "たった今",
        words: 0,
        snippet: "新しいドラフトです。ここに本文を書いてください。",
      },
      ...prev,
    ])
    setNewTitle("")
    setCreateOpen(false)
    toast("ドラフトを作成しました")
  }

  function handleSaveEdit() {
    if (!editDraft) return
    setItems((prev) => prev.map((d) => (d.id === editDraft.id ? { ...editDraft, updatedAt: "たった今" } : d)))
    setEditDraft(null)
    toast("保存しました")
  }

  function handleAiApply() {
    if (!aiDraft) return
    toast("AI提案を適用しました", "info")
    setAiDraft(null)
  }

  return (
    <div className="flex flex-col gap-6">
      {/* Header */}
      <div className="flex items-end justify-between gap-4">
        <div>
          <h1 className="text-xl font-semibold tracking-tight text-zinc-50">Drafts</h1>
          <p className="mt-1 text-sm text-zinc-500">{items.length} 件のコンテンツ</p>
        </div>
        <button
          onClick={() => setCreateOpen(true)}
          className="flex items-center gap-1.5 rounded-lg bg-cyan-600 hover:bg-cyan-500 px-3 py-1.5 text-xs font-medium text-white transition-colors"
        >
          <Plus className="h-3.5 w-3.5" />
          新規作成
        </button>
      </div>

      {/* Toolbar */}
      <div className="flex flex-wrap items-center gap-3">
        <div className="relative flex-1 min-w-[180px] max-w-xs">
          <Search className="absolute left-3 top-1/2 h-3.5 w-3.5 -translate-y-1/2 text-zinc-500" />
          <input
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="タイトルで検索..."
            className="w-full rounded-lg border border-white/[0.08] bg-white/[0.04] pl-9 pr-4 py-2 text-sm text-zinc-300 placeholder:text-zinc-500 focus:border-cyan-400/50 focus:outline-none transition-colors"
          />
        </div>
        <div className="flex items-center gap-1.5">
          {STATUS_FILTERS.map((f) => (
            <button
              key={f}
              onClick={() => setActiveFilter(f)}
              className={[
                "rounded-full px-3 py-1 text-[11px] font-medium transition-colors",
                activeFilter === f
                  ? "bg-cyan-500/20 text-cyan-300 ring-1 ring-cyan-500/30"
                  : "text-zinc-500 hover:text-zinc-300 hover:bg-white/[0.04]",
              ].join(" ")}
            >
              {f}
            </button>
          ))}
        </div>
        <div className="ml-auto flex items-center gap-2 text-zinc-600">
          <Filter className="h-3.5 w-3.5" />
          <SlidersHorizontal className="h-3.5 w-3.5" />
        </div>
      </div>

      {/* Draft grid */}
      <div className="grid grid-cols-1 gap-3 sm:grid-cols-2 xl:grid-cols-3">
        <AnimatePresence>
          {filtered.map((draft, i) => {
            const status = statusConfig[draft.status as keyof typeof statusConfig]
            return (
              <motion.div
                key={draft.id}
                layout
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, scale: 0.96 }}
                transition={{ duration: 0.25, delay: i * 0.04, ease: "easeOut" }}
                className="group relative rounded-xl border border-white/[0.08] bg-[#111113] p-4 transition-all duration-150 hover:border-white/[0.13] cursor-pointer"
                style={{ boxShadow: "0 1px 2px rgba(0,0,0,0.5),0 6px 20px rgba(0,0,0,0.18),inset 0 1px 0 rgba(255,255,255,0.06)" }}
                onClick={() => setViewDraft(draft)}
              >
                <div className="flex items-start justify-between mb-2.5">
                  <span className={`inline-flex items-center rounded-full px-2 py-0.5 text-[10px] font-medium ${status.color}`}>
                    {status.label}
                  </span>
                  <div
                    className="flex items-center gap-1 opacity-0 group-hover:opacity-100 transition-opacity"
                    onClick={(e) => e.stopPropagation()}
                  >
                    <button
                      onClick={() => setAiDraft(draft)}
                      className="rounded p-1 text-zinc-500 hover:text-cyan-400 hover:bg-cyan-400/10 transition-colors"
                      title="AI改善"
                    >
                      <Sparkles className="h-3 w-3" />
                    </button>
                    <button
                      onClick={() => setViewDraft(draft)}
                      className="rounded p-1 text-zinc-500 hover:text-zinc-300 hover:bg-white/[0.06] transition-colors"
                      title="プレビュー"
                    >
                      <Eye className="h-3 w-3" />
                    </button>
                    <button
                      onClick={() => setEditDraft({ ...draft })}
                      className="rounded p-1 text-zinc-500 hover:text-zinc-300 hover:bg-white/[0.06] transition-colors"
                      title="編集"
                    >
                      <Edit3 className="h-3 w-3" />
                    </button>
                    <button
                      onClick={() => setDeleteDraft(draft)}
                      className="rounded p-1 text-zinc-500 hover:text-red-400 hover:bg-red-400/10 transition-colors"
                      title="削除"
                    >
                      <Trash2 className="h-3 w-3" />
                    </button>
                  </div>
                </div>
                <p className="text-sm font-medium text-zinc-100 leading-snug mb-1.5 line-clamp-2">{draft.title}</p>
                <p className="text-[11px] text-zinc-500 leading-relaxed line-clamp-2 mb-3">{draft.snippet}</p>
                <div className="flex items-center justify-between border-t border-white/[0.05] pt-2.5">
                  <span className="text-[10px] text-zinc-600">{draft.updatedAt}</span>
                  <span className="text-[10px] text-zinc-600">{draft.words.toLocaleString()} words</span>
                </div>
              </motion.div>
            )
          })}
        </AnimatePresence>
      </div>

      {filtered.length === 0 && (
        <div className="flex flex-col items-center justify-center rounded-xl border border-white/[0.06] bg-white/[0.02] py-16 text-center">
          <FileText className="h-8 w-8 text-zinc-700 mb-3" />
          <p className="text-sm text-zinc-500">該当するドラフトがありません</p>
        </div>
      )}

      {/* View modal */}
      <Modal open={!!viewDraft} onClose={() => setViewDraft(null)} title={viewDraft?.title} size="lg">
        {viewDraft && (
          <div>
            <div className="flex items-center gap-2 mb-4">
              <span className={`inline-flex items-center rounded-full px-2 py-0.5 text-[10px] font-medium ${statusConfig[viewDraft.status as keyof typeof statusConfig].color}`}>
                {statusConfig[viewDraft.status as keyof typeof statusConfig].label}
              </span>
              <span className="text-[11px] text-zinc-500">{viewDraft.updatedAt} · {viewDraft.words.toLocaleString()} words</span>
            </div>
            <p className="text-sm text-zinc-400 leading-relaxed">{viewDraft.snippet}</p>
            <p className="mt-3 text-sm text-zinc-600 leading-relaxed italic">
              ※ これはデモ用のスニペットです。実際の本文エディタはここに表示されます。
            </p>
            <div className="mt-5 flex gap-2 justify-end">
              <button
                onClick={() => { setViewDraft(null); setEditDraft({ ...viewDraft }) }}
                className="flex items-center gap-1.5 rounded-lg border border-white/[0.10] bg-white/[0.04] px-3 py-1.5 text-xs text-zinc-300 hover:bg-white/[0.08] transition-colors"
              >
                <Edit3 className="h-3 w-3" /> 編集する
              </button>
              <button
                onClick={() => setViewDraft(null)}
                className="rounded-lg bg-cyan-600 hover:bg-cyan-500 px-3 py-1.5 text-xs font-medium text-white transition-colors"
              >
                閉じる
              </button>
            </div>
          </div>
        )}
      </Modal>

      {/* Edit modal */}
      <Modal open={!!editDraft} onClose={() => setEditDraft(null)} title="ドラフトを編集" size="lg">
        {editDraft && (
          <div className="flex flex-col gap-4">
            <div>
              <label className="mb-1.5 block text-[11px] font-medium uppercase tracking-widest text-zinc-500">タイトル</label>
              <input
                value={editDraft.title}
                onChange={(e) => setEditDraft({ ...editDraft, title: e.target.value })}
                className="w-full rounded-lg border border-white/[0.08] bg-white/[0.04] px-3 py-2 text-sm text-zinc-200 placeholder:text-zinc-600 focus:border-cyan-400/50 focus:outline-none transition-colors"
              />
            </div>
            <div>
              <label className="mb-1.5 block text-[11px] font-medium uppercase tracking-widest text-zinc-500">ステータス</label>
              <select
                value={editDraft.status}
                onChange={(e) => setEditDraft({ ...editDraft, status: e.target.value })}
                className="w-full rounded-lg border border-white/[0.08] bg-[#1a1a1c] px-3 py-2 text-sm text-zinc-200 focus:border-cyan-400/50 focus:outline-none transition-colors"
              >
                <option value="draft">Draft</option>
                <option value="review">In Review</option>
                <option value="scheduled">Scheduled</option>
                <option value="published">Published</option>
              </select>
            </div>
            <div>
              <label className="mb-1.5 block text-[11px] font-medium uppercase tracking-widest text-zinc-500">スニペット</label>
              <textarea
                value={editDraft.snippet}
                onChange={(e) => setEditDraft({ ...editDraft, snippet: e.target.value })}
                rows={4}
                className="w-full rounded-lg border border-white/[0.08] bg-white/[0.04] px-3 py-2 text-sm text-zinc-200 placeholder:text-zinc-600 focus:border-cyan-400/50 focus:outline-none transition-colors resize-none"
              />
            </div>
            <div className="flex gap-2 justify-end pt-1">
              <button
                onClick={() => setEditDraft(null)}
                className="rounded-lg border border-white/[0.10] bg-white/[0.04] px-3 py-1.5 text-xs text-zinc-400 hover:text-zinc-200 transition-colors"
              >
                キャンセル
              </button>
              <button
                onClick={handleSaveEdit}
                className="rounded-lg bg-cyan-600 hover:bg-cyan-500 px-4 py-1.5 text-xs font-medium text-white transition-colors"
              >
                保存する
              </button>
            </div>
          </div>
        )}
      </Modal>

      {/* Delete confirm modal */}
      <Modal open={!!deleteDraft} onClose={() => setDeleteDraft(null)} title="ドラフトを削除" size="sm">
        {deleteDraft && (
          <div>
            <p className="text-sm text-zinc-400 mb-1">以下のドラフトを削除しますか？この操作は取り消せません。</p>
            <p className="text-sm font-medium text-zinc-200 mt-3 mb-5 rounded-lg border border-white/[0.06] bg-white/[0.03] px-3 py-2">
              {deleteDraft.title}
            </p>
            <div className="flex gap-2 justify-end">
              <button
                onClick={() => setDeleteDraft(null)}
                className="rounded-lg border border-white/[0.10] bg-white/[0.04] px-3 py-1.5 text-xs text-zinc-400 hover:text-zinc-200 transition-colors"
              >
                キャンセル
              </button>
              <button
                onClick={handleDelete}
                className="rounded-lg bg-red-600 hover:bg-red-500 px-4 py-1.5 text-xs font-medium text-white transition-colors"
              >
                削除する
              </button>
            </div>
          </div>
        )}
      </Modal>

      {/* Create modal */}
      <Modal open={createOpen} onClose={() => setCreateOpen(false)} title="新規ドラフト作成" size="sm">
        <div className="flex flex-col gap-4">
          <div>
            <label className="mb-1.5 block text-[11px] font-medium uppercase tracking-widest text-zinc-500">タイトル</label>
            <input
              autoFocus
              value={newTitle}
              onChange={(e) => setNewTitle(e.target.value)}
              onKeyDown={(e) => e.key === "Enter" && handleCreate()}
              placeholder="記事タイトルを入力..."
              className="w-full rounded-lg border border-white/[0.08] bg-white/[0.04] px-3 py-2 text-sm text-zinc-200 placeholder:text-zinc-600 focus:border-cyan-400/50 focus:outline-none transition-colors"
            />
          </div>
          <div className="flex gap-2 justify-end">
            <button
              onClick={() => setCreateOpen(false)}
              className="rounded-lg border border-white/[0.10] bg-white/[0.04] px-3 py-1.5 text-xs text-zinc-400 hover:text-zinc-200 transition-colors"
            >
              キャンセル
            </button>
            <button
              onClick={handleCreate}
              disabled={!newTitle.trim()}
              className="rounded-lg bg-cyan-600 hover:bg-cyan-500 disabled:opacity-40 px-4 py-1.5 text-xs font-medium text-white transition-colors"
            >
              作成する
            </button>
          </div>
        </div>
      </Modal>

      {/* AI modal */}
      <Modal open={!!aiDraft} onClose={() => setAiDraft(null)} title="AI改善提案" size="md">
        {aiDraft && (
          <div className="flex flex-col gap-4">
            <p className="text-xs text-zinc-500">「{aiDraft.title}」に対するAI分析結果</p>
            {[
              { label: "SEOスコア改善", desc: "見出しにキーワードを追加すると検索流入が+23%見込めます。" },
              { label: "読みやすさ向上", desc: "段落を3文以内に分割すると読了率が+18%向上します。" },
              { label: "CTA追加提案",  desc: "記事末尾にメルマガ登録CTAを追加することを推奨します。" },
            ].map((s) => (
              <div key={s.label} className="rounded-xl border border-cyan-500/[0.15] bg-cyan-500/[0.05] p-3.5">
                <p className="text-xs font-semibold text-cyan-300 mb-1">{s.label}</p>
                <p className="text-[11px] text-zinc-400">{s.desc}</p>
              </div>
            ))}
            <div className="flex gap-2 justify-end pt-1">
              <button
                onClick={() => setAiDraft(null)}
                className="rounded-lg border border-white/[0.10] bg-white/[0.04] px-3 py-1.5 text-xs text-zinc-400 hover:text-zinc-200 transition-colors"
              >
                閉じる
              </button>
              <button
                onClick={handleAiApply}
                className="flex items-center gap-1.5 rounded-lg bg-cyan-600 hover:bg-cyan-500 px-4 py-1.5 text-xs font-medium text-white transition-colors"
              >
                <Sparkles className="h-3 w-3" /> 一括適用
              </button>
            </div>
          </div>
        )}
      </Modal>
    </div>
  )
}
