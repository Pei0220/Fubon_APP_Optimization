import { TrendingUp, TrendingDown } from "lucide-react"
import { stats } from "@/lib/dashboard-data"
import { cn } from "@/lib/utils"

export function StatCards() {
  return (
    <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-4">
      {stats.map((stat) => {
        const positive = stat.kind === "up"
        const Icon = positive ? TrendingUp : TrendingDown
        return (
          <div
            key={stat.id}
            className="rounded-xl border border-border bg-card p-5 shadow-sm"
          >
            <p className="text-sm text-muted-foreground">{stat.label}</p>
            <div className="mt-2 flex items-end justify-between gap-2">
              <p className="text-3xl font-semibold tracking-tight text-foreground">
                {stat.value}
              </p>
              <span
                className={cn(
                  "flex items-center gap-1 rounded-full px-2 py-0.5 text-xs font-medium",
                  positive
                    ? "bg-accent/25 text-accent-foreground"
                    : "bg-primary/10 text-primary",
                )}
              >
                <Icon className="size-3.5" aria-hidden="true" />
                {stat.delta}
              </span>
            </div>
            <p className="mt-2 text-xs text-muted-foreground">{stat.hint}</p>
          </div>
        )
      })}
    </div>
  )
}
