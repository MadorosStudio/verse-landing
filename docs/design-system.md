# Design System

## 톤

"에디토리얼 매거진" — 신문/저널의 마스트헤드 감성. 종이 매거진의 spread처럼 여백과 텍스트가 디자인의 중심이며, 이미지·아이콘·장식은 최소한이다.

일반적인 SaaS 랜딩 페이지의 클리셰(큰 그라디언트 헤드라인, 글래스모피즘, 둥근 모서리 강조, 부드러운 그림자)는 사용하지 않는다.

---

## 색상 — 변경 금지

`src/index.css`의 `:root` CSS 변수로 정의되고 `tailwind.config.ts`에서 Tailwind 토큰으로 매핑된다.

| CSS 변수 | HEX | Tailwind 클래스 | 용도 |
| --- | --- | --- | --- |
| `--background` | `#F5EDE0` | `bg-background` | 페이지 배경 (옅은 모래색) |
| `--foreground` | `#3D2F24` | `text-ink`, `text-foreground` | 본문, 강조 |
| `--secondary-text` | `#5C4A3A` | `text-ink-secondary` | 보조 텍스트, italic 강조 |
| `--tertiary-text` | `#8B7860` | `text-ink-tertiary` | 메타 라벨, 캡션 |
| `--border` | hsl(32 20% 70%) | `border-border` | hairline 구분선 |

별도 액센트 색은 두지 않는다. 검정(`#000000`)은 절대 사용하지 않는다 — 어두운 톤은 모두 `--foreground` 갈색이다.

---

## 폰트

`index.html` `<head>`에서 Google Fonts로 로드.

- **EB Garamond** — 헤드라인·본문·카피 거의 전부 (Tailwind: `font-display`)
- **Inter** — 메타 라벨, 버튼, UI 텍스트만 (Tailwind: `font-meta`)

다른 폰트 추가 금지. 굵기·이탤릭은 페이지 로딩을 위해 실제 사용하는 변형만 로드한다.

---

## 타이포그래피 패턴

- **Hero 헤드라인** — 큰 디스플레이. 핵심 단어 한두 개를 italic + `ink-secondary`로 강조해서 호흡을 만든다 (예: `today.`, `$7.`, `no more.`).
- **섹션 제목** — Hero보다 한 단계 작은 디스플레이. 같은 italic 강조 패턴을 절제해서 사용.
- **본문** — `text-xl ~ text-2xl`, `leading-relaxed`, 너비는 `max-w-[42ch]` 정도로 제한해 매거진 컬럼 톤을 유지.
- **메타 라벨** — `meta-label` 유틸리티 (Inter 11px, uppercase, `tracking: 0.18em`, `text-ink-tertiary`). "№ 001", "The method", "Plate I", "Step I", "Pre-order", "Questions" 같은 섹션 식별·주석 용도.

---

## 에디토리얼 시그니처

- **메타 라벨로 섹션 식별** — 일반 헤드라인 위에 작은 캡션을 둬 "이 페이지는 잡지의 한 페이지"라는 톤을 만든다.
- **카드는 "도판(Plate)"** — Plate I ~ V로 부르고 캡션에 시편 이름 + 감정 라벨.
- **로마 숫자** — 단계는 대문자(I/II/III), 항목은 소문자(i/ii/iii).
- **Hairline 구분선** — 섹션 사이 `border-b border-ink-tertiary/40`. 굵은 선·색 분할 대신 가는 선 한 줄.
- **Outline 버튼** — `border border-ink` + `hover:bg-ink hover:text-background`. 채움 CTA보다 절제된 톤.
- **비대칭 12-col 그리드** — `md:grid-cols-12 gap-10`에 `md:col-start-*`, `md:mt-*` 어긋나기로 매거진 spread를 만든다.
- **컨테이너** — `max-w-[1240px] mx-auto`, 좌우 `px-6 md:px-12`.
- **Paper grain** — 페이지 배경에 SVG `feTurbulence`로 매우 옅은 종이 결 (`src/index.css`).

---

## 인터랙션

- 버튼은 outline → 호버 시 색 반전 채움. `transition-colors duration-300` 정도.
- 호버 효과는 색 변화 수준에서 멈춘다. 확대·들썩임 금지.
- 둥근 모서리는 0 또는 최대 2px.

---

## 금지 사항

- 검정 `#000000` 사용
- 박스 그림자 (`drop-shadow`, `box-shadow`)
- 그라디언트 배경
- 카드 그림자, 글래스모피즘
- 둥근 모서리 > 2px
- 이모지·아이콘 (CTA 옆 화살표 `↓` `→` 정도까지만)
- 네온·형광 색
- 호버 시 확대·들썩임

---

## 모바일 대응

- 모바일 우선. 기본 클래스 = 모바일, `md:` (≥768px) 접두사로 데스크톱 분기.
- 좌우 패딩 `px-6` → `md:px-12`.
- 12-col 그리드는 모바일에서 자연스럽게 `col-span-12`로 스택.
- 폰트 크기는 모바일/데스크톱을 명시 분기 (예: `text-[44px] md:text-[78px]`).

---

## 자체 점검 체크리스트

코드 작성 후 다음을 확인:

- [ ] 검정 `#000` 사용된 곳 없음
- [ ] `box-shadow` / `drop-shadow` / 그라디언트 사용 없음
- [ ] 둥근 모서리 ≤ 2px
- [ ] 모든 텍스트 색이 토큰 4종 (`background` / `foreground` / `secondary-text` / `tertiary-text`) 안에 있음
- [ ] "AI" / "Psalms" 단어가 FAQ 답변 외 가시 텍스트로 등장하지 않음
- [ ] 호버 효과가 색 반전 수준을 넘지 않음
- [ ] 메타 라벨·Plate·Roman numerals 같은 에디토리얼 시그니처가 유지됨
