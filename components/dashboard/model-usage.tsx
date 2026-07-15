import { modelUsage } from "@/lib/dashboard-data"

export function ModelUsage() {
  return (
    <div className="rounded-xl border border-border bg-card p-5 shadow-sm">
      <div className="mb-4">
        <h2 className="text-sm font-semibold text-foreground">模型使用分佈</h2>
        <p className="text-xs text-muted-foreground">依 API 呼叫次數統計</p>
      </div>

      <div className="flex flex-col gap-4">
        {modelUsage.map((m) => (
          <div key={m.name} className="flex flex-col gap-1.5">
            <div className="flex items-center justify-between text-sm">
              <div className="flex items-center gap-2">
                <span
                  className="size-2.5 rounded-full"
                  style={{ backgroundColor: m.color }}
                />
                <span className="font-medium text-foreground">{m.name}</span>
              </div>
              <span className="text-muted-foreground">
                {m.calls} <span className="text-foreground">· {m.share}%</span>
              </span>
            </div>
            <div className="h-2 w-full overflow-hidden rounded-full bg-muted">
              <div
                className="h-full rounded-full"
                style={{ width: `${m.share}%`, backgroundColor: m.color }}
              />
            </div>
          </div>
        ))}
      </div>
    </div>
  )
}
