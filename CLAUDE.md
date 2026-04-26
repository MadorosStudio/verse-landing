# Verse Landing

Stage 1 검증용 영문 랜딩 페이지. "에디토리얼 매거진" 톤의 단일 React 페이지.

## 스택

Vite 5 + React 18 + TypeScript + Tailwind 3.4 + Vitest. Vercel zero-config 배포.

## Docs

- [docs/design-system.md](./docs/design-system.md) — 색상·폰트 토큰, 타이포그래피 패턴, 에디토리얼 시그니처, 금지 사항, 자체 점검
- [docs/tech-stack.md](./docs/tech-stack.md) — 명령어, 파일 구조, 폰트, 이미지, shadcn 추가, 배포

## 코드 작성 시 핵심 규칙

- 색·폰트는 `tailwind.config.ts`와 `src/index.css`의 토큰만 사용 — 임의 값 자제
- 검정(`#000000`) 금지, 박스 그림자·그라디언트·둥근 모서리 >2px 금지
- 페이지 전체 카피·구조는 `src/pages/Index.tsx`에 있음 — 별도 화면 명세 문서 없음
- 모바일 우선 작성, `md:` (≥768px) 접두사로 데스크톱 분기
- 코드 변경 후 `npm run build` & `npm test` 통과 확인

세부 사항은 위 docs 참고.
