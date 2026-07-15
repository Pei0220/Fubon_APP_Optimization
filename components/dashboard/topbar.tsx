import { Search, Bell, Plus } from "lucide-react"

export function Topbar() {
  return (
    <header className="sticky top-0 z-10 flex h-16 items-center gap-4 border-b border-border bg-card/80 px-4 backdrop-blur md:px-6">
      <div>
        <h1 className="text-base font-semibold text-foreground md:text-lg">總覽儀表板</h1>
        <p className="hidden text-xs text-muted-foreground sm:block">
          監控 AI 程式碼生成的即時使用狀況
        </p>
      </div>

      <div className="ml-auto flex items-center gap-2 md:gap-3">
        <div className="relative hidden md:block">
          <Search
            className="pointer-events-none absolute left-3 top-1/2 size-4 -translate-y-1/2 text-muted-foreground"
            aria-hidden="true"
          />
          <input
            type="search"
            placeholder="搜尋生成紀錄、使用者…"
            className="h-9 w-56 rounded-lg border border-input bg-background pl-9 pr-3 text-sm text-foreground outline-none transition-colors placeholder:text-muted-foreground focus:border-ring focus:ring-2 focus:ring-ring/30 lg:w-72"
          />
        </div>

        <button
          className="relative flex size-9 items-center justify-center rounded-lg border border-input bg-background text-muted-foreground transition-colors hover:bg-accent hover:text-accent-foreground"
          aria-label="通知"
        >
          <Bell className="size-[18px]" aria-hidden="true" />
          <span className="absolute right-2 top-2 size-2 rounded-full bg-primary ring-2 ring-card" />
        </button>

        <button className="flex h-9 items-center gap-2 rounded-lg bg-primary px-3 text-sm font-medium text-primary-foreground transition-colors hover:opacity-90">
          <Plus className="size-4" aria-hidden="true" />
          <span className="hidden sm:inline">新增專案</span>
        </button>
      </div>
    </header>
  )
}
