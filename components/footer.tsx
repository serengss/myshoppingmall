import { Mail, Phone, MapPin } from 'lucide-react'

export function Footer() {
  return (
    <footer id="contact" className="bg-primary text-primary-foreground py-16 px-4 sm:px-6 lg:px-8">
      <div className="max-w-7xl mx-auto">
        <div className="grid md:grid-cols-4 gap-8 mb-12">
          {/* Brand */}
          <div>
            <h3 className="text-xl font-bold mb-4">STYLENOVA</h3>
            <p className="text-sm text-primary-foreground/80">
              지속가능성과 품질에 대한 약속을 가진 프리미엄 현대 패션.
            </p>
          </div>

          {/* Links */}
          <div>
            <h4 className="font-bold mb-4">쇼핑</h4>
            <ul className="space-y-2 text-sm text-primary-foreground/80">
              <li><a href="#" className="hover:text-primary-foreground transition">신상품</a></li>
              <li><a href="#" className="hover:text-primary-foreground transition">베스트셀러</a></li>
              <li><a href="#" className="hover:text-primary-foreground transition">세일</a></li>
              <li><a href="#" className="hover:text-primary-foreground transition">컬렉션</a></li>
            </ul>
          </div>

          {/* Support */}
          <div>
            <h4 className="font-bold mb-4">고객지원</h4>
            <ul className="space-y-2 text-sm text-primary-foreground/80">
              <li><a href="#" className="hover:text-primary-foreground transition">문의하기</a></li>
              <li><a href="#" className="hover:text-primary-foreground transition">배송 정보</a></li>
              <li><a href="/returns" className="hover:text-primary-foreground transition">반품</a></li>
              <li><a href="#" className="hover:text-primary-foreground transition">자주 묻는 질문</a></li>
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h4 className="font-bold mb-4">연락처</h4>
            <div className="space-y-3 text-sm text-primary-foreground/80">
              <div className="flex items-center gap-2">
                <Mail className="w-4 h-4" />
                <a href="mailto:info@stylenova.com" className="hover:text-primary-foreground transition">
                  info@stylenova.com
                </a>
              </div>
              <div className="flex items-center gap-2">
                <Phone className="w-4 h-4" />
                <span>+82 2 XXXX XXXX</span>
              </div>
              <div className="flex items-start gap-2">
                <MapPin className="w-4 h-4 mt-1 flex-shrink-0" />
                <span>서울, 대한민국</span>
              </div>
            </div>
          </div>
        </div>

        {/* Divider */}
        <div className="border-t border-primary-foreground/20 pt-8">
          <div className="flex flex-col md:flex-row justify-between items-center text-sm text-primary-foreground/80">
            <p>&copy; 2025 StyleNova. 모든 권리 보유.</p>
            <div className="flex gap-6 mt-4 md:mt-0">
              <a href="#" className="hover:text-primary-foreground transition">개인정보처리방침</a>
              <a href="#" className="hover:text-primary-foreground transition">이용약관</a>
              <a href="#" className="hover:text-primary-foreground transition">쿠키</a>
            </div>
          </div>
        </div>
      </div>
    </footer>
  )
}
