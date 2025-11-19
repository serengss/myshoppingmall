export function Features() {
  const features = [
    {
      icon: '🌿',
      title: '지속가능성',
      description: '윤리적으로 조달된 소재와 친환경 생산',
    },
    {
      icon: '✨',
      title: '프리미엄 품질',
      description: '최고 수준의 장인정신과 내구성',
    },
    {
      icon: '⚡',
      title: '빠른 배송',
      description: '모든 주문에 무료 반품 서비스와 함께 빠른 배송',
    },
  ]

  return (
    <section className="py-20 px-4 sm:px-6 lg:px-8 bg-secondary/20">
      <div className="max-w-7xl mx-auto">
        <div className="grid md:grid-cols-3 gap-8">
          {features.map((feature) => (
            <div key={feature.title} className="text-center">
              <div className="text-5xl mb-4">{feature.icon}</div>
              <h3 className="text-2xl font-bold text-foreground mb-3">
                {feature.title}
              </h3>
              <p className="text-muted-foreground leading-relaxed">
                {feature.description}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
