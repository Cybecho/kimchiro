---
version: alpha
name: Korean White-Canvas Tosok Direct-Trade (한국 백지 토속 직거래 스타일 v2)
description: 다물도홍어·해인사에서 빚은 장맛·야곱이네 흑염소농장·무안황토식품·울릉도몰 등 흰색 바탕 위주의 한국 옛날 토속 직거래 웹사이트 7선을 실측 분석해 정립한 김치로(KIMCHIRO) 전용 화이트 토속 디자인 시스템.
---

## Overview

이 디자인 시스템은 과한 원색 배경과 장식을 걷어내고, **순백색(`#FFFFFF`) 바탕 위에 먹빛 붓글씨·가는 실선 박스·진남색/황토 포인트·`[N]` 게시판·직접 찍은 현장 사진**을 담백하게 얹는 **한국 백지 토속 직거래 웹사이트** 미학을 구현한다.

### 7대 기준 레퍼런스 실측 근거 (2026-12-05)

- **다물도홍어 (`hongeoshop.com`):** 순백색 바탕, 상단 붓글씨 캐치프레이즈(`홍어의 참맛을..`), 좌측 `190px` 둥근 모서리(`4px`) 검은 테두리 메뉴 + 사선 띠 `[계좌번호]·[상품주문상담]` 박스, 현장 사진 하단 반투명 검정 띠(연두·주황 텍스트 강조), 진남색(`#16375E`) 둥근 알약 섹션 바, 흰 바탕 3~4열 직관적 상품 카드.
- **해인사에서 빚은 장맛 (`haeinsafood.com`):** 최상단 얇은 황토 띠(`#8B633F`, `28px`), 순백색 넓은 여백 중앙 먹붓글씨 로고, 좌측 굵은 고딕 텍스트 메뉴(가는 회색 구분선) + 붉은 전통 문양 낙관 배너, 순백색 위 정사각 실사 사진과 중앙 정렬 제품명·가격, 하단 3단 `고/객/지/원/센/터` 화이트 푸터.
- **야곱이네 흑염소농장 (`jacobfarm.com`):** 순백색 본문 위 3열 게시판(`공지사항` · `현장 기록` · `묻고 답하기`), 빨간 사각 `[N]` 새글 아이콘과 `12px` 촘촘한 줄 간격.
- **울릉도몰 (`ulleungdomall.com`):** 순백색 바탕, 좌측 슬레이트 남색(`#4B6C92`) 헤더 + `▸` 점선 카테고리, `▣ 상품상세정보` 텍스트 중심 원산지·특징 해설 시트, `돋움 12px` 정직한 정보 밀도.
- **무안황토식품 (`muanyangfa.net`):** `굴림 12px` 본문, `NOTICE & NEWS` 날짜 정렬 게시판, 황토·적갈색 `무/료/사/전/예/약` 사각 도장 포인트.
- *(참고: `ojungju.co.kr`은 서버 403 응답, `yggulbi.cafe24api.com`은 카페24 안내 페이지 반환으로 직접 캡처 불가 — `옛날 토속 스타일 웹사이트 리스트.html` 기록의 백지 게시판·대표 사진·친근한 직거래 톤을 보조 참조함.)*

## Colors

전체 면적의 **88% 이상을 순백색(`#FFFFFF`)과 극미한 미색(`#FAFAFA`)**으로 유지한다. 색채는 시선을 모아야 하는 딱 세 곳 — **진남색(`#16375E`, 구조·섹션 바·좌측 박스)**, **황토 갈색(`#8B633F`, 상단 얇은 띠·전통 테두리)**, **고춧가루 빨강(`#B81D13`, 사전예약 버튼·`[N]` 아이콘·낙관)** — 에만 절제해 쓴다.

```yaml
colors:
  canvas-white: "#FFFFFF"
  surface-subtle: "#F9F9F7"
  surface-warm: "#FAF7EE"
  ink-primary: "#222222"
  ink-secondary: "#555555"
  ink-muted: "#767676"
  primary: "#16375E"
  navy-slate: "#456384"
  ochre-bar: "#8B633F"
  forest-trust: "#1B5E32"
  accent-red: "#B81D13"
  accent-red-dark: "#8E140C"
  accent-blue-link: "#0B4DA2"
  border-hairline: "#DCDCDC"
  border-box: "#2D3B4E"
  highlight-lemon: "#D4CC56"
```

## Typography

2000년대 한국 백지 직거래 사이트의 정체성은 **본문 `12px~14px` 맑은 고딕/돋움의 정갈한 밀도**와 **상단 먹붓글씨(`Nanum Brush Script`) 1~2줄 포인트**의 대비에서 나온다.

```yaml
typography:
  logo-brush:
    fontFamily: "'Nanum Brush Script', 'Gungsuh', 'Noto Serif CJK KR', cursive"
    fontSize: 48px
    fontWeight: 400
    lineHeight: 1.05
    letterSpacing: -0.01em
  slogan-brush:
    fontFamily: "'Nanum Brush Script', 'Noto Serif CJK KR', cursive"
    fontSize: 34px
    fontWeight: 400
    lineHeight: 1.15
    letterSpacing: -0.01em
  heading-serif:
    fontFamily: "'Noto Serif CJK KR', 'Batang', serif"
    fontSize: 20px
    fontWeight: 800
    lineHeight: 1.32
    letterSpacing: -0.03em
  section-title:
    fontFamily: "'Malgun Gothic', 'Dotum', 'Noto Sans CJK KR', sans-serif"
    fontSize: 15px
    fontWeight: 800
    lineHeight: 1.35
    letterSpacing: -0.02em
  body-md:
    fontFamily: "'Malgun Gothic', 'Apple SD Gothic Neo', 'Dotum', 'Noto Sans CJK KR', sans-serif"
    fontSize: 13.5px
    fontWeight: 400
    lineHeight: 1.65
    letterSpacing: -0.01em
  body-sm:
    fontFamily: "'Malgun Gothic', 'Dotum', 'Noto Sans CJK KR', sans-serif"
    fontSize: 12px
    fontWeight: 400
    lineHeight: 1.55
    letterSpacing: 0em
```

## Spacing & Layout

- **순백색 풀-캔버스 + 중앙 `1020px` 정렬:** 바깥 여백도 동일한 `#FFFFFF`로 열어 `해인사통`·`다물도홍어`처럼 답답함 없이 깔끔하고 단정한 백지 직거래 느낌을 만든다.
- **2단 클래식 구조 (`196px` 좌측 사이드바 + `1fr` 우측 본문, `gap: 28px`):** 좌측은 `다물도홍어`·`해인사통`처럼 얇은 테두리 메뉴와 `[사전예약 안내]` 박스, 우측은 붓글씨 캐치프레이즈 → 현장 사진 히어로 배너 → 사전예약 표 → 진남색 알약 바 + 3열 도슨트 갤러리 → 상세 해설 시트 → 3열 `[N]` 게시판.

```yaml
spacing:
  xs: 4px
  sm: 8px
  md: 14px
  lg: 22px
  xl: 32px
  sidebar-width: 196px
  container-max: 1020px
```

```yaml
rounded:
  none: 0px
  xs: 2px
  sm: 5px
  pill: 999px
```

## Components

```yaml
components:
  top-ochre-strip:
    backgroundColor: "{colors.ochre-bar}"
    textColor: "{colors.canvas-white}"
    typography: "{typography.body-sm}"
    rounded: "{rounded.none}"
    padding: 6px
  page-canvas:
    backgroundColor: "{colors.canvas-white}"
    textColor: "{colors.ink-primary}"
    typography: "{typography.body-md}"
    padding: 20px
  sidebar-menu-box:
    backgroundColor: "{colors.canvas-white}"
    textColor: "{colors.ink-primary}"
    typography: "{typography.body-md}"
    rounded: "{rounded.sm}"
    padding: 12px
  sidebar-info-box:
    backgroundColor: "{colors.surface-subtle}"
    textColor: "{colors.ink-secondary}"
    typography: "{typography.body-sm}"
    rounded: "{rounded.sm}"
    padding: 12px
  navy-pill-header:
    backgroundColor: "{colors.primary}"
    textColor: "{colors.canvas-white}"
    typography: "{typography.section-title}"
    rounded: "{rounded.pill}"
    padding: 8px
  slate-bar-header:
    backgroundColor: "{colors.navy-slate}"
    textColor: "{colors.canvas-white}"
    typography: "{typography.body-sm}"
    rounded: "{rounded.none}"
    padding: 7px
  button-primary:
    backgroundColor: "{colors.accent-red}"
    textColor: "{colors.canvas-white}"
    typography: "{typography.section-title}"
    rounded: "{rounded.xs}"
    padding: 12px
  button-primary-hover:
    backgroundColor: "{colors.accent-red-dark}"
    textColor: "{colors.canvas-white}"
  badge-origin:
    backgroundColor: "{colors.forest-trust}"
    textColor: "{colors.canvas-white}"
    typography: "{typography.body-sm}"
    rounded: "{rounded.xs}"
    padding: 3px
  badge-new:
    backgroundColor: "{colors.accent-red}"
    textColor: "{colors.canvas-white}"
    typography: "{typography.body-sm}"
    rounded: "{rounded.xs}"
    padding: 2px
  docent-sheet:
    backgroundColor: "{colors.surface-warm}"
    textColor: "{colors.ink-primary}"
    typography: "{typography.body-md}"
    rounded: "{rounded.xs}"
    padding: 16px
  table-header-cell:
    backgroundColor: "{colors.surface-subtle}"
    textColor: "{colors.ink-primary}"
    typography: "{typography.body-sm}"
    padding: 9px
  link-accent:
    backgroundColor: "{colors.canvas-white}"
    textColor: "{colors.accent-blue-link}"
    typography: "{typography.body-sm}"
  muted-caption:
    backgroundColor: "{colors.canvas-white}"
    textColor: "{colors.ink-muted}"
    typography: "{typography.body-sm}"
  border-accent-tag:
    backgroundColor: "{colors.highlight-lemon}"
    textColor: "{colors.ink-primary}"
    typography: "{typography.body-sm}"
    padding: 2px
  box-frame:
    backgroundColor: "{colors.border-box}"
    textColor: "{colors.canvas-white}"
    typography: "{typography.body-sm}"
    padding: 4px
  hairline-chip:
    backgroundColor: "{colors.border-hairline}"
    textColor: "{colors.ink-primary}"
    typography: "{typography.body-sm}"
    padding: 3px
```

## Do's and Don'ts

- **Do:** 페이지 전체 배경을 순백색(`#FFFFFF`)으로 유지하고, `다물도홍어`식 좌측 얇은 테두리 박스·진남색 알약 바, `해인사통`식 먹붓글씨 로고·상단 얇은 황토 띠·백지 푸터, `야곱이네`식 빨간 `[N]` 3열 게시판, `울릉도몰`식 `▣ 상세정보` 해설 구조를 조합한다.
- **Do:** 사진 위 합성은 과한 네온 원색 스티커를 남발하지 않고, `다물도홍어`처럼 사진 하단 한 줄 반투명 검정 띠 + 담백한 원산지·낙관 배지로 현장감을 살린다.
- **Do:** `#reservation-form`, FormSubmit, PostHog 이벤트, WCAG AA 대비, 모바일 반응형을 100% 유지한다.
- **Don't:** 페이지 전체를 어두운 베이지·노란 마퀴·주황 바 등 원색 면으로 뒤덮어 백지의 단정함을 해치지 않는다.
- **Don't:** 존재하지 않는 전화번호·계좌번호·사업자번호를 꾸며 넣지 않는다.
