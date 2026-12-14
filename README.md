# 아르드뽀에스테틱 웹사이트 (artdepeau.care)

Astro 정적 사이트. 프랑스 아틀리에 콘셉트의 프리미엄 디자인 + SEO/AEO/GEO.

## 실행
```bash
npm install
npm run dev      # http://localhost:4321
npm run build    # dist/ 에 정적 파일 생성
```

## 내용 수정 (코드 몰라도 됨)
- `src/data/site.json` — 주소·전화·영업시간·네이버 플레이스
- `src/data/programs.json` — 관리 카테고리 4개 / 프로그램 16개 (설명·효과·시간·가격·**단계별 과정**·FAQ)
- `src/data/glossary.json` — 용어 풀이
- `src/data/reviews.json` — 후기 `[{ "text": "...", "author": "네이버 방문자", "source": "네이버 플레이스", "url": "" }]`
- 이미지: `public/images/<이름>-1600.webp`, `-800.webp` / 히어로 영상: `public/video/hero.mp4`

## SEO 포함 사항
페이지별 title·description·canonical, OG 이미지, JSON-LD(BeautySalon, Service, HowTo, FAQPage, BreadcrumbList), sitemap-index.xml, robots.txt, /llms.txt, 네이버 사이트 인증 메타.

## 배포 (GitHub Pages + artdepeau.care)
1. 저장소 Settings → Pages → Source: **GitHub Actions**
2. `main`에 push하면 `.github/workflows/deploy.yml`이 자동 빌드·배포
3. Settings → Pages → Custom domain: `artdepeau.care` 입력, **Enforce HTTPS** 체크
4. 도메인 DNS: A 레코드 `@` → 185.199.108.153 / 185.199.109.153 / 185.199.110.153 / 185.199.111.153, CNAME `www` → `artdepeau.github.io`
