import { Navigation } from '@/components/navigation'
import { Footer } from '@/components/footer'
import { ArrowLeft, Package, Clock, CheckCircle, AlertCircle } from 'lucide-react'
import Link from 'next/link'
import { Button } from '@/components/ui/button'

export default function ReturnsPage() {
  return (
    <div className="min-h-screen bg-background">
      <Navigation />
      <div className="pt-32 pb-20 px-4 sm:px-6 lg:px-8">
        <div className="max-w-4xl mx-auto">
          {/* 헤더 */}
          <div className="mb-8">
            <Link href="/">
              <Button variant="ghost" className="mb-6">
                <ArrowLeft className="w-4 h-4 mr-2" />
                홈으로 돌아가기
              </Button>
            </Link>
            <h1 className="text-4xl md:text-5xl font-serif font-bold text-foreground mb-4">
              반품 안내
            </h1>
            <p className="text-lg text-muted-foreground">
              구매하신 상품의 반품 절차를 안내해드립니다.
            </p>
          </div>

          {/* 반품 절차 */}
          <div className="space-y-8">
            {/* 반품 기간 */}
            <div className="bg-card border border-border rounded-lg p-6">
              <div className="flex items-start gap-4">
                <div className="bg-accent/10 p-3 rounded-lg">
                  <Clock className="w-6 h-6 text-accent" />
                </div>
                <div className="flex-1">
                  <h2 className="text-2xl font-bold text-foreground mb-2">
                    반품 기간
                  </h2>
                  <p className="text-muted-foreground">
                    상품 수령일로부터 <strong className="text-foreground">7일 이내</strong>에 반품 신청이 가능합니다.
                  </p>
                  <p className="text-sm text-muted-foreground mt-2">
                    단, 상품의 내용을 확인하기 위하여 포장을 훼손한 경우에는 반품이 불가능합니다.
                  </p>
                </div>
              </div>
            </div>

            {/* 반품 절차 */}
            <div className="bg-card border border-border rounded-lg p-6">
              <div className="flex items-start gap-4 mb-6">
                <div className="bg-accent/10 p-3 rounded-lg">
                  <Package className="w-6 h-6 text-accent" />
                </div>
                <div className="flex-1">
                  <h2 className="text-2xl font-bold text-foreground mb-4">
                    반품 절차
                  </h2>
                </div>
              </div>
              
              <div className="space-y-4 ml-16">
                <div className="flex gap-4">
                  <div className="flex-shrink-0 w-8 h-8 bg-accent text-accent-foreground rounded-full flex items-center justify-center font-bold">
                    1
                  </div>
                  <div className="flex-1">
                    <h3 className="font-semibold text-foreground mb-1">
                      반품 신청
                    </h3>
                    <p className="text-muted-foreground text-sm">
                      고객센터 또는 마이페이지에서 반품 신청을 해주세요.
                    </p>
                  </div>
                </div>

                <div className="flex gap-4">
                  <div className="flex-shrink-0 w-8 h-8 bg-accent text-accent-foreground rounded-full flex items-center justify-center font-bold">
                    2
                  </div>
                  <div className="flex-1">
                    <h3 className="font-semibold text-foreground mb-1">
                      상품 포장
                    </h3>
                    <p className="text-muted-foreground text-sm">
                      받으신 상품을 원래 포장 상태로 포장해주세요.
                    </p>
                  </div>
                </div>

                <div className="flex gap-4">
                  <div className="flex-shrink-0 w-8 h-8 bg-accent text-accent-foreground rounded-full flex items-center justify-center font-bold">
                    3
                  </div>
                  <div className="flex-1">
                    <h3 className="font-semibold text-foreground mb-1">
                      택배 발송
                    </h3>
                    <p className="text-muted-foreground text-sm">
                      반품 안내에 따라 택배사에 상품을 발송해주세요.
                    </p>
                  </div>
                </div>

                <div className="flex gap-4">
                  <div className="flex-shrink-0 w-8 h-8 bg-accent text-accent-foreground rounded-full flex items-center justify-center font-bold">
                    4
                  </div>
                  <div className="flex-1">
                    <h3 className="font-semibold text-foreground mb-1">
                      환불 처리
                    </h3>
                    <p className="text-muted-foreground text-sm">
                      상품 확인 후 3-5일 이내에 환불이 완료됩니다.
                    </p>
                  </div>
                </div>
              </div>
            </div>

            {/* 반품 불가 사유 */}
            <div className="bg-card border border-border rounded-lg p-6">
              <div className="flex items-start gap-4">
                <div className="bg-destructive/10 p-3 rounded-lg">
                  <AlertCircle className="w-6 h-6 text-destructive" />
                </div>
                <div className="flex-1">
                  <h2 className="text-2xl font-bold text-foreground mb-4">
                    반품 불가 사유
                  </h2>
                  <ul className="space-y-2 text-muted-foreground">
                    <li className="flex items-start gap-2">
                      <span className="text-destructive mt-1">•</span>
                      <span>고객의 단순 변심으로 인한 반품 (상품 수령 후 7일 경과)</span>
                    </li>
                    <li className="flex items-start gap-2">
                      <span className="text-destructive mt-1">•</span>
                      <span>상품 및 포장재를 훼손하여 상품 가치가 상실된 경우</span>
                    </li>
                    <li className="flex items-start gap-2">
                      <span className="text-destructive mt-1">•</span>
                      <span>고객의 사용 또는 일부 소비에 의하여 상품의 가치가 현저히 감소한 경우</span>
                    </li>
                    <li className="flex items-start gap-2">
                      <span className="text-destructive mt-1">•</span>
                      <span>시간의 경과에 의하여 재판매가 곤란할 정도로 상품 등의 가치가 현저히 감소한 경우</span>
                    </li>
                  </ul>
                </div>
              </div>
            </div>

            {/* 환불 안내 */}
            <div className="bg-card border border-border rounded-lg p-6">
              <div className="flex items-start gap-4">
                <div className="bg-green-500/10 p-3 rounded-lg">
                  <CheckCircle className="w-6 h-6 text-green-500" />
                </div>
                <div className="flex-1">
                  <h2 className="text-2xl font-bold text-foreground mb-4">
                    환불 안내
                  </h2>
                  <div className="space-y-3 text-muted-foreground">
                    <p>
                      • 반품 배송비는 <strong className="text-foreground">고객 부담</strong>입니다. (단, 상품 불량 및 오배송의 경우 무료)
                    </p>
                    <p>
                      • 환불은 결제하신 수단으로 <strong className="text-foreground">3-5일 이내</strong>에 처리됩니다.
                    </p>
                    <p>
                      • 카드 결제의 경우, 카드사 사정에 따라 환불 완료까지 최대 7일이 소요될 수 있습니다.
                    </p>
                  </div>
                </div>
              </div>
            </div>

            {/* 문의하기 */}
            <div className="bg-accent/5 border border-accent/20 rounded-lg p-6 text-center">
              <h3 className="text-xl font-bold text-foreground mb-2">
                추가 문의사항이 있으신가요?
              </h3>
              <p className="text-muted-foreground mb-4">
                고객센터로 연락주시면 친절하게 안내해드리겠습니다.
              </p>
              <div className="flex gap-4 justify-center">
                <Button asChild>
                  <a href="mailto:info@stylenova.com">이메일 문의</a>
                </Button>
                <Button variant="outline" asChild>
                  <a href="#contact">고객센터</a>
                </Button>
              </div>
            </div>
          </div>
        </div>
      </div>
      <Footer />
    </div>
  )
}

