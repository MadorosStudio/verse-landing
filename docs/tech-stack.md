# Tech Stack

## 핵심 스택

- **Vite 5** + **React 18** + **TypeScript**
- **Tailwind CSS 3.4** (PostCSS + autoprefixer)
- **Vitest** + `@testing-library/react` (jsdom)
- **ESLint 9** (TypeScript ESLint, react-hooks, react-refresh)
- **Vercel** zero-config 배포

빌드 도구·라우터·상태 관리 라이브러리는 필요해지는 시점에 추가한다.

---

## 명령어

| 스크립트 | 용도 |
| --- | --- |
| `npm install` | 의존성 설치 |
| `npm run dev` | Vite dev 서버 (http://localhost:8080) |
| `npm run build` | 프로덕션 빌드 → `dist/` |
| `npm run preview` | 빌드 결과 로컬 프리뷰 |
| `npm run lint` | ESLint |
| `npm test` | Vitest 1회 실행 |
| `npm run test:watch` | Vitest watch 모드 |

---

## 파일 구조

```
/index.html              Vite entry — <head>(Google Fonts, OG meta) + <div id="root">
/src/
  main.tsx               createRoot → Index 직접 렌더
  index.css              Tailwind directives + :root CSS 변수 + paper grain + meta-label / rule 유틸
  vite-env.d.ts
  pages/
    Index.tsx            단일 페이지 전체 (섹션·카피·카드 데이터)
  assets/
    verse-XX-psalmYY.png 카드 이미지 5장 (Vite ESM import)
  test/
    example.test.ts
    setup.ts             matchMedia mock + jest-dom
/public/                 favicon, robots.txt, placeholder
/tailwind.config.ts
/vite.config.ts
/vitest.config.ts
/eslint.config.js
/postcss.config.js
/components.json         shadcn/ui 설정 (필요 시 add 가능, 컴포넌트는 현재 0개)
/tsconfig.{json,app.json,node.json}
```

원칙: **단순함이 우선.** 분리할 이유가 없으면 `Index.tsx` 안에 둔다. 섹션이 충분히 커지면 `src/components/`로 추출.

---

## 디자인 토큰 위치

- **HSL CSS 변수**: `src/index.css` `:root`
- **Tailwind 매핑**: `tailwind.config.ts` `theme.extend.colors`
- 토큰 이름·사용 규칙은 [`design-system.md`](./design-system.md) 참고.

---

## 폰트

`index.html` `<head>`에 Google Fonts 링크를 직접 둔다 (preconnect 2 + stylesheet 1).

- EB Garamond — 0,400 / 0,500 / 0,600 / italic 0,400 / italic 0,500
- Inter — 400 / 500

새 굵기·이탤릭이 필요해지면 `index.html`의 `family=` 쿼리에 추가하고, 실제로 쓰지 않는 변형은 추가하지 않는다.

---

## 이미지

`src/assets/`에 두고 ESM import — Vite가 빌드 시 `dist/assets/` 아래 해시 파일명으로 변환한다.

```tsx
import card1 from "@/assets/verse-01-psalm22.png";

<img src={card1} alt="..." loading="lazy" />
```

대형 PNG는 추후 WebP/AVIF로 다운컨버트해서 부피를 줄인다.

---

## shadcn/ui

`components.json` 설정만 보존. 컴포넌트는 현재 없음. 필요해지면:

```bash
npx shadcn@latest add button     # 또는 dialog / accordion 등
```

추가하면 `src/components/ui/<name>.tsx` + 필요한 deps + CSS 변수가 자동으로 들어온다. 이때 충돌하는 토큰(예: `--primary`)이 추가될 수 있으니 [`design-system.md`](./design-system.md)의 톤과 어긋나지 않는지 확인.

---

## 라우팅·상태 관리

단일 페이지라 router·query·toast 라이브러리 없음. 필요해지면:

- `react-router-dom` — `main.tsx`에서 `BrowserRouter` + `Routes` 추가
- `@tanstack/react-query` — `main.tsx`에서 `QueryClientProvider` 래핑
- `sonner` — 같은 위치에서 `<Toaster />` 마운트

각각 사용 시점에 deps와 마운트 코드를 함께 넣는다.

---

## Vercel 배포

- Framework 자동 감지 (Vite)
- `vercel.json` 불필요
- `dist/`가 정적 산출물

빌드 명령은 기본 `npm run build`, output directory는 기본 `dist`. Push만 하면 자동 배포.

---

## 코드 작성 규칙

1. 시멘틱 HTML 우선 (`<section>`, `<article>`, `<figure>`, `<dl>`, `<nav>`).
2. Tailwind 토큰 우선. 임의 값(`text-[78px]`, `max-w-[1240px]`)은 디자인 시스템에서 확정된 픽셀 값에만 한정.
3. 모바일 우선 작성, `md:` 접두사로 데스크톱 분기.
4. 섹션 사이 HTML 주석으로 명확히 구분 (현재 `Index.tsx` 컨벤션).
5. 코드 주석은 "왜"가 비명백할 때만.
