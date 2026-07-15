import { usageSeries } from "@/lib/dashboard-data"

const W = 640
const H = 220
const PAD = 8

function buildPaths(data: number[]) {
  const max = Math.max(...data)
  const min = Math.min(...data)
  const range = max - min || 1
  const stepX = (W - PAD * 2) / (data.length - 1)

  const points = data.map((v, i) => {
    const x = PAD + i * stepX
    const y = PAD + (H - PAD * 2) * (1 - (v - min) / range)
    return [x, y] as const
  })

  const line = points
    .map(([x, y], i) => `${i === 0 ? "M" : "L"}${x.toFixed(1)},${y.toFixed(1)}`)
    .join(" ")

  const area = `${line} L${points[points.length - 1][0].toFixed(1)},${H - PAD} L${points[0][0].toFixed(
    1,
  )},${H - PAD} Z`

  return { line, area, points }
}

export function UsageChart() {
  const { line, area, points } = buildPaths(usageSeries)

  return (
    <div className="rounded-xl border border-border bg-card p-5 shadow-sm">
      <div className="flex items-start justify-between">
        <div>
          <h2 className="text-sm font-semibold text-foreground">生成量趨勢</h2>
          <p className="text-xs text-muted-foreground">過去 14 天每日程式碼生成次數</p>
        </div>
        <div className="flex items-center gap-2 rounded-lg bg-muted px-2.5 py-1 text-xs font-medium text-muted-foreground">
          <span className="size-2 rounded-full bg-[var(--chart-1)]" />
          每日生成
        </div>
      </div>

      <div className="mt-4">
        <svg
          viewBox={`0 0 ${W} ${H}`}
          className="h-56 w-full"
          preserveAspectRatio="none"
          role="img"
          aria-label="生成量趨勢面積圖"
        >
          <defs>
            <linearGradient id="usageFill" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stopColor="var(--chart-1)" stopOpacity="0.35" />
              <stop offset="100%" stopColor="var(--chart-1)" stopOpacity="0" />
            </linearGradient>
          </defs>

          {[0.25, 0.5, 0.75].map((f) => (
            <line
              key={f}
              x1={PAD}
              x2={W - PAD}
              y1={PAD + (H - PAD * 2) * f}
              y2={PAD + (H - PAD * 2) * f}
              stroke="var(--border)"
              strokeWidth="1"
              strokeDasharray="4 4"
            />
          ))}

          <path d={area} fill="url(#usageFill)" />
          <path
            d={line}
            fill="none"
            stroke="var(--chart-1)"
            strokeWidth="2.5"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
          {points.map(([x, y], i) => (
            <circle key={i} cx={x} cy={y} r="2.5" fill="var(--chart-1)" />
          ))}
        </svg>
      </div>
    </div>
  )
}
