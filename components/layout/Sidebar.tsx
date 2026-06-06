"use client"

import Link from "next/link"
import { usePathname } from "next/navigation"
import {
  LayoutDashboard, FileText, CalendarDays, BarChart2,
  Users, Settings, Sparkles, MessageSquare, BookTemplate,
  Zap, ChevronDown, X,
} from "lucide-react"

interface SidebarProps {
  open: boolean
  onClose: () => void
}

const nav = [
  {
    section: "Overview",
    items: [
      { icon: LayoutDashboard, label: "Dashboard",  href: "/dashboard" },
      { icon: BarChart2,       label: "Analytics",  href: "/analytics" },
    ],
  },
  {
    section: "Content",
    items: [
      { icon: FileText,     label: "Drafts",   href: "/drafts",   badge: "6", badgeColor: "text-cyan-400" },
      { icon: CalendarDays, label: "Calendar", href: "/calendar" },
    ],
  },
  {
    section: "AI Tools",
    items: [
      { icon: Sparkles,       label: "AI Assistant", href: "/ai-assistant", badge: "3 new", badgeColor: "text-cyan-400" },
      { icon: MessageSquare,  label: "AI Chat",      href: "/ai-chat" },
      { icon: BookTemplate,   label: "Templates",    href: "/templates" },
    ],
  },
  {
    section: "Settings",
    items: [
      { icon: Users,    label: "Team",     href: "/team" },
      { icon: Settings, label: "Settings", href: "/settings" },
    ],
  },
]

export function Sidebar({ open, onClose }: SidebarProps) {
  const pathname = usePathname()

  return (
    <>
      {open && (
        <div
          className="fixed inset-0 z-40 bg-black/60 backdrop-blur-sm lg:hidden"
          onClick={onClose}
        />
      )}

      <aside
        className={[
          "fixed inset-y-0 left-0 z-50 flex w-[220px] flex-col",
          "border-r border-white/[0.07] bg-[#0c0c0e]",
          "shadow-[1px_0_0_rgba(255,255,255,0.04),4px_0_24px_rgba(0,0,0,0.4)]",
          "transition-transform duration-200 ease-out",
          open ? "translate-x-0" : "-translate-x-full lg:translate-x-0",
        ].join(" ")}
      >
        {/* Logo */}
        <div className="flex h-14 items-center justify-between px-4">
          <div className="flex items-center gap-2.5">
            <div className="flex h-7 w-7 items-center justify-center rounded-lg bg-cyan-500/15 ring-1 ring-cyan-500/30">
              <Zap className="h-3.5 w-3.5 text-cyan-400" />
            </div>
            <span className="text-sm font-semibold tracking-tight text-zinc-50">ContentAI</span>
          </div>
          <button
            onClick={onClose}
            className="rounded-md p-1 text-zinc-500 transition-colors hover:text-zinc-300 lg:hidden"
          >
            <X className="h-4 w-4" />
          </button>
        </div>

        {/* Workspace switcher */}
        <div className="mx-3 mb-3 flex cursor-pointer items-center justify-between rounded-lg border border-white/[0.06] bg-white/[0.02] px-3 py-2 transition-colors hover:border-white/10 hover:bg-white/[0.04]">
          <div className="flex items-center gap-2">
            <div className="flex h-5 w-5 items-center justify-center rounded bg-cyan-500/20 text-[10px] font-bold text-cyan-400">
              S
            </div>
            <span className="text-xs font-medium text-zinc-300">Syn's Workspace</span>
          </div>
          <ChevronDown className="h-3.5 w-3.5 text-zinc-500" />
        </div>

        {/* Nav */}
        <nav className="flex-1 overflow-y-auto px-2 pb-4">
          {nav.map((group) => (
            <div key={group.section} className="mb-4">
              <p className="mb-1 px-2 text-[10px] font-medium uppercase tracking-widest text-zinc-600">
                {group.section}
              </p>
              {group.items.map((item) => {
                const active = pathname === item.href
                return (
                  <Link
                    key={item.label}
                    href={item.href}
                    onClick={onClose}
                    className={[
                      "group relative flex w-full items-center gap-2.5 rounded-lg px-2.5 py-1.5 text-sm transition-colors duration-150",
                      active
                        ? "bg-white/[0.06] text-zinc-50"
                        : "text-zinc-400 hover:bg-white/[0.04] hover:text-zinc-200",
                    ].join(" ")}
                  >
                    {active && (
                      <span className="absolute left-0 h-4 w-0.5 rounded-r bg-cyan-400" />
                    )}
                    <item.icon
                      className={[
                        "h-4 w-4 flex-shrink-0",
                        active ? "text-zinc-200" : "text-zinc-500 group-hover:text-zinc-400",
                      ].join(" ")}
                    />
                    <span className="flex-1 text-left">{item.label}</span>
                    {"badge" in item && item.badge && (
                      <span className={["text-[10px] font-medium", item.badgeColor].join(" ")}>
                        {item.badge}
                      </span>
                    )}
                  </Link>
                )
              })}
            </div>
          ))}
        </nav>

        {/* Upgrade CTA */}
        <div className="mx-3 mb-3 rounded-xl border border-cyan-500/[0.18] bg-gradient-to-b from-cyan-500/[0.09] to-cyan-500/[0.04] p-3.5">
          <div className="mb-2 flex items-center gap-2">
            <div className="flex h-6 w-6 items-center justify-center rounded-md bg-cyan-500/20 ring-1 ring-cyan-500/30">
              <Sparkles className="h-3.5 w-3.5 text-cyan-400" />
            </div>
            <span className="text-xs font-semibold text-zinc-200">ContentAI Pro</span>
          </div>
          <p className="mb-3 text-[11px] leading-relaxed text-zinc-500">
            無制限のAI提案・高度な分析・チームコラボ機能。
          </p>
          <button className="w-full rounded-lg border border-cyan-500/25 bg-cyan-500/15 py-1.5 text-[11px] font-medium text-cyan-300 transition-colors hover:bg-cyan-500/25">
            Upgrade to Pro →
          </button>
        </div>

        {/* User */}
        <div className="border-t border-white/[0.06] p-3">
          <div className="flex cursor-pointer items-center gap-2.5 rounded-lg px-2 py-2 transition-colors hover:bg-white/[0.04]">
            <div className="flex h-7 w-7 flex-shrink-0 items-center justify-center rounded-full bg-gradient-to-br from-cyan-500 to-blue-600 text-xs font-semibold text-white">
              S
            </div>
            <div className="flex-1 overflow-hidden">
              <p className="truncate text-xs font-medium text-zinc-200">Syn</p>
              <p className="truncate text-[10px] text-zinc-500">Free Plan</p>
            </div>
            <Settings className="h-3.5 w-3.5 flex-shrink-0 text-zinc-600" />
          </div>
        </div>
      </aside>
    </>
  )
}
