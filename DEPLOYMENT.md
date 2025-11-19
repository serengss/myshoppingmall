# 배포 가이드

## Vercel 배포 방법

### 방법 1: GitHub 연동 (추천) ⭐

1. **GitHub에 코드 업로드**
   ```bash
   git init
   git add .
   git commit -m "Initial commit"
   git branch -M main
   git remote add origin https://github.com/사용자명/저장소명.git
   git push -u origin main
   ```

2. **Vercel 배포**
   - https://vercel.com 접속
   - GitHub 계정으로 로그인
   - "Add New Project" 클릭
   - 저장소 선택 후 "Deploy" 클릭
   - 자동으로 배포 완료!

### 방법 2: Vercel CLI

```bash
# Vercel CLI 설치
npm i -g vercel

# 프로젝트 디렉토리에서 실행
vercel

# 배포 완료 후
vercel --prod
```

## 배포 전 확인사항

1. ✅ `package.json`에 빌드 스크립트 확인
2. ✅ 환경 변수가 있다면 Vercel 대시보드에서 설정
3. ✅ 외부 이미지 도메인은 `next.config.ts`에 이미 설정됨

## 배포 후

- 자동 HTTPS 제공
- 커스텀 도메인 연결 가능
- GitHub 푸시 시 자동 재배포

## 무료 티어 제한

- 월 100GB 대역폭
- 무제한 요청
- 자동 SSL 인증서
- 커스텀 도메인 지원

