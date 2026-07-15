"use client"

import { useCallback, useEffect, useState } from "react"
import { ChevronLeft, ChevronRight } from "lucide-react"

type Slide = {
  image: string
  alt: string
  title: string
  lines: string[]
}

const slides: Slide[] = [
  {
    image: "/images/hero-car.png",
    alt: "白色汽車特寫",
    title: "汽機車險",
    lines: ["多樣化商品客製組合", "為您的愛車規劃安心保障"],
  },
  {
    image: "/images/card-medical-family.png",
    alt: "雙手守護家庭",
    title: "醫療保障",
    lines: ["全方位醫療保障方案", "守護全家人的健康"],
  },
  {
    image: "/images/card-team.png",
    alt: "專業團隊",
    title: "專業達人團隊",
    lines: ["專業保代顧問服務", "為您量身打造保險規劃"],
  },
]

export function HeroCarousel() {
  const [index, setIndex] = useState(0)

  const go = useCallback(
    (next: number) => setIndex((next + slides.length) % slides.length),
    [],
  )

  useEffect(() => {
    const id = setInterval(() => setIndex((i) => (i + 1) % slides.length), 6000)
    return () => clearInterval(id)
  }, [])

  return (
    <section className="relative w-full overflow-hidden bg-secondary" aria-roledescription="carousel">
      <div className="relative h-[340px] w-full sm:h-[420px] md:h-[520px]">
        {slides.map((slide, i) => (
          <div
            key={slide.title}
            className={`absolute inset-0 transition-opacity duration-700 ${
              i === index ? "opacity-100" : "pointer-events-none opacity-0"
            }`}
            aria-hidden={i !== index}
          >
            <img
              src={slide.image || "/placeholder.svg"}
              alt={slide.alt}
              className="h-full w-full object-cover"
            />
            <div className="absolute inset-0 bg-gradient-to-r from-background/70 via-background/20 to-transparent" />

            <div className="absolute inset-0">
              <div className="mx-auto flex h-full max-w-7xl items-center px-4">
                <div className="max-w-md rounded-md bg-card/85 p-6 shadow-lg backdrop-blur-sm sm:p-8">
                  <h2 className="text-3xl font-bold tracking-[0.15em] text-foreground sm:text-4xl">
                    {slide.title}
                  </h2>
                  <div className="mt-4 space-y-1 text-lg tracking-[0.1em] text-muted-foreground sm:text-xl">
                    {slide.lines.map((line) => (
                      <p key={line}>{line}</p>
                    ))}
                  </div>
                  <button className="mt-6 rounded-md bg-primary px-6 py-2.5 text-sm font-medium text-primary-foreground shadow-sm transition-all hover:-translate-y-0.5 hover:bg-primary/90 hover:shadow-md">
                    立即了解
                  </button>
                </div>
              </div>
            </div>
          </div>
        ))}
      </div>

      {/* Arrows */}
      <button
        aria-label="上一張"
        onClick={() => go(index - 1)}
        className="absolute left-3 top-1/2 hidden -translate-y-1/2 rounded-full bg-card/80 p-2 text-foreground shadow-sm transition-all hover:bg-card hover:shadow-md md:inline-flex"
      >
        <ChevronLeft className="h-5 w-5" />
      </button>
      <button
        aria-label="下一張"
        onClick={() => go(index + 1)}
        className="absolute right-3 top-1/2 hidden -translate-y-1/2 rounded-full bg-card/80 p-2 text-foreground shadow-sm transition-all hover:bg-card hover:shadow-md md:inline-flex"
      >
        <ChevronRight className="h-5 w-5" />
      </button>

      {/* Dots */}
      <div className="absolute bottom-5 left-1/2 flex -translate-x-1/2 gap-2">
        {slides.map((slide, i) => (
          <button
            key={slide.title}
            aria-label={`切換至第 ${i + 1} 張`}
            onClick={() => setIndex(i)}
            className={`h-2.5 rounded-full transition-all ${
              i === index ? "w-6 bg-primary" : "w-2.5 bg-foreground/30 hover:bg-foreground/50"
            }`}
          />
        ))}
      </div>
    </section>
  )
}
