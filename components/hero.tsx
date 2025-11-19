'use client'

import { ArrowRight } from 'lucide-react'
import { Button } from '@/components/ui/button'
import Image from 'next/image'

export function Hero() {
  return (
    <section className="pt-32 pb-20 px-4 sm:px-6 lg:px-8 bg-gradient-to-b from-secondary/30 to-background">
      <div className="max-w-7xl mx-auto">
        <div className="grid md:grid-cols-2 gap-12 items-center">
          {/* Content */}
          <div className="flex flex-col justify-center">
            <h1 className="text-5xl md:text-6xl font-serif font-bold tracking-tight text-foreground mb-6 text-balance">
              당신의 <span className="text-accent">스타일</span>을 높여보세요
            </h1>
            <p className="text-lg text-muted-foreground mb-8 leading-relaxed text-pretty">
              현대적인 패션의 큐레이션 컬렉션을 발견하세요. 프리미엄 품질, 시대를 초월한 디자인, 그리고 모든 제품의 핵심인 지속가능성.
            </p>
            <div className="flex gap-4 flex-wrap">
              <Button className="bg-primary text-primary-foreground hover:bg-primary/90 px-8 py-6 text-base">
                쇼핑하기
              </Button>
              <Button variant="outline" className="px-8 py-6 text-base">
                더 알아보기
                <ArrowRight className="w-4 h-4 ml-2" />
              </Button>
            </div>
          </div>

          {/* Image */}
					<div className="relative h-96 md:h-full min-h-[500px] rounded-lg overflow-hidden bg-muted">
						<Image
							src="https://images.unsplash.com/photo-1519741497674-611481863552?q=80&w=1920&auto=format&fit=crop"
							alt="패션 모델"
							fill
							sizes="(min-width: 768px) 50vw, 100vw"
							className="object-cover"
							priority
						/>
          </div>
        </div>
      </div>
    </section>
  )
}
