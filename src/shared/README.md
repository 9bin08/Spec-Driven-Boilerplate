# Shared Directory

이 디렉토리는 프로젝트 전역에서 재사용 가능한 코드를 관리합니다.

## 구조

```
/shared
  /ui              # 공통 UI 컴포넌트
  /hooks           # 재사용 가능한 훅
  /lib             # 서비스 도구 (axios instance, utils 등)
  /constants       # 공통 상수, enum
  /model           # 글로벌 공통 타입
  /validation      # 공통 validation 규칙 (zod 등)
  /api             # 글로벌 API 클라이언트
```

## 사용 원칙

1. **재사용성**: 여러 기능에서 사용되는 코드만 shared에 위치합니다.
2. **일반성**: 특정 기능에 종속되지 않는 일반적인 코드만 포함합니다.
3. **명확한 책임**: 각 디렉토리는 명확한 책임을 가집니다.

## 예시

### UI 컴포넌트

```typescript
// shared/ui/Button.tsx
export function Button({ children, onClick }) {
  return <button onClick={onClick}>{children}</button>;
}
```

### 공통 훅

```typescript
// shared/hooks/useDebounce.ts
export function useDebounce(value, delay) {
  // ...
}
```

### API 클라이언트

```typescript
// shared/api/client.ts
export const apiClient = axios.create({
  baseURL: import.meta.env.VITE_API_BASE_URL,
});
```

