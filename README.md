# VOIDX MVP

AI 기반 특허 공백 탐지 및 산업 전환 인사이트 플랫폼의 기능형 MVP 웹사이트입니다. 실제 AI/API는 연결하지 않고, 심사위원이 서비스 흐름과 수익 모델을 바로 확인할 수 있도록 더미 데이터 기반 데모로 구성했습니다.

## 주요 기능

- 랜딩페이지와 CTA 스크롤
- 키워드 기반 특허 공백 탐지 데모
- 사업아이템 구상 아이디어 추천
- 검색 결과와 연동되는 기술 관계 그래프
- 거래 가능 기술 카드와 예상 거래 가격 표시
- 3D 홀로그램 스타일 산업 전환 지도
- Recharts 기반 산업 전환 지표 차트
- VOIDX Pricing 요금제 섹션
- 기술 거래 프로세스와 하단 신뢰 카드
- 모바일 반응형 다크 테마 UI

## 실행 방법

```bash
npm install
npm run dev -- --port 5175
```

브라우저에서 `http://localhost:5175/`로 접속하면 됩니다.

## 빌드

```bash
npm run build
```

빌드 결과물은 `dist` 폴더에 생성됩니다.

## Vercel 배포 설정

이 프로젝트는 Vercel 배포를 위해 `vercel.json`을 포함합니다.

- Install Command: `npm install`
- Build Command: `npm run build`
- Output Directory: `dist`
- SPA 라우팅 대응: 모든 경로를 `index.html`로 rewrite

## GitHub 업로드

```bash
git init
git add .
git commit -m "Initial VOIDX MVP website"
git branch -M main
git remote add origin https://github.com/Aiden9-9-9/voidx-mvp.git
git push -u origin main
```

## Vercel 배포

1. [Vercel New Project](https://vercel.com/new)에 접속합니다.
2. GitHub 저장소 `Aiden9-9-9/voidx-mvp`를 Import합니다.
3. Framework Preset은 `Vite`로 선택합니다.
4. Build Command는 `npm run build`, Output Directory는 `dist`로 둡니다.
5. `Deploy`를 누릅니다.

## 기술 스택

- React
- TypeScript
- Vite
- Tailwind CSS
- Framer Motion
- Recharts
- Lucide React
