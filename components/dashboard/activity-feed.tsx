import { activity } from "@/lib/dashboard-data"

export function ActivityFeed() {
  return (
    <div className="rounded-xl border border-border bg-card p-5 shadow-sm">
      <div className="mb-4">
        <h2 className="text-sm font-semibold text-foreground">團隊動態</h2>
        <p className="text-xs text-muted-foreground">最新的操作紀錄</p>
      </div>

      <ol className="relative flex flex-col gap-5 border-l border-border pl-5">
        {activity.map((item) => (
          <li key={item.id} className="relative">
            <span className="absolute -left-[23px] top-1 size-2.5 rounded-full border-2 border-card bg-primary" />
            <p className="text-sm text-foreground">
              <span className="font-medium">{item.user}</span>{" "}
              <span className="text-muted-foreground">{item.action}</span>{" "}
              <span className="font-medium text-primary">{item.target}</span>
            </p>
            <p className="mt-0.5 text-xs text-muted-foreground">{item.time}</p>
          </li>
        ))}
      </ol>
    </div>
  )
}
