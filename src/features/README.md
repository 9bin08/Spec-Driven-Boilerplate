# Features Directory

이 디렉토리는 기능별 구현 코드를 관리합니다.

## 구조

각 기능은 `/features/{feature-name}/` 폴더에 다음 구조를 가집니다:

```
/features/{feature-name}/
  /components       # UI 컴포넌트
  /hooks           # 커스텀 훅
  /services        # API service layer
  /models          # TypeScript types, zod schema 등
  /store           # Zustand/Recoil/Jotai 등 상태관리
  /pages           # Routing entry pages
  index.ts         # feature 엔트리 포인트
```

## 개발 원칙

1. **Spec-First**: `/specs/{feature-name}/`의 스펙 문서를 먼저 작성하고, 이를 기반으로 코드를 생성합니다.
2. **Feature Isolation**: 각 기능은 독립적으로 동작하며, 다른 기능에 직접 의존하지 않습니다.
3. **Shared Code**: 공통 코드는 `/shared` 디렉토리를 사용합니다.

## 예시

```typescript
// features/user-profile/index.ts
export { UserProfilePage } from "./pages/UserProfilePage";
export { useUserProfile } from "./hooks/useUserProfile";
export type { UserProfile } from "./models/types";
```
