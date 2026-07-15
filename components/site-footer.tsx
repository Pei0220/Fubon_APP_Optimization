"use client"

import { ChevronUp } from "lucide-react"

const footerLinks = [
  "人才招募",
  "法定揭露事項",
  "服務據點",
  "網站隱私權聲明",
  "隱私權聲明",
  "消費者保護",
  "服務中心",
  "共同行銷商品",
  "採購專區",
]

const relatedLinks = [
  { title: "富邦金控", url: "#" },
  { title: "富邦保險", url: "#" },
  { title: "客戶服務", url: "#" },
  { title: "保險知識", url: "#" },
]

export function SiteFooter() {
  return (
    <footer className="mt-16 border-t border-border bg-secondary">
      <div className="mx-auto max-w-7xl px-4 py-12">
        {/* 主要頁尾內容 */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-8">
          {/* 相關連結區塊 */}
          <div>
            <h3 className="text-sm font-semibold text-foreground mb-4">相關連結</h3>
            <ul className="space-y-2">
              {relatedLinks.map((link) => (
                <li key={link.title}>
                  <a
                    href={link.url}
                    className="text-sm text-muted-foreground transition-all hover:text-primary hover:underline"
                  >
                    {link.title}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* 服務導航 */}
          <div>
            <h3 className="text-sm font-semibold text-foreground mb-4">服務</h3>
            <ul className="space-y-2">
              {footerLinks.slice(0, 5).map((link) => (
                <li key={link}>
                  <a
                    href="#"
                    className="text-sm text-muted-foreground transition-all hover:text-primary hover:underline"
                  >
                    {link}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* 快速聯繫 */}
          <div>
            <h3 className="text-sm font-semibold text-foreground mb-4">快速聯繫</h3>
            <ul className="space-y-2">
              <li>
                <a
                  href="#"
                  className="text-sm text-muted-foreground transition-all hover:text-primary hover:underline"
                >
                  常見問題
                </a>
              </li>
              <li>
                <a
                  href="#"
                  className="text-sm text-muted-foreground transition-all hover:text-primary hover:underline"
                >
                  檢舉信箱
                </a>
              </li>
              <li>
                <a
                  href="#"
                  className="text-sm text-muted-foreground transition-all hover:text-primary hover:underline"
                >
                  聯繫我們
                </a>
              </li>
              <li>
                <a
                  href="tel:+886212345678"
                  className="text-sm text-muted-foreground transition-all hover:text-primary hover:underline"
                >
                  客服電話：(02) 1234-5678
                </a>
              </li>
            </ul>
          </div>
        </div>

        {/* 分隔線 */}
        <div className="border-t border-border/50 my-8" />

        {/* 版權與瀏覽器資訊 */}
        <nav className="mb-6 flex flex-wrap justify-center gap-x-4 gap-y-2 border-b border-border/50 pb-6">
          {footerLinks.map((link) => (
            <a
              key={link}
              href="#"
              className="text-xs text-muted-foreground transition-all hover:text-primary"
            >
              {link}
            </a>
          ))}
        </nav>

        <div className="space-y-2 text-center text-xs text-muted-foreground">
          <p>© 富邦科技保險代理人股份有限公司</p>
          <p>建議瀏覽器版本：Microsoft Edge、Google Chrome、Firefox 以上最新版本</p>
        </div>
      </div>

      {/* 回到頂部按鈕 */}
      <button
        aria-label="回到頂部"
        onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}
        className="fixed bottom-6 right-6 z-40 inline-flex flex-col items-center rounded-md bg-primary p-3 text-primary-foreground shadow-md transition-all hover:-translate-y-0.5 hover:shadow-lg"
      >
        <ChevronUp className="h-5 w-5" />
        <span className="text-[10px] font-medium">TOP</span>
      </button>
    </footer>
  )
}
