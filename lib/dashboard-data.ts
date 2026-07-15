export type StatKind = "up" | "down"

export const stats = [
  {
    id: "generations",
    label: "程式碼生成數",
    value: "48,392",
    delta: "+12.5%",
    kind: "up" as StatKind,
    hint: "較上週",
  },
  {
    id: "users",
    label: "活躍使用者",
    value: "3,271",
    delta: "+8.2%",
    kind: "up" as StatKind,
    hint: "過去 7 天",
  },
  {
    id: "tokens",
    label: "Token 用量",
    value: "92.4M",
    delta: "+21.7%",
    kind: "up" as StatKind,
    hint: "本月累計",
  },
  {
    id: "latency",
    label: "平均延遲",
    value: "1.28s",
    delta: "-4.1%",
    kind: "down" as StatKind,
    hint: "回應時間下降",
  },
]

// 14 天生成量趨勢（用於面積圖）
export const usageSeries = [
  1820, 2010, 1760, 2340, 2680, 2450, 2900, 3120, 2980, 3450, 3610, 3380, 3920, 4180,
]

export const modelUsage = [
  { name: "GPT-4o", share: 42, calls: "20.3k", color: "var(--chart-1)" },
  { name: "Claude 3.5 Sonnet", share: 28, calls: "13.5k", color: "var(--chart-2)" },
  { name: "Gemini 2.0", share: 17, calls: "8.2k", color: "var(--chart-3)" },
  { name: "Llama 3.1", share: 9, calls: "4.4k", color: "var(--chart-4)" },
  { name: "其他", share: 4, calls: "1.9k", color: "var(--chart-5)" },
]

export type GenStatus = "success" | "failed" | "running"

export const recentGenerations: {
  id: string
  prompt: string
  user: string
  framework: string
  model: string
  tokens: string
  status: GenStatus
  time: string
}[] = [
  {
    id: "gen_9f2a",
    prompt: "建立響應式定價頁面元件",
    user: "amy.chen",
    framework: "Next.js",
    model: "GPT-4o",
    tokens: "4,210",
    status: "success",
    time: "2 分鐘前",
  },
  {
    id: "gen_7c1b",
    prompt: "修復深色模式的對比問題",
    user: "kevin.lu",
    framework: "React",
    model: "Claude 3.5",
    tokens: "1,980",
    status: "success",
    time: "8 分鐘前",
  },
  {
    id: "gen_5e8d",
    prompt: "產生後台資料表格與分頁",
    user: "sara.wang",
    framework: "Vue",
    model: "Gemini 2.0",
    tokens: "6,540",
    status: "running",
    time: "12 分鐘前",
  },
  {
    id: "gen_3a4f",
    prompt: "串接 Stripe 結帳流程",
    user: "leo.huang",
    framework: "Next.js",
    model: "GPT-4o",
    tokens: "8,120",
    status: "failed",
    time: "21 分鐘前",
  },
  {
    id: "gen_1b6c",
    prompt: "重構驗證表單邏輯",
    user: "mia.lin",
    framework: "Svelte",
    model: "Llama 3.1",
    tokens: "3,050",
    status: "success",
    time: "34 分鐘前",
  },
]

export const activity = [
  { id: 1, user: "amy.chen", action: "發布了新版本", target: "定價頁面 v3", time: "剛剛" },
  { id: 2, user: "系統", action: "自動擴充運算節點", target: "region us-east", time: "5 分鐘前" },
  { id: 3, user: "kevin.lu", action: "更新了 API 金鑰", target: "production", time: "18 分鐘前" },
  { id: 4, user: "sara.wang", action: "邀請了新成員", target: "team-frontend", time: "1 小時前" },
]
