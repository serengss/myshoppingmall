'use client'

import { ArrowRight } from 'lucide-react'

export function Collections() {
  const collections = [
    {
      name: '봄/여름',
      description: '화창한 계절을 위한 신선한 색상과 가벼운 소재',
      color: 'bg-gradient-to-br from-yellow-50 to-orange-50',
    },
    {
      name: '가을/겨울',
      description: '추운 계절을 위한 따뜻한 톤과 아늑한 텍스처',
      color: 'bg-gradient-to-br from-slate-50 to-stone-50',
    },
    {
      name: '에센셜',
      description: '모든 것과 잘 어울리는 시대를 초월한 베이직 아이템',
      color: 'bg-gradient-to-br from-zinc-50 to-slate-50',
    },
  ]

  return (
    <section id="collections" className="py-20 px-4 sm:px-6 lg:px-8 bg-background">
      <div className="max-w-7xl mx-auto">
        <div className="mb-12">
          <h2 className="text-4xl md:text-5xl font-serif font-bold text-foreground mb-4">
            우리의 컬렉션
          </h2>
          <p className="text-lg text-muted-foreground">
            모든 계절을 위해 디자인된 신중하게 큐레이션된 선택을 탐색하세요
          </p>
        </div>

        <div className="grid md:grid-cols-3 gap-6">
          {collections.map((collection) => (
            <div
              key={collection.name}
              className={`group cursor-pointer rounded-lg overflow-hidden transition-transform duration-300 hover:shadow-lg hover:-translate-y-2`}
            >
              <div className={`${collection.color} h-72 flex flex-col justify-end p-8 relative`}>
                <div className="mb-4">
                  <h3 className="text-2xl font-bold text-foreground mb-2">
                    {collection.name}
                  </h3>
                  <p className="text-muted-foreground text-sm">
                    {collection.description}
                  </p>
                </div>
                <div className="flex items-center text-accent font-semibold hover:gap-2 transition-all">
                  둘러보기 <ArrowRight className="w-4 h-4 ml-2" />
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
