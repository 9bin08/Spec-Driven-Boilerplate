# Spec-Driven Boilerplate

일관성 있고 유지보수 가능하며 AI 친화적인 프론트엔드 개발을 위한 **Spec-Driven Architecture**를 구현한 현대적인 React + Vite + TypeScript 스타터 템플릿입니다.

## Spec-Driven Architecture란?

Spec-Driven Architecture는 프론트엔드 개발에서 AI 도구를 사용할 때 발생하는 일관성 없는 코드 생성 문제를 해결하기 위한 접근법입니다.

### 문제점

기존 프론트엔드 개발 워크플로우:

1. 기획서 작성 (Confluence)
2. 디자인 (Figma)
3. 기획/디자인 리뷰 진행
4. 개발자가 기획서를 해석하여 FE 작업 구조 및 컴포넌트 설계
5. 개발 착수
6. QA, 검증, 릴리즈

AI 도구가 개발자 생산성을 크게 향상시켰지만, 종종 다음과 같은 문제를 야기합니다:

- 추상화 패턴이 팀 컨벤션을 벗어남
- 기존 구조를 깨뜨리는 과도한 코드 수정
- 맥락에 맞지 않는 디자인 패턴 적용
- 유지보수 불가능한 스파게티 코드 양산

**근본 원인**: AI가 따라야 할 단일한 기준(Single Source of Truth)이 없어 일관성 있는 결과를 보장할 수 없음

### 해법

Spec-Driven Architecture는 다음을 제공합니다:

- **정형화된 스펙(Spec)** 작성: 기획 & 디자인 단계에서 구조화된 스펙 문서 작성
- **자동 보일러플레이트 생성**: 스펙 기반으로 모든 FE 코드 자동 생성
- **해석 비용 제거**: "문서 → 코드" 사이의 해석 과정을 최소화

Spec 문서에는 다음 정보가 포함됩니다:

- 화면/피처의 구조
- 라우트 정의
- API 스펙
- 상태 구조
- Form 설계 및 검증 룰
- UI 컴포넌트 구조
- 주요 이벤트 및 액션
- 에러 및 엣지케이스 처리
- 접근성/권한 로직

## 주요 기능

- ⚡️ **Vite** - 빠른 빌드 도구 및 개발 서버
- ⚛️ **React 19** - 최신 기능을 갖춘 최신 React
- 📘 **TypeScript** - 타입 안전한 개발
- 🎨 **Tailwind CSS** - 유틸리티 우선 CSS 프레임워크
- 📋 **Spec-Driven** - 구조화된 스펙 기반 개발
- 📝 **ESLint** - 코드 린팅
- 💅 **Prettier** - 코드 포맷팅

## 프로젝트 구조

```
/src
  /specs                          # 스펙 문서 (Single Source of Truth)
    /{feature-name}/              # 기능 단위로 스펙을 관리
      requirements.md             # 기능 요구사항 (비즈니스 스펙)
      ui.md                       # 화면 UI 구조 / 컴포넌트 스펙
      model.md                    # 데이터 모델, 타입, 상태 구조
      api.md                      # API 계약 (request/response, error spec)
      interactions.md             # 유저 행동, 플로우, 화면 간 이동 규칙
      validation.md               # 검증 규칙, 정책 기반 validation
      meta.json                   # (선택) 버전, 작성자, 마지막 수정일 등
  /features                       # 기능별 구현 코드
    /{feature-name}/
      /components                 # UI 컴포넌트
      /hooks                      # 커스텀 훅
      /services                   # API service layer
      /models                     # TypeScript types, zod schema 등
      /store                      # Zustand/Recoil/Jotai 등 상태관리
      /pages                      # Routing entry pages
      index.ts                    # feature 엔트리 포인트
  /shared                         # 공통 코드
    /ui                           # 공통 UI 컴포넌트
    /hooks                        # 재사용 가능한 훅
    /lib                          # 서비스 도구 (axios instance, utils 등)
    /constants                    # 공통 상수, enum
    /model                        # 글로벌 공통 타입
    /validation                   # 공통 validation 규칙 (zod 등)
    /api                          # 글로벌 API 클라이언트
  /app                            # 앱 레벨 설정
    router.tsx                    # 라우팅
    provider.tsx                  # context, query client, store providers
    layout.tsx                    # 레이아웃
  main.tsx
  index.html
```

## 시작하기

### 사전 요구사항

- Node.js 18+
- npm 또는 yarn 또는 pnpm

### 설치

```bash
npm install
```

### 개발

```bash
npm run dev
```

### 빌드

```bash
npm run build
```

### 미리보기

```bash
npm run preview
```

### 린팅

```bash
npm run lint
```

## Spec-Driven 개발 워크플로우

### 1. 스펙 작성

기능을 구현하기 전에 `/specs/{feature-name}/` 디렉토리에 스펙 문서를 작성합니다:

- **requirements.md** - 비즈니스 요구사항, 사용자 시나리오, 비즈니스 룰
- **ui.md** - 화면 구조, 컴포넌트 목록, 상태 정의
- **model.md** - 도메인 모델, 타입 정의, 상태 구조
- **api.md** - API 엔드포인트, 요청/응답 스펙, 에러 코드
- **interactions.md** - 사용자 액션, 플로우, API 통합 흐름
- **validation.md** - 필드 검증, 크로스 필드 검증, 활성화 규칙

### 2. 스펙 기반 코드 생성

AI 도구나 코드 생성기를 사용하여 스펙을 기반으로 `/features/{feature-name}/` 디렉토리에 구현 코드를 생성합니다.

### 3. 일관성 유지

- 스펙이 변경되면 먼저 스펙 문서를 업데이트합니다
- 스펙 문서를 기반으로 코드를 수정합니다
- 스펙 문서가 Single Source of Truth 역할을 합니다

## 디자인 가이드라인

이 프로젝트는 다음 원칙에 중점을 둔 프론트엔드 디자인 원칙을 따릅니다:

- **가독성 (Readability)** - 명확하고 유지보수 가능한 코드
- **예측 가능성 (Predictability)** - 일관된 패턴과 타입
- **응집도 (Cohesion)** - 관련 코드를 함께 그룹화
- **결합도 (Coupling)** - 모듈 간 최소한의 의존성

자세한 패턴과 모범 사례는 프로젝트의 프론트엔드 디자인 가이드라인을 참고하세요.

## 예시 기능

스펙 문서의 완전한 예시는 `/src/specs/example-feature/`를 확인하세요.

## 라이선스

MIT
