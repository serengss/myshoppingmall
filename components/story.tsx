import Image from 'next/image'

export function Story() {
  return (
    <section id="about" className="py-20 px-4 sm:px-6 lg:px-8 bg-background">
      <div className="max-w-7xl mx-auto">
        <div className="grid md:grid-cols-2 gap-12 items-center">
          {/* Image */}
          <div className="relative h-96 md:h-full min-h-[500px] rounded-lg overflow-hidden bg-muted order-2 md:order-1">
            <Image
              src="https://www.jungle.co.kr/image/648a2b034ea5a53f915a6ca9"
              alt="우리 스튜디오"
              fill
              sizes="(min-width: 768px) 50vw, 100vw"
              className="object-cover"
            />
          </div>

          {/* Content */}
          <div className="flex flex-col justify-center order-1 md:order-2">
            <h2 className="text-4xl md:text-5xl font-serif font-bold text-foreground mb-6">
              우리의 이야기
            </h2>
            <p className="text-lg text-muted-foreground mb-6 leading-relaxed">
              2015년에 설립된 StyleNova는 우아함과 지속가능성을 결합한 현대 패션에 대한 열정에서 탄생했습니다. 우리는 스타일이 윤리를 타협해서는 안 된다고 믿습니다.
            </p>
            <p className="text-lg text-muted-foreground mb-8 leading-relaxed">
              우리 컬렉션의 모든 제품은 경험이 풍부한 디자이너 팀이 신중하게 디자인하고, 숙련된 장인들이 최고의 소재를 사용하여 정성스럽게 제작합니다.
            </p>
            <div className="flex gap-8">
              <div>
                <p className="text-3xl font-bold text-accent">500K+</p>
                <p className="text-muted-foreground">만족한 고객</p>
              </div>
              <div>
                <p className="text-3xl font-bold text-accent">50+</p>
                <p className="text-muted-foreground">월간 신규 디자인</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
