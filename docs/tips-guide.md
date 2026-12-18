# 피부관리팁(Journal) 작성·발행 가이드

자동 발행(월·수·금)과 사람이 직접 쓰는 글 모두 이 가이드를 따른다.

## 파일 구조
- 글: `src/content/tips/<english-slug>.md` (frontmatter + Markdown/HTML 본문)
- 표지 이미지: `public/images/<cover>-800.webp`, `<cover>-1600.webp`, `og-<cover>.jpg`(1200×630)
  - 원본 PNG/JPG → `python3 scripts/tip-image.py <원본> <cover이름>` 으로 세 파일 생성
- 공개 규칙: `date`(KST, YYYY-MM-DD)가 오늘 이하이면 공개. 미래 날짜 글은 매일 00:10 KST 재빌드 때 자동 공개.
- 목록·RSS·llms.txt·sitemap·구조화 데이터(BlogPosting, FAQPage, BreadcrumbList)는 자동 생성.

## Frontmatter
```yaml
title: "검색 의도가 담긴 제목 (30~45자)"
description: "요약 120~160자. 무엇을, 어떤 근거로 정리했는지"
date: "YYYY-MM-DD"
category: "청소년 여드름 | 성인 여드름 | 세안법 | 홈케어 | 피부 기초"
keywords: ["...", "..."]   # 5~7개, 한국어 검색어
cover: "tip-<slug>"
coverAlt: "이미지 속 사물을 구체적으로 묘사"
readMins: 7
faq:            # 3~4개, 질문은 실제 검색 문장처럼
  - q: "..."
    a: "..."
sources:        # 4~6개, 실제로 확인한 자료만
  - text: "저자. 제목. 학술지. 연도;권(호):쪽."
    url: "https://doi.org/..."
```

## 본문 구조 (참고: 공백 포함 본문 약 2,500~3,000자 + FAQ)
1. 도입 문단 1개 (질문·상황으로 시작, 핵심 수치 하나)
2. `## 소제목` 6~7개, 마지막은 `## 정리하며`
3. 최소 1개: 표(`<div class="tbl">` + 빈 줄 + Markdown 표 + 빈 줄 + `</div>`), 단계 도식(`<div class="flow" style="--n:4">`), 또는 논문 수치 막대 도표(`<div class="bars">`, figcaption에 "자료: … 를 아르드뽀에스테틱이 다시 그렸습니다")
4. 본문 인용: `<sup><a href="#src-1">1</a></sup>` (sources 순서와 일치)
5. 강조는 `<strong>…</strong>` (Markdown `**`는 한글 조사와 붙으면 깨짐). 따옴표는 ‘ ’ “ ” 직접 입력.
6. 관리실 언급은 최대 1회, `<div class="box"><b>관리실에서는</b>…</div>` 형태로 담백하게.

## 주제 범위 (사용자 결정, 2026-12-17)
- 오직 여드름, 세안, 피부관리(홈케어·성분·습관) 주제만. 혈당·식단·음식·영양제·장 건강 등 먹는 것 관련 주제는 쓰지 않는다.

## 출처 규칙
- 동료심사 논문(PubMed·DOI 확인), 피부과학회 가이드라인(AAD, JAAD), 공공기관(NIAMS, 질병관리청) 우선.
- 숫자는 초록·원문에서 직접 확인한 것만 쓴다. 확인 못 한 수치는 쓰지 않는다.
- 다른 논문의 그림은 그대로 가져오지 않는다. CC BY 자료의 수치만 다시 그려 출처 표기.

## 표현 규칙 (피부미용업 · 필수)
- '압출' 금지 → '피지 정리'. 'MTS' 금지.
- 관리실 서비스에 '치료', '완치', '시술', '처방', '진단'을 쓰지 않는다. 의학적 효능·효과 단정 금지.
- 피부과와 비교하거나 우월하다고 말하지 않는다. 진료가 필요한 경우는 "피부과 전문의와 상담"을 권한다.
- 의약품 이름·용량을 추천하지 않는다(성분 선택은 전문가 상담).
- 공포 마케팅, 과장(‘무조건’, ‘100%’) 금지. 타깃은 30~40대 여성: 차분하고 전문적인 존댓말.

## 표지 이미지 (Higgsfield)
- 객체 중심 정물, AI 티 나지 않게: "Editorial still life photograph, 35mm film look, soft natural window light, … warm ivory/paper tones, subtle grain, real product photography, no people, no hands, no text, no logos", 16:9.
- 상표·로고·사람 얼굴 없음. 결과물을 직접 보고 어색하면 다시 생성.

## 표지 이미지 은행 (미리 만든 표지, cover 값으로 바로 사용)
- tip-bank-acids: 투명·호박색 유리병 세 개와 유리 접시 → 각질 제거 성분(AHA·BHA·PHA) 주제 (사용함: exfoliating-acids)
- tip-bank-barrier: 크림 튜브와 접시 위 장벽 크림 → 피부 장벽·세라마이드 주제 (사용함: skin-barrier-ceramide)
- tip-bank-makeup: 퍼프·브러시·클렌징 오일 트레이 → 메이크업·클렌징 주제 (미사용)

## 다음 주제 후보 (발행하면 지우고, 새 주제를 추가)
- 여드름 자국: 붉은 자국과 갈색 자국(염증 후 홍반·색소침착)의 차이
- 손으로 짜면 안 되는 이유: 염증 확산과 흉터
- 마스크·헬멧·휴대폰: 마찰로 생기는 트러블
- 블랙헤드와 피지 필라멘트 구분하기
- 등·가슴 여드름 관리 습관
- 생리 주기별 피부 변화와 홈케어
- 여드름 피부 메이크업과 클렌징
- 여름철 피지·땀 관리, 겨울철 건조 관리
- 남성 여드름과 면도 습관
- 모공이 넓어 보이는 이유
- 피지 정리 후 홈케어: 진정과 보습
- 베개·수건·브러시 위생
- 레티놀 입문: 여드름·모공 피부가 처음 쓸 때 주의할 점
