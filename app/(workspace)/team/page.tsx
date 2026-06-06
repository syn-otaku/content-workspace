"use client"

import { motion } from "framer-motion"
import { useState } from "react"
import { UserPlus, MoreHorizontal, Shield, Edit3, Eye } from "lucide-react"
import { useToast } from "@/components/ui/toast"
import { Modal } from "@/components/ui/modal"

const members = [
  { id: "1", name: "Syn Ogawa",     email: "ogasyun39@gmail.com", role: "Owner",  avatar: "S", joined: "2025/08/01", posts: 24, color: "from-cyan-500 to-blue-600" },
  { id: "2", name: "Yuki Tanaka",   email: "yuki@example.com",    role: "Editor", avatar: "Y", joined: "2025/10/15", posts: 12, color: "from-violet-500 to-purple-600" },
  { id: "3", name: "Hana Sato",     email: "hana@example.com",    role: "Writer", avatar: "H", joined: "2026/01/03", posts: 8,  color: "from-emerald-500 to-teal-600" },
  { id: "4", name: "Ren Yamamoto",  email: "ren@example.com",     role: "Viewer", avatar: "R", joined: "2026/03/20", posts: 0,  color: "from-amber-500 to-orange-600" },
]

const roleColors: Record<string, string> = {
  Owner:  "bg-cyan-500/15 text-cyan-300 border-cyan-500/20",
  Editor: "bg-violet-500/15 text-violet-300 border-violet-500/20",
  Writer: "bg-emerald-500/15 text-emerald-300 border-emerald-500/20",
  Viewer: "bg-zinc-700/40 text-zinc-400 border-zinc-700/40",
}

const roleIcons: Record<string, React.ElementType> = {
  Owner: Shield, Editor: Edit3, Writer: Edit3, Viewer: Eye,
}

export default function TeamPage() {
  const { toast } = useToast()
  const [inviteOpen, setInviteOpen] = useState(false)
  const [email, setEmail] = useState("")
  const [role, setRole] = useState("Writer")

  function handleInvite() {
    if (!email.trim()) return
    toast(`${email} に招待メールを送信しました`, "success")
    setEmail("")
    setInviteOpen(false)
  }

  return (
    <div className="flex flex-col gap-6">
      <div className="flex items-end justify-between">
        <div>
          <h1 className="text-xl font-semibold tracking-tight text-zinc-50">Team</h1>
          <p className="mt-1 text-sm text-zinc-500">{members.length} 名のメンバー</p>
        </div>
        <button
          onClick={() => setInviteOpen(true)}
          className="flex items-center gap-1.5 rounded-lg bg-cyan-600 hover:bg-cyan-500 px-3 py-1.5 text-xs font-medium text-white transition-colors"
        >
          <UserPlus className="h-3.5 w-3.5" />
          メンバーを招待
        </button>
      </div>

      {/* Stats */}
      <div className="grid grid-cols-2 gap-3 sm:grid-cols-4">
        {[
          { label: "総メンバー数", value: members.length },
          { label: "今月の投稿数", value: members.reduce((a, m) => a + m.posts, 0) },
          { label: "アクティブ率", value: "75%" },
          { label: "平均投稿/人", value: (members.reduce((a, m) => a + m.posts, 0) / members.length).toFixed(1) },
        ].map((s, i) => (
          <motion.div
            key={s.label}
            initial={{ opacity: 0, y: 8 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: i * 0.05 }}
            className="rounded-xl border border-white/[0.08] bg-[#111113] px-4 py-3"
            style={{ boxShadow: "0 1px 2px rgba(0,0,0,0.5),inset 0 1px 0 rgba(255,255,255,0.06)" }}
          >
            <p className="text-xl font-semibold text-zinc-50 tabular-nums">{s.value}</p>
            <p className="mt-0.5 text-[10px] text-zinc-500 uppercase tracking-widest">{s.label}</p>
          </motion.div>
        ))}
      </div>

      {/* Members */}
      <div className="rounded-xl border border-white/[0.08] bg-[#111113] overflow-hidden"
        style={{ boxShadow: "0 1px 2px rgba(0,0,0,0.5),0 6px 20px rgba(0,0,0,0.18),inset 0 1px 0 rgba(255,255,255,0.06)" }}>
        <div className="px-5 py-4 border-b border-white/[0.06]">
          <h2 className="text-sm font-semibold text-zinc-200">メンバー一覧</h2>
        </div>
        {members.map((m, i) => {
          const RoleIcon = roleIcons[m.role]
          return (
            <motion.div
              key={m.id}
              initial={{ opacity: 0, x: -8 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: i * 0.06 }}
              className={["flex items-center gap-4 px-5 py-4 hover:bg-white/[0.02] transition-colors", i < members.length - 1 ? "border-b border-white/[0.04]" : ""].join(" ")}
            >
              <div className={`h-9 w-9 shrink-0 flex items-center justify-center rounded-full bg-gradient-to-br ${m.color} text-sm font-semibold text-white`}>
                {m.avatar}
              </div>
              <div className="flex-1 min-w-0">
                <p className="text-sm font-medium text-zinc-200">{m.name}</p>
                <p className="text-[11px] text-zinc-500 truncate">{m.email}</p>
              </div>
              <div className="hidden sm:flex items-center gap-1 text-[10px] text-zinc-600">
                <span>{m.posts} posts</span>
              </div>
              <span className={`inline-flex items-center gap-1 rounded-full border px-2 py-0.5 text-[10px] font-medium ${roleColors[m.role]}`}>
                <RoleIcon className="h-2.5 w-2.5" />
                {m.role}
              </span>
              <button
                onClick={() => toast(`${m.name} のメニューを開きました（デモ）`, "info")}
                className="rounded-md p-1 text-zinc-600 hover:text-zinc-400 transition-colors"
              >
                <MoreHorizontal className="h-4 w-4" />
              </button>
            </motion.div>
          )
        })}
      </div>

      <Modal open={inviteOpen} onClose={() => setInviteOpen(false)} title="メンバーを招待" size="sm">
        <div className="flex flex-col gap-4">
          <div>
            <label className="mb-1.5 block text-[11px] font-medium uppercase tracking-widest text-zinc-500">メールアドレス</label>
            <input
              autoFocus
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              onKeyDown={(e) => e.key === "Enter" && handleInvite()}
              placeholder="name@example.com"
              type="email"
              className="w-full rounded-lg border border-white/[0.08] bg-white/[0.04] px-3 py-2 text-sm text-zinc-200 placeholder:text-zinc-600 focus:border-cyan-400/50 focus:outline-none transition-colors"
            />
          </div>
          <div>
            <label className="mb-1.5 block text-[11px] font-medium uppercase tracking-widest text-zinc-500">ロール</label>
            <select
              value={role}
              onChange={(e) => setRole(e.target.value)}
              className="w-full rounded-lg border border-white/[0.08] bg-[#1a1a1c] px-3 py-2 text-sm text-zinc-200 focus:border-cyan-400/50 focus:outline-none"
            >
              <option>Editor</option>
              <option>Writer</option>
              <option>Viewer</option>
            </select>
          </div>
          <div className="flex gap-2 justify-end">
            <button onClick={() => setInviteOpen(false)} className="rounded-lg border border-white/[0.10] bg-white/[0.04] px-3 py-1.5 text-xs text-zinc-400 hover:text-zinc-200 transition-colors">
              キャンセル
            </button>
            <button onClick={handleInvite} disabled={!email.trim()} className="rounded-lg bg-cyan-600 hover:bg-cyan-500 disabled:opacity-40 px-4 py-1.5 text-xs font-medium text-white transition-colors">
              招待を送る
            </button>
          </div>
        </div>
      </Modal>
    </div>
  )
}
