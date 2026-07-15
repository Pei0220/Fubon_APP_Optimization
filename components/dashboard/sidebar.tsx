"use client"

import { useState } from "react"
import {
  LayoutDashboard,
  Sparkles,
  FolderGit2,
  Users,
  BarChart3,
  Boxes,
  KeyRound,
  CreditCard,
  Settings,
  LifeBuoy,
  Code2,
} from "lucide-react"
import { cn } from "@/lib/utils"

const mainNav = [
  { id: "dashboard", label: "總覽", icon: LayoutDashboard },
  { id: "generations", label: "生成紀錄", icon: Sparkles },
  { id: "projects", label: "專案", icon: FolderGit2 },
  { id: "users", label: "使用者", icon: Users },
  { id: "analytics", label: "數據分析", icon: BarChart3 },
]

const platformNav = [
  { id: "models", label: "模型管理", icon: Boxes },
  { id: "keys", label: "API 金鑰", icon: KeyRound },
  { id: "billing", label: "帳單與用量", icon: CreditCard },
  { id: "settings", label: "設定", icon: Settings },
]

function NavItem({
  label,
  icon: Icon,
  active,
  onClick,
}: {
  label: string
  icon: typeof LayoutDashboard
  active: boolean
  onClick: () => void
}) {
  return (
    <button
      onClick={onClick}
      className={cn(
        "flex w-full items-center gap-3 rounded-lg px-3 py-2 text-sm font-medium transition-colors",
        active
          ? "bg-sidebar-primary text-sidebar-primary-foreground"
          : "text-sidebar-foreground/70 hover:bg-sidebar-accent hover:text-sidebar-accent-foreground",
      )}
    >
      <Icon className="size-[18px] shrink-0" aria-hidden="true" />
      <span className="truncate">{label}</span>
    </button>
  )
}

export function Sidebar() {
  const [active, setActive] = useState("dashboard")

  return (
    <aside className="hidden w-64 shrink-0 flex-col bg-sidebar lg:flex">
      <div className="flex h-16 items-center gap-2.5 px-6">
        <div className="flex size-9 items-center justify-center rounded-lg bg-sidebar-primary">
          <Code2 className="size-5 text-sidebar-primary-foreground" aria-hidden="true" />
        </div>
        <div className="leading-tight">
          <p className="text-sm font-semibold text-sidebar-foreground">Forge AI</p>
          <p className="text-xs text-sidebar-foreground/50">Console</p>
        </div>
      </div>

      <nav className="flex flex-1 flex-col gap-6 overflow-y-auto px-3 py-4">
        <div className="flex flex-col gap-1">
          <p className="px-3 pb-1 text-xs font-semibold uppercase tracking-wider text-sidebar-foreground/40">
            工作區
          </p>
          {mainNav.map((item) => (
            <NavItem
              key={item.id}
              label={item.label}
              icon={item.icon}
              active={active === item.id}
              onClick={() => setActive(item.id)}
            />
          ))}
        </div>

        <div className="flex flex-col gap-1">
          <p className="px-3 pb-1 text-xs font-semibold uppercase tracking-wider text-sidebar-foreground/40">
            平台
          </p>
          {platformNav.map((item) => (
            <NavItem
              key={item.id}
              label={item.label}
              icon={item.icon}
              active={active === item.id}
              onClick={() => setActive(item.id)}
            />
          ))}
        </div>
      </nav>

      <div className="border-t border-sidebar-border p-3">
        <NavItem label="說明與支援" icon={LifeBuoy} active={false} onClick={() => {}} />
        <div className="mt-2 flex items-center gap-3 rounded-lg bg-sidebar-accent px-3 py-2.5">
          <div className="flex size-8 items-center justify-center rounded-full bg-sidebar-primary text-xs font-semibold text-sidebar-primary-foreground">
            AC
          </div>
          <div className="min-w-0 leading-tight">
            <p className="truncate text-sm font-medium text-sidebar-accent-foreground">Amy Chen</p>
            <p className="truncate text-xs text-sidebar-foreground/50">管理員</p>
          </div>
        </div>
      </div>
    </aside>
  )
}
