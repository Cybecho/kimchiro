---
version: alpha
name: Korean Tosok Direct-Trade Heritage (한국 옛날 토속 직거래 스타일)
description: 2000년대~2010년대 초반 한국 농수산·김치 생산자 직거래 쇼핑몰(다물도홍어·여수한국김치·오복김치·강경푸른바다·상주골안곶감농원·무안황토식품)과 GTQ 1급 포토샵 합성 배너 문법을 REA·CDP 실측 데이터로 역설계한 김치로(KIMCHIRO) 전용 토속 디자인 시스템.
---

## Overview

이 디자인 시스템은 현대적 미니멀 SaaS·매거진 감성을 의도적으로 배제하고, **2000년대~2010년대 초반 한국 산지 직거래 생산자 쇼핑몰**이 지닌 생활 밀착형 신뢰감과 **GTQ 1급 포토샵 합성 배너 감성**(붓글씨 캘리그라피, 외곽선·드롭섀도, 원색 리본·도장 스티커, 고정 폭 2단 프레임, 좌측 고정 메뉴·안내 박스, 게시판형 공지)을 김치로(KIMCHIRO)의 국산 김치 구독 사전예약 랜딩페이지에 현대적 접근성(모바일 반응형·WCAG AA 대비)과 함께 재해석한다.

### REA + CDP 역설계 근거 (2026-12-05 실측)

- **원천 리스트:** `/home/sbu/Downloads/옛날 토속 스타일 웹사이트 리스트.html` (31곳 전수 패턴 분석)
- **REA (`rea@6.7.0` `analyze-web-bundle` + `capture-web-screenshot`) 및 CDP 실측 완료 6곳:**
  - **다물도홍어** (`hongeoshop.com` · 기준 사례): 좌측 고정 검은 테두리 메뉴 + `[계좌번호]·[상품주문상담]·[고객센터]` 박스 + 붓글씨 헤더 + 시장 사진 위 반투명 검정 띠·연두/주황 강조 문구 + 진남색 섹션 바.
  - **여수한국김치** (`yeosuhgkimchi.com`): 고채도 초록 헤더 + 붉은 고추장색 메뉴바 + 좌측 즐겨찾기/바로가기 퀵버튼 + 산지 밭 사진 위 반투명 사각 붓글씨 배너.
  - **오복김치** (`c1544.com` · REA bundle 21.5KB · img 103개): 최상단 검은 공지 띠(노랑 `#FEB800` 강조) + 붉은 붓글씨 로고·금색 낙관 + 우측 고정 퀵메뉴 + 금색 톱니 BEST·녹색 HACCP 원형 스티커.
  - **강경푸른바다** (`bluebada.co.kr` · REA bundle 65.5KB · img 134개 · **GIF 57개**): `돋움(Dotum) 12px` 본문 + 주황(`#DD4400`) 메뉴바 + 빨강(`#C31313`) 큰 전화번호 + 초록(`#00780E`)·빨강 모서리 리본(`히트상품`·`BEST ITEM`) + 왕관 섹션 바.
  - **상주골안곶감농원** (`golangam.com` · REA bundle 50.1KB · img 129개): 황토 상단 띠 + 붓글씨 중앙 로고 + 주황(`#EE782B`) 메뉴바 + 현장 사진 위 원형 낙관·흰 그림자 글씨.
  - **무안황토식품** (`muanyangfa.net` · REA bundle 29.8KB · **table 24개 · img 119개 · GIF 104개**): `굴림 12px` 본문 + 황토 갈색 그라데이션 메뉴바 + 네모 붉은 도장 4칸(`무/료/배/송`) + 좌측 로그인·방송·황토 빗금 상담 박스 + 중앙 `NOTICE & NEWS` 날짜형 게시판 + 사진 위 흰 외곽선(Stroke) GTQ형 가격 배너.

## Colors

팔레트는 실측된 6개 토속 사이트의 공통 원색 축(배추밭 초록 · 고춧가루 빨강 · 황토/감 주황 · 마퀴/강조 노랑 · 한지/미색 바탕)을 기반으로 하되, 모든 텍스트·버튼 조합이 WCAG AA(4.5:1 이상) 명도 대비를 만족하도록 정밀 보정했다.

```yaml
colors:
  primary: "#145A2C"
  primary-bright: "#1D7A3B"
  accent-red: "#B81D13"
  accent-red-dark: "#8A120B"
  accent-orange: "#C94A08"
  accent-gold: "#FFD400"
  accent-ochre: "#8B5A19"
  surface-page: "#EBE7DA"
  surface-panel: "#FFFFFF"
  surface-hanji: "#FAF6E8"
  surface-notice: "#FFF8DC"
  ink-primary: "#1B1B1B"
  ink-secondary: "#4A4842"
  border-strong: "#7A7465"
  border-soft: "#CFC9B8"
  util-dark: "#222222"
  navy-bar: "#15365C"
  seal-red: "#A81C1C"
  white: "#FFFFFF"
```

- **Primary (`#145A2C` 배추밭 짙은 초록):** 상단 메인 헤더·섹션 좌측 굵은 띠·신뢰 인증 배지(`여수한국김치`·`강경푸른바다` 초록 축 계승).
- **Accent Red (`#B81D13` 고춧가루 빨강):** 핵심 사전예약 CTA 버튼, 강조 숫자(33만 6천 톤), 붉은 낙관 도장, `BEST` 리본(`오복김치`·`강경푸른바다`·`무안황토식품` 빨강 축 계승).
- **Accent Orange (`#C94A08` 곶감·황토 주황):** 글로벌 메뉴바·도슨트 탭 활성·카테고리 강조(`강경푸른바다 #DD4400`·`상주골안곶감농원 #EE782B` 계승).
- **Accent Gold (`#FFD400` 개나리 노랑):** 어두운 헤더/배너 위 핵심 문구 강조, 마퀴 공지 띠 바탕, 톱니 스티커 테두리(`오복김치 #FEB800` 계승).
- **Surface Page (`#EBE7DA`) & Surface Panel (`#FFFFFF` / `#FAF6E8`):** 바깥 여백은 묵직한 한지/황토 회미색으로 깔고, 중앙 고정 폭 컨테이너(`1060px`)는 1px 실선 테두리가 선명한 흰색/한지 패널로 구성한다.

## Typography

실측 결과 2000년대 토속 쇼핑몰의 본문은 `돋움(Dotum)`/`굴림`/`맑은 고딕` `12px~15px`의 촘촘한 고딕체로 정보 밀도를 높이고, 상단 로고·배너 캐치프레이즈는 `나눔손글씨 붓(Nanum Brush Script)`/`궁서·명조` 계열 붓글씨·해서체로 강렬한 대비를 준다.

```yaml
typography:
  display-brush:
    fontFamily: "'Nanum Brush Script', 'Gungsuh', 'Noto Serif CJK KR', cursive"
    fontSize: 52px
    fontWeight: 400
    lineHeight: 1.08
    letterSpacing: -0.01em
  headline-serif:
    fontFamily: "'Noto Serif CJK KR', 'Batang', serif"
    fontSize: 26px
    fontWeight: 800
    lineHeight: 1.28
    letterSpacing: -0.04em
  section-bar:
    fontFamily: "'Malgun Gothic', 'Noto Sans CJK KR', 'Dotum', sans-serif"
    fontSize: 18px
    fontWeight: 800
    lineHeight: 1.3
    letterSpacing: -0.02em
  body-md:
    fontFamily: "'Malgun Gothic', 'Apple SD Gothic Neo', 'Noto Sans CJK KR', 'Dotum', sans-serif"
    fontSize: 14px
    fontWeight: 400
    lineHeight: 1.65
    letterSpacing: -0.01em
  body-sm:
    fontFamily: "'Malgun Gothic', 'Dotum', 'Noto Sans CJK KR', sans-serif"
    fontSize: 12px
    fontWeight: 400
    lineHeight: 1.55
    letterSpacing: 0em
  label-bold:
    fontFamily: "'Malgun Gothic', 'Noto Sans CJK KR', sans-serif"
    fontSize: 13px
    fontWeight: 700
    lineHeight: 1.35
    letterSpacing: -0.01em
```

## Spacing & Layout

- **고정 폭 중앙 프레임 (`1060px`):** `다물도홍어`·`무안황토식품`·`여수한국김치`의 전형인 중앙 정렬 박스형 프레임(`max-width: 1060px`, 좌우 `1px solid #7A7465` 테두리 + 그림자).
- **2단 클래식 쇼핑몰 그리드:** 데스크톱 기준 **좌측 고정 사이드바(`224px` — 메뉴 목록 · 김치로 안내 박스 · 깍두기 반장 배너 · 사전예약 현황 카운터)** + **우측 메인 콘텐츠 영역(`1fr`)** 구조. 모바일(`<= 860px`)에서는 사전예약과 메인 배너가 최상단에 오도록 자연스럽게 1단 스택.
- **시각적 밀도:** 현대식 과도한 여백(`8rem` 빈 공간) 대신, `12px~20px`의 단단하고 꽉 찬 박스 구획과 `1px solid` / `1px dotted` / `3px double` 경계선으로 "직접 운영자가 정성껏 채운 직거래 홈페이지" 인상을 구현한다.

```yaml
spacing:
  xs: 4px
  sm: 8px
  md: 14px
  lg: 20px
  xl: 28px
  sidebar-width: 224px
  container-max: 1060px
```

```yaml
rounded:
  none: 0px
  xs: 2px
  sm: 4px
  pill: 999px
```

## Motion

옛 토속 사이트의 움직임은 화려한 패럴랙스나 스프링이 아니라, **상단 한 줄 마퀴(Marquee) 공지 띠 (`28000ms linear infinite`)**와 즉각적인 호버 반전(`120ms linear`)으로 절제한다. `prefers-reduced-motion: reduce`에서는 마퀴를 정지한다.

## Components

```yaml
components:
  util-bar:
    backgroundColor: "{colors.util-dark}"
    textColor: "{colors.white}"
    typography: "{typography.body-sm}"
    padding: 6px
  gnb-menu-bar:
    backgroundColor: "{colors.accent-orange}"
    textColor: "{colors.white}"
    typography: "{typography.label-bold}"
    rounded: "{rounded.none}"
    padding: 12px
  button-primary:
    backgroundColor: "{colors.accent-red}"
    textColor: "{colors.white}"
    typography: "{typography.section-bar}"
    rounded: "{rounded.xs}"
    padding: 14px
  button-primary-hover:
    backgroundColor: "{colors.accent-red-dark}"
    textColor: "{colors.white}"
  section-header-bar:
    backgroundColor: "{colors.surface-hanji}"
    textColor: "{colors.ink-primary}"
    typography: "{typography.section-bar}"
    rounded: "{rounded.none}"
    padding: 10px
  sidebar-box:
    backgroundColor: "{colors.surface-panel}"
    textColor: "{colors.ink-primary}"
    typography: "{typography.body-sm}"
    rounded: "{rounded.none}"
    padding: 12px
  badge-origin:
    backgroundColor: "{colors.primary}"
    textColor: "{colors.white}"
    typography: "{typography.body-sm}"
    rounded: "{rounded.xs}"
    padding: 4px
  badge-best:
    backgroundColor: "{colors.accent-red}"
    textColor: "{colors.white}"
    typography: "{typography.body-sm}"
    rounded: "{rounded.xs}"
    padding: 4px
  marquee-strip:
    backgroundColor: "{colors.accent-gold}"
    textColor: "{colors.ink-primary}"
    typography: "{typography.label-bold}"
    padding: 6px
  input-field:
    backgroundColor: "{colors.surface-panel}"
    textColor: "{colors.ink-primary}"
    typography: "{typography.body-md}"
    rounded: "{rounded.xs}"
    padding: 10px
  page-canvas:
    backgroundColor: "{colors.surface-page}"
    textColor: "{colors.ink-secondary}"
    padding: 16px
  notice-board:
    backgroundColor: "{colors.surface-notice}"
    textColor: "{colors.ink-primary}"
    typography: "{typography.body-sm}"
    rounded: "{rounded.none}"
    padding: 12px
  navy-section-pill:
    backgroundColor: "{colors.navy-bar}"
    textColor: "{colors.white}"
    typography: "{typography.label-bold}"
    rounded: "{rounded.pill}"
    padding: 8px
  ochre-banner:
    backgroundColor: "{colors.accent-ochre}"
    textColor: "{colors.white}"
    typography: "{typography.label-bold}"
    rounded: "{rounded.none}"
    padding: 10px
  seal-stamp:
    backgroundColor: "{colors.seal-red}"
    textColor: "{colors.white}"
    typography: "{typography.body-sm}"
    rounded: "{rounded.xs}"
    padding: 4px
```

### GTQ 1급 포토샵 이미지 합성 규칙

1. **히어로 합성 배너 (`banner_hero_gtq.webp`):** 시골 한옥 마당 김장 실사 사진 위에 좌측/하단 반투명 암갈색 그라데이션 + 외곽선(흰색/짙은 갈색 Stroke) + 드롭섀도 붓글씨 메인 카피 + 노란색 강조 띠 + 우상단 붉은 톱니 스탬프(`속까지 100% 국산인증`) + 전통 붉은 낙관(`김치로`).
2. **김치 도슨트 상품 썸네일 (`card_*_gtq.webp`):** 고채도 김치 클로즈업 사진 위에 좌상단 사선/수직 원색 리본(`전남 해남 직송` / `중부식 맑은맛` / `여수 돌산 별미`), 우상단 원형 엠보스 도장(`산지확인`), 하단 반투명 검정 띠 + 흰 외곽선 요약 캡션을 합성한다.
3. **깍두기 반장 홍보 배너 (`banner_banjang_gtq.webp`):** 깍두기 반장 일러스트에 한지·전통 창살 프레임과 황토 빗금 테두리, 베벨 버튼(`현장 인터뷰 보러가기`)을 조합한다.

## Voice & Content Strategy

- **말투:** 차가운 스타트업 피치톤 금지. 산지에서 직접 발로 뛰는 운영자가 손님에게 정성껏 설명하듯 **친근하면서도 근거가 분명한 구어체·안내문 톤**을 사용한다.
- **신뢰 장치:** 공포 조장 대신 `배추·고춧가루·마늘·젓갈` 원산지 표와 `김치 도슨트` 해설(기원·이유·맛 4축·숙성 4단)을 게시판·표 형태로 한눈에 공개한다.
- **버튼 라벨:** 결과와 무료 성격을 명확히 적는다 (예: `무료 김치 구독 사전예약 접수하기`).

## Do's and Don'ts

- **Do:** 직각(`0px~4px`) 박스, 선명한 `1px~2px` 실선·점선 테두리, 상단 유틸리티 바(`★ 즐겨찾기 추가`), 노란 마퀴 공지 띠, 좌측 고정 안내 박스, GTQ 1급 스타일 합성 배너와 붉은 낙관을 일관되게 적용한다.
- **Do:** 실제 사전예약 폼(`#reservation-form`)과 FormSubmit·PostHog 측정 이벤트(`landing_view`, `waitlist_click`, `waitlist_submitted`, `story_end_view`, `docent_card_view`)는 100% 작동하도록 유지한다.
- **Do:** 모든 텍스트·버튼 조합에서 WCAG AA(4.5:1 이상) 명도 대비를 지키고, 모바일(`390px`)에서도 가로 스크롤 없이 바로 사전예약할 수 있게 반응형으로 접는다.
- **Don't:** 현대식 둥근 카드(`border-radius: 20px`), 과도한 블러 글래스모피즘, 연한 회색 미니멀리즘, 거대한 빈 여백을 섞어 토속 정체성을 희석하지 않는다.
- **Don't:** 실제 존재하지 않는 가짜 전화번호·가짜 계좌번호·가짜 사업자번호를 넣지 않는다 (실제 연락처 `thquddnr123@gmail.com` 및 사전예약 안내만 정직하게 표기한다).
