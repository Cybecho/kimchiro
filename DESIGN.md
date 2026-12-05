---
version: alpha
name: Korean 2005 Raw HTML Tosok (소백산 오정주 · 궁서/바탕 백지 토속 스타일 v3)
description: 소백산 오정주(ojungju.co.kr) 실제 HTML(테이블 37개, #FFFFFF 백지, #FBF8F4 입력칸, #CC6633 포인트, 소프트 페더링 포토샵 헤더/푸터)과 다물도홍어·해인사통·야곱이네·울릉도몰을 결합한 2000년대 거친 HTML 궁서·바탕 토속 디자인 시스템.
---

## Overview

현대적 고딕·SaaS 감성을 완전히 벗어던지고, **2005년 한국 전통명주·산지 직거래 홈페이지(`소백산 오정주`)의 거친 HTML 감성**을 구현한다. 순백색(`#FFFFFF`) 바탕 위에 포토샵 페더링(방사형 흰색 페이드) 합성 헤더·푸터, 얇은 갈색 `::Home` 메뉴 띠, 좌측 좁은(`166px`) 사이드바(실제 `깍두기 반장` 초상 · 미니 달력 · 실측 텍스트 통계), 궁서체·바탕체·굴림 `12px`의 투박한 대비, 그리고 **집안·장인 페르소나가 살아 있는 간결한 김치 도슨트 기록표**로 구성한다.

### 소백산 오정주 실제 HTML 실측 근거 (`전통명주 소백산 오정주.html`)

- **구조:** 순백색 `900px` 고정 폭, HTML `<table>` 37개 기반의 직선적 구획, `1px solid #CCCCCC` / `#666666` 거친 테두리.
- **색상 실측:** `#FFFFFF`(바탕), `#666666`/`#222222`(본문), `#FBF8F4`(입력 필드 `.input`), `#8E673D`~`#5E3F1C`(상단 갈색 메뉴바), `#CC6633`(테라코타 강조), `#B81D13`(`[N]` 새글 아이콘·사전예약).
- **타이포그래피:** 제목·시그니처는 **궁서체(`궁서`, `Song Myung`)**, 소개·해설은 **바탕체(`바탕`, `Gowun Batang`)**, 게시판·표·메뉴는 **굴림/돋움 `12px`**의 투박한 2000년대 HTML 조합.

## Colors

```yaml
colors:
  canvas-white: "#FFFFFF"
  input-warm: "#FBF8F4"
  surface-soft: "#F5F4F0"
  ink-primary: "#222222"
  ink-body: "#444444"
  ink-muted: "#666666"
  primary: "#704E28"
  brown-dark: "#4F3518"
  terracotta: "#B24A1E"
  accent-red: "#A81C1C"
  accent-red-dark: "#7F1212"
  forest-trust: "#1B5E32"
  link-blue: "#003399"
  border-raw: "#999999"
  border-light: "#D6D6D6"
  cal-sun: "#CC2222"
  cal-sat: "#1A4EA8"
```

## Typography

```yaml
typography:
  display-gungsuh:
    fontFamily: "'궁서체', '궁서', Gungsuh, 'Song Myung', 'Noto Serif CJK KR', serif"
    fontSize: 34px
    fontWeight: 400
    lineHeight: 1.15
    letterSpacing: 0.03em
  heading-batang:
    fontFamily: "'바탕체', '바탕', Batang, 'Gowun Batang', 'Noto Serif CJK KR', serif"
    fontSize: 17px
    fontWeight: 700
    lineHeight: 1.35
    letterSpacing: -0.02em
  body-batang:
    fontFamily: "'바탕체', '바탕', Batang, 'Gowun Batang', 'Noto Serif CJK KR', serif"
    fontSize: 13px
    fontWeight: 400
    lineHeight: 1.7
    letterSpacing: -0.01em
  body-gulim:
    fontFamily: "'굴림', Gulim, '돋움', Dotum, 'Malgun Gothic', sans-serif"
    fontSize: 12px
    fontWeight: 400
    lineHeight: 1.6
    letterSpacing: 0em
  label-bold:
    fontFamily: "'굴림', Gulim, '돋움', Dotum, sans-serif"
    fontSize: 12px
    fontWeight: 700
    lineHeight: 1.4
    letterSpacing: 0em
```

## Spacing & Layout

```yaml
spacing:
  xs: 4px
  sm: 8px
  md: 12px
  lg: 18px
  xl: 26px
  sidebar-width: 168px
  container-max: 900px
```

```yaml
rounded:
  none: 0px
  xs: 2px
  pill: 999px
```

## Components

```yaml
components:
  page-canvas:
    backgroundColor: "{colors.canvas-white}"
    textColor: "{colors.ink-primary}"
    typography: "{typography.body-gulim}"
    padding: 12px
  brown-nav-ribbon:
    backgroundColor: "{colors.primary}"
    textColor: "{colors.canvas-white}"
    typography: "{typography.label-bold}"
    rounded: "{rounded.none}"
    padding: 6px
  brown-nav-hover:
    backgroundColor: "{colors.brown-dark}"
    textColor: "{colors.canvas-white}"
  raw-input:
    backgroundColor: "{colors.input-warm}"
    textColor: "{colors.ink-primary}"
    typography: "{typography.body-gulim}"
    rounded: "{rounded.none}"
    padding: 7px
  button-primary:
    backgroundColor: "{colors.accent-red}"
    textColor: "{colors.canvas-white}"
    typography: "{typography.label-bold}"
    rounded: "{rounded.xs}"
    padding: 9px
  button-primary-hover:
    backgroundColor: "{colors.accent-red-dark}"
    textColor: "{colors.canvas-white}"
  table-header:
    backgroundColor: "{colors.surface-soft}"
    textColor: "{colors.ink-primary}"
    typography: "{typography.label-bold}"
    padding: 7px
  body-copy:
    backgroundColor: "{colors.canvas-white}"
    textColor: "{colors.ink-body}"
    typography: "{typography.body-batang}"
  muted-meta:
    backgroundColor: "{colors.canvas-white}"
    textColor: "{colors.ink-muted}"
    typography: "{typography.body-gulim}"
  origin-tag:
    backgroundColor: "{colors.forest-trust}"
    textColor: "{colors.canvas-white}"
    typography: "{typography.body-gulim}"
    rounded: "{rounded.none}"
    padding: 2px
  terracotta-stat:
    backgroundColor: "{colors.canvas-white}"
    textColor: "{colors.terracotta}"
    typography: "{typography.label-bold}"
  classic-link:
    backgroundColor: "{colors.canvas-white}"
    textColor: "{colors.link-blue}"
    typography: "{typography.body-gulim}"
  raw-box:
    backgroundColor: "{colors.border-raw}"
    textColor: "{colors.ink-primary}"
    padding: 2px
  light-chip:
    backgroundColor: "{colors.border-light}"
    textColor: "{colors.ink-primary}"
    padding: 2px
  cal-sunday:
    backgroundColor: "{colors.canvas-white}"
    textColor: "{colors.cal-sun}"
    typography: "{typography.body-gulim}"
  cal-saturday:
    backgroundColor: "{colors.canvas-white}"
    textColor: "{colors.cal-sat}"
    typography: "{typography.body-gulim}"
```

## Do's and Don'ts

- **Do:** 순백색(`#FFFFFF`) `900px` 고정 폭에 궁서체·바탕체·굴림 `12px` 조합, 소프트 페더링 포토샵 헤더·푸터, 실제 `깍두기 반장` 초상과 미니 달력이 있는 좌측 사이드바, 군더더기 없는 집안·장인 페르소나 중심 김치 도슨트 기록표를 유지한다.
- **Do:** 텍스트를 과하게 늘리지 않고 핵심만 담백하게 보여준다.
- **Don't:** 현대식 둥근 모던 카드, 과도한 고딕 세련미, 거대한 여백, 가짜 전화번호·계좌번호를 넣지 않는다.
