"use client"

import { useState } from "react"
import { Search, Menu, X, ChevronRight } from "lucide-react"
import { FubonLogo } from "./fubon-logo"

const utilityLinks = [
  "回富邦金控",
  "關於富邦金控",
  "企業社會責任",
  "人才招募",
  "投資人關係",
  "品牌故事",
]

const mainNav = [
  "精選商品",
  "聯絡我們",
  "關於我們",
  "個資聲明",
  "人才招募",
  "專業達人團隊",
]

export function SiteHeader() {
  const [mobileOpen, setMobileOpen] = useState(false)

  return (
    <header className="sticky top-0 z-50">
      {/* Top utility bar */}
      <div className="hidden bg-gradient-to-r from-primary to-accent text-primary-foreground md:block">
        <div className="mx-auto flex max-w-7xl items-center justify-center gap-6 px-4 py-2 text-xs">
          {utilityLinks.map((link) => (
            <a
              key={link}
              href="#"
              className="flex items-center gap-1 opacity-90 transition-opacity hover:opacity-100"
            >
              <ChevronRight className="h-3 w-3" />
              {link}
            </a>
          ))}
        </div>
      </div>

      {/* Main navigation */}
      <div className="border-b border-border bg-card/95 backdrop-blur">
        <div className="mx-auto flex max-w-7xl items-center justify-between gap-4 px-4 py-3">
          {/* Logo */}
          <a href="#" className="flex-shrink-0 hover:opacity-90 transition-opacity py-1">
            <FubonLogo />
          </a>

          {/* Desktop nav */}
          <nav className="hidden items-center gap-1 lg:flex">
            {mainNav.map((item) => (
              <a
                key={item}
                href="#"
                className="rounded-md px-3 py-2 text-sm font-medium text-secondary-foreground transition-all hover:bg-secondary hover:text-primary hover:shadow-sm"
              >
                {item}
              </a>
            ))}
          </nav>

          {/* Right actions */}
          <div className="flex items-center gap-2">
            <button
              aria-label="搜尋"
              className="hidden rounded-md p-2 text-muted-foreground transition-all hover:bg-secondary hover:text-primary hover:shadow-sm md:inline-flex"
            >
              <Search className="h-5 w-5" />
            </button>
            <a
              href="#"
              className="hidden rounded-md border border-accent bg-accent/10 px-4 py-2 text-sm font-medium text-accent-foreground transition-all hover:bg-accent hover:text-accent-foreground hover:shadow-md md:inline-flex"
            >
              金控成員
            </a>
            <button
              aria-label={mobileOpen ? "關閉選單" : "開啟選單"}
              onClick={() => setMobileOpen((v) => !v)}
              className="rounded-md p-2 text-foreground transition-colors hover:bg-secondary lg:hidden"
            >
              {mobileOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
            </button>
          </div>
        </div>

        {/* Mobile nav */}
        {mobileOpen && (
          <nav className="border-t border-border bg-card px-4 py-2 lg:hidden">
            {mainNav.map((item) => (
              <a
                key={item}
                href="#"
                className="block rounded-md px-3 py-2.5 text-sm font-medium text-secondary-foreground transition-colors hover:bg-secondary hover:text-primary"
              >
                {item}
              </a>
            ))}
            <a
              href="#"
              className="mt-2 block rounded-md bg-accent/10 px-3 py-2.5 text-center text-sm font-medium text-accent-foreground"
            >
              金控成員
            </a>
          </nav>
        )}
      </div>
    </header>
  )
}
