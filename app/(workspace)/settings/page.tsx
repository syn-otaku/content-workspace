"use client"

import { useState } from "react"
import { motion } from "framer-motion"
import { useToast } from "@/components/ui/toast"
import { Bell, Globe, Palette, Key, Shield, Trash2 } from "lucide-react"

const sections = [
  { id: "profile",  icon: Globe,    label: "プロフィール" },
  { id: "notifications", icon: Bell, label: "通知" },
  { id: "appearance", icon: Palette, label: "外観" },
  { id: "api",      icon: Key,      label: "API設定" },
  { id: "security", icon: Shield,   label: "セキュリティ" },
]

export default function SettingsPage() {
  const { toast } = useToast()
  const [activeSection, setActiveSection] = useState("profile")
  const [name, setName] = useState("Syn Ogawa")
  const [workspace, setWorkspace] = useState("Syn's Workspace")
  const [email, setEmail] = useState("ogasyun39@gmail.com")
  const [notifEmail, setNotifEmail] = useState(true)
  const [notifBrowser, setNotifBrowser] = useState(false)
  const [notifWeekly, setNotifWeekly] = useState(true)
  const [theme, setTheme] = useState("dark")
  const [lang, setLang] = useState("ja")

  function save() {
    toast("設定を保存しました")
  }

  return (
    <div className="flex flex-col gap-6">
      <div>
        <h1 className="text-xl font-semibold tracking-tight text-zinc-50">Settings</h1>
        <p className="mt-1 text-sm text-zinc-500">ワークスペースの設定を管理</p>
      </div>

      <div className="flex flex-col gap-4 lg:flex-row lg:gap-6">
        {/* Sidebar nav */}
        <nav className="flex flex-row gap-1 lg:flex-col lg:w-48 shrink-0">
          {sections.map((s) => (
            <button
              key={s.id}
              onClick={() => setActiveSection(s.id)}
              className={[
                "flex items-center gap-2.5 rounded-lg px-3 py-2 text-sm transition-colors text-left",
                activeSection === s.id
                  ? "bg-white/[0.06] text-zinc-100"
                  : "text-zinc-400 hover:bg-white/[0.04] hover:text-zinc-200",
              ].join(" ")}
            >
              <s.icon className="h-4 w-4 shrink-0" />
              <span className="hidden sm:block">{s.label}</span>
            </button>
          ))}
        </nav>

        {/* Content */}
        <motion.div
          key={activeSection}
          initial={{ opacity: 0, x: 8 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.2 }}
          className="flex-1 rounded-xl border border-white/[0.08] bg-[#111113] p-6"
          style={{ boxShadow: "0 1px 2px rgba(0,0,0,0.5),0 6px 20px rgba(0,0,0,0.18),inset 0 1px 0 rgba(255,255,255,0.06)" }}
        >
          {activeSection === "profile" && (
            <div className="flex flex-col gap-5">
              <h2 className="text-sm font-semibold text-zinc-200">プロフィール設定</h2>
              {[
                { label: "表示名", value: name, set: setName, placeholder: "Your name" },
                { label: "ワークスペース名", value: workspace, set: setWorkspace, placeholder: "Workspace name" },
                { label: "メールアドレス", value: email, set: setEmail, placeholder: "email@example.com" },
              ].map((f) => (
                <div key={f.label}>
                  <label className="mb-1.5 block text-[11px] font-medium uppercase tracking-widest text-zinc-500">{f.label}</label>
                  <input
                    value={f.value}
                    onChange={(e) => f.set(e.target.value)}
                    placeholder={f.placeholder}
                    className="w-full max-w-sm rounded-lg border border-white/[0.08] bg-white/[0.04] px-3 py-2 text-sm text-zinc-200 placeholder:text-zinc-600 focus:border-cyan-400/50 focus:outline-none transition-colors"
                  />
                </div>
              ))}
              <div className="flex gap-2 pt-2">
                <button onClick={save} className="rounded-lg bg-cyan-600 hover:bg-cyan-500 px-4 py-1.5 text-xs font-medium text-white transition-colors">
                  変更を保存
                </button>
              </div>
            </div>
          )}

          {activeSection === "notifications" && (
            <div className="flex flex-col gap-5">
              <h2 className="text-sm font-semibold text-zinc-200">通知設定</h2>
              {[
                { label: "メール通知", desc: "コンテンツ公開時にメールで通知", value: notifEmail, set: setNotifEmail },
                { label: "ブラウザ通知", desc: "ブラウザのプッシュ通知を有効化", value: notifBrowser, set: setNotifBrowser },
                { label: "週次レポート", desc: "毎週月曜日にパフォーマンスサマリーを送信", value: notifWeekly, set: setNotifWeekly },
              ].map((n) => (
                <div key={n.label} className="flex items-center justify-between rounded-lg border border-white/[0.06] bg-white/[0.02] px-4 py-3">
                  <div>
                    <p className="text-sm text-zinc-200">{n.label}</p>
                    <p className="text-[11px] text-zinc-500 mt-0.5">{n.desc}</p>
                  </div>
                  <button
                    onClick={() => { n.set(!n.value); toast(`${n.label}を${!n.value ? "有効" : "無効"}にしました`) }}
                    className={["relative inline-flex h-5 w-9 rounded-full border-2 transition-colors duration-200", n.value ? "border-cyan-500 bg-cyan-500" : "border-zinc-600 bg-zinc-700"].join(" ")}
                  >
                    <span className={["inline-block h-3.5 w-3.5 transform rounded-full bg-white shadow transition-transform duration-200", n.value ? "translate-x-3.5" : "translate-x-0"].join(" ")} />
                  </button>
                </div>
              ))}
            </div>
          )}

          {activeSection === "appearance" && (
            <div className="flex flex-col gap-5">
              <h2 className="text-sm font-semibold text-zinc-200">外観設定</h2>
              <div>
                <label className="mb-2 block text-[11px] font-medium uppercase tracking-widest text-zinc-500">テーマ</label>
                <div className="flex gap-2">
                  {["dark", "light", "system"].map((t) => (
                    <button
                      key={t}
                      onClick={() => { setTheme(t); toast(`テーマを「${t}」に変更しました`, "info") }}
                      className={["rounded-lg border px-4 py-2 text-xs capitalize transition-colors", theme === t ? "border-cyan-500/40 bg-cyan-500/10 text-cyan-300" : "border-white/[0.08] bg-white/[0.03] text-zinc-400 hover:text-zinc-200"].join(" ")}
                    >
                      {t}
                    </button>
                  ))}
                </div>
              </div>
              <div>
                <label className="mb-1.5 block text-[11px] font-medium uppercase tracking-widest text-zinc-500">言語</label>
                <select
                  value={lang}
                  onChange={(e) => { setLang(e.target.value); toast("言語設定を保存しました") }}
                  className="rounded-lg border border-white/[0.08] bg-[#1a1a1c] px-3 py-2 text-sm text-zinc-200 focus:border-cyan-400/50 focus:outline-none"
                >
                  <option value="ja">日本語</option>
                  <option value="en">English</option>
                </select>
              </div>
            </div>
          )}

          {activeSection === "api" && (
            <div className="flex flex-col gap-5">
              <h2 className="text-sm font-semibold text-zinc-200">API設定</h2>
              <div className="rounded-lg border border-white/[0.06] bg-white/[0.02] px-4 py-3">
                <p className="text-[11px] font-medium uppercase tracking-widest text-zinc-500 mb-2">API キー</p>
                <div className="flex items-center gap-2">
                  <code className="flex-1 rounded border border-white/[0.06] bg-black/30 px-3 py-2 text-xs text-zinc-400 font-mono">
                    cai_••••••••••••••••••••••••••••••
                  </code>
                  <button
                    onClick={() => toast("APIキーをコピーしました", "info")}
                    className="shrink-0 rounded-lg border border-white/[0.08] bg-white/[0.04] px-3 py-2 text-xs text-zinc-400 hover:text-zinc-200 transition-colors"
                  >
                    コピー
                  </button>
                </div>
              </div>
              <button
                onClick={() => toast("新しいAPIキーを生成しました", "success")}
                className="self-start rounded-lg border border-white/[0.08] bg-white/[0.04] px-4 py-1.5 text-xs text-zinc-300 hover:bg-white/[0.08] transition-colors"
              >
                新しいキーを生成
              </button>
            </div>
          )}

          {activeSection === "security" && (
            <div className="flex flex-col gap-5">
              <h2 className="text-sm font-semibold text-zinc-200">セキュリティ</h2>
              <div className="flex flex-col gap-2">
                <button
                  onClick={() => toast("パスワード変更メールを送信しました", "info")}
                  className="self-start rounded-lg border border-white/[0.10] bg-white/[0.04] px-4 py-1.5 text-xs text-zinc-300 hover:bg-white/[0.08] transition-colors"
                >
                  パスワードを変更する
                </button>
                <button
                  onClick={() => toast("2段階認証を有効化しました", "success")}
                  className="self-start rounded-lg border border-white/[0.10] bg-white/[0.04] px-4 py-1.5 text-xs text-zinc-300 hover:bg-white/[0.08] transition-colors"
                >
                  2段階認証を設定する
                </button>
              </div>
              <div className="mt-4 rounded-xl border border-red-500/20 bg-red-500/[0.05] p-4">
                <div className="flex items-center gap-2 mb-2">
                  <Trash2 className="h-4 w-4 text-red-400" />
                  <p className="text-sm font-semibold text-red-400">危険ゾーン</p>
                </div>
                <p className="text-[11px] text-zinc-500 mb-3">ワークスペースを削除すると、すべてのデータが完全に消去されます。</p>
                <button
                  onClick={() => toast("この操作は本番環境でのみ実行できます", "error")}
                  className="rounded-lg bg-red-600/80 hover:bg-red-600 px-3 py-1.5 text-xs font-medium text-white transition-colors"
                >
                  ワークスペースを削除
                </button>
              </div>
            </div>
          )}
        </motion.div>
      </div>
    </div>
  )
}
