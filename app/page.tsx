import { SiteHeader } from "@/components/site-header"
import { HeroCarousel } from "@/components/hero-carousel"
import { AgentSearchBar } from "@/components/agent-search-bar"
import { CardGrid } from "@/components/card-grid"
import { SiteFooter } from "@/components/site-footer"
import { FloatingHelpButton } from "@/components/floating-help-button"

export default function Home() {
  return (
    <div className="min-h-screen bg-background">
      <SiteHeader />
      <main>
        <HeroCarousel />
        <AgentSearchBar />
        <CardGrid />
      </main>
      <SiteFooter />
      <FloatingHelpButton />
    </div>
  )
}
