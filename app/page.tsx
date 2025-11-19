import { Navigation } from '@/components/navigation'
import { Hero } from '@/components/hero'
import { Collections } from '@/components/collections'
import { Features } from '@/components/features'
import { Story } from '@/components/story'
import { Footer } from '@/components/footer'

export default function Home() {
  return (
    <div className="min-h-screen bg-background">
      <Navigation />
      <Hero />
      <Collections />
      <Features />
      <Story />
      <Footer />
    </div>
  )
}
