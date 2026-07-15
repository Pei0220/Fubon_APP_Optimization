"use client"

import { useState } from "react"
import { Search, UserSearch, RefreshCw } from "lucide-react"

function randomCaptcha() {
  const chars = "ABCDEFGHJKMNPQRSTUVWXYZ23456789"
  return Array.from({ length: 5 }, () => chars[Math.floor(Math.random() * chars.length)]).join("")
}

export function AgentSearchBar() {
  const [captcha, setCaptcha] = useState("X58A2")

  return (
    <section className="mx-auto max-w-7xl px-4 py-8">
      <div className="rounded-lg border border-border bg-card p-4 shadow-sm transition-shadow hover:shadow-md sm:p-5">
        <div className="flex flex-col gap-4 lg:flex-row lg:items-end">
          <div className="flex items-center gap-2 whitespace-nowrap text-primary">
            <UserSearch className="h-5 w-5" />
            <h2 className="text-base font-semibold text-foreground">查詢保代服務人員</h2>
          </div>

          <div className="grid flex-1 grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-3">
            <label className="block">
              <span className="sr-only">姓名</span>
              <input
                type="text"
                placeholder="姓名"
                className="w-full rounded-md border border-input bg-background px-3 py-2 text-sm outline-none transition-shadow focus:border-primary focus:shadow-sm focus:ring-2 focus:ring-ring/30"
              />
            </label>
            <label className="block">
              <span className="sr-only">編號</span>
              <input
                type="text"
                placeholder="編號"
                className="w-full rounded-md border border-input bg-background px-3 py-2 text-sm outline-none transition-shadow focus:border-primary focus:shadow-sm focus:ring-2 focus:ring-ring/30"
              />
            </label>
            <div className="flex items-center gap-2">
              <input
                type="text"
                placeholder="驗證碼"
                className="w-full rounded-md border border-input bg-background px-3 py-2 text-sm outline-none transition-shadow focus:border-primary focus:shadow-sm focus:ring-2 focus:ring-ring/30"
              />
              <span className="select-none rounded-md bg-secondary px-3 py-2 font-mono text-sm font-semibold tracking-widest text-secondary-foreground">
                {captcha}
              </span>
              <button
                type="button"
                aria-label="換一張圖"
                onClick={() => setCaptcha(randomCaptcha())}
                className="rounded-md p-2 text-muted-foreground transition-all hover:bg-secondary hover:text-primary"
              >
                <RefreshCw className="h-4 w-4" />
              </button>
            </div>
          </div>

          <button className="inline-flex items-center justify-center gap-2 rounded-md bg-primary px-6 py-2 text-sm font-medium text-primary-foreground shadow-sm transition-all hover:-translate-y-0.5 hover:bg-primary/90 hover:shadow-md">
            <Search className="h-4 w-4" />
            搜尋
          </button>
        </div>
      </div>
    </section>
  )
}
