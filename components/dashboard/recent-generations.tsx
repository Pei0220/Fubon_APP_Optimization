import { CheckCircle2, XCircle, Loader2 } from "lucide-react"
import { recentGenerations, type GenStatus } from "@/lib/dashboard-data"
import { cn } from "@/lib/utils"

const statusConfig: Record<
  GenStatus,
  { label: string; icon: typeof CheckCircle2; className: string }
> = {
  success: {
    label: "完成",
    icon: CheckCircle2,
    className: "bg-accent/25 text-accent-foreground",
  },
  failed: {
    label: "失敗",
    icon: XCircle,
    className: "bg-destructive/10 text-destructive",
  },
  running: {
    label: "執行中",
    icon: Loader2,
    className: "bg-primary/10 text-primary",
  },
}

export function RecentGenerations() {
  return (
    <div className="rounded-xl border border-border bg-card shadow-sm">
      <div className="flex items-center justify-between border-b border-border p-5">
        <div>
          <h2 className="text-sm font-semibold text-foreground">最近生成紀錄</h2>
          <p className="text-xs text-muted-foreground">即時的程式碼生成請求</p>
        </div>
        <button className="text-sm font-medium text-primary transition-colors hover:opacity-80">
          查看全部
        </button>
      </div>

      <div className="overflow-x-auto">
        <table className="w-full min-w-[720px] text-left text-sm">
          <thead>
            <tr className="text-xs uppercase tracking-wide text-muted-foreground">
              <th className="px-5 py-3 font-medium">提示 / ID</th>
              <th className="px-5 py-3 font-medium">使用者</th>
              <th className="px-5 py-3 font-medium">框架</th>
              <th className="px-5 py-3 font-medium">模型</th>
              <th className="px-5 py-3 font-medium">Tokens</th>
              <th className="px-5 py-3 font-medium">狀態</th>
              <th className="px-5 py-3 font-medium">時間</th>
            </tr>
          </thead>
          <tbody>
            {recentGenerations.map((gen) => {
              const s = statusConfig[gen.status]
              const Icon = s.icon
              return (
                <tr
                  key={gen.id}
                  className="border-t border-border transition-colors hover:bg-muted/50"
                >
                  <td className="px-5 py-3">
                    <p className="font-medium text-foreground">{gen.prompt}</p>
                    <p className="font-mono text-xs text-muted-foreground">{gen.id}</p>
                  </td>
                  <td className="px-5 py-3 text-muted-foreground">{gen.user}</td>
                  <td className="px-5 py-3">
                    <span className="rounded-md bg-muted px-2 py-0.5 text-xs font-medium text-foreground">
                      {gen.framework}
                    </span>
                  </td>
                  <td className="px-5 py-3 text-muted-foreground">{gen.model}</td>
                  <td className="px-5 py-3 font-mono text-muted-foreground">{gen.tokens}</td>
                  <td className="px-5 py-3">
                    <span
                      className={cn(
                        "inline-flex items-center gap-1.5 rounded-full px-2 py-0.5 text-xs font-medium",
                        s.className,
                      )}
                    >
                      <Icon
                        className={cn(
                          "size-3.5",
                          gen.status === "running" && "animate-spin",
                        )}
                        aria-hidden="true"
                      />
                      {s.label}
                    </span>
                  </td>
                  <td className="px-5 py-3 whitespace-nowrap text-muted-foreground">
                    {gen.time}
                  </td>
                </tr>
              )
            })}
          </tbody>
        </table>
      </div>
    </div>
  )
}
