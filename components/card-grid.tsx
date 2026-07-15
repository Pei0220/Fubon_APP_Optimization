import { ArrowRight } from "lucide-react"

type CardItem = {
  image: string
  alt: string
  tag: string
  title: string
  desc: string
}

function InfoCard({ item }: { item: CardItem }) {
  return (
    <a
      href="#"
      className="group flex flex-col overflow-hidden rounded-md border border-border bg-card shadow-sm transition-all duration-300 hover:-translate-y-1 hover:shadow-lg"
    >
      <div className="aspect-[4/3] overflow-hidden">
        <img
          src={item.image || "/placeholder.svg"}
          alt={item.alt}
          className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
        />
      </div>
      <div className="flex flex-1 flex-col p-4">
        <span className="mb-2 inline-flex w-fit rounded-md bg-accent/15 px-2 py-0.5 text-xs font-medium text-accent-foreground">
          {item.tag}
        </span>
        <h3 className="text-lg font-semibold text-foreground">{item.title}</h3>
        <p className="mt-1 text-sm leading-relaxed text-muted-foreground">{item.desc}</p>
        <span className="mt-3 inline-flex items-center gap-1 text-sm font-medium text-primary transition-colors group-hover:text-primary/80">
          了解更多
          <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
        </span>
      </div>
    </a>
  )
}

function CardSection({ title, items }: { title: string; items: CardItem[] }) {
  return (
    <section className="mx-auto max-w-7xl px-4 py-6">
      <div className="mb-5 flex items-center gap-3">
        <span className="h-6 w-1.5 rounded-full bg-primary" />
        <h2 className="text-xl font-bold tracking-tight text-foreground">{title}</h2>
      </div>
      <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
        {items.map((item) => (
          <InfoCard key={item.title} item={item} />
        ))}
      </div>
    </section>
  )
}

const products: CardItem[] = [
  {
    image: "/images/card-medical-family.png",
    alt: "雙手守護家庭與草地",
    tag: "精選商品",
    title: "金享福",
    desc: "全方位醫療保障完整防護，為全家人打造安心後盾。",
  },
  {
    image: "/images/card-doctor.png",
    alt: "醫師與病患握手",
    tag: "熱門主打",
    title: "新抗癌達標",
    desc: "全國首創高端醫療選擇權，領先守護您的健康。",
  },
  {
    image: "/images/card-healthtech.png",
    alt: "數位醫療科技介面",
    tag: "健康醫療新知",
    title: "健康醫療新知",
    desc: "掌握最新醫療科技趨勢，為保障規劃提供專業洞察。",
  },
]

const news: CardItem[] = [
  {
    image: "/images/card-celebrate.png",
    alt: "都會中歡呼的女性",
    tag: "好康活動",
    title: "好康活動推薦",
    desc: "精選限時優惠與會員專屬活動，錯過不再。",
  },
  {
    image: "/images/card-team.png",
    alt: "專業商務團隊",
    tag: "品牌故事",
    title: "活力富邦·魅力行銷",
    desc: "認識富邦專業達人團隊，感受活力與熱忱。",
  },
  {
    image: "/images/card-doctor.png",
    alt: "醫療照護",
    tag: "健康醫療新知",
    title: "健康照護專欄",
    desc: "定期分享健康照護知識，陪伴您與家人的每一天。",
  },
]

export function CardGrid() {
  return (
    <>
      <CardSection title="精選商品" items={products} />
      <CardSection title="最新消息與新知" items={news} />
    </>
  )
}
