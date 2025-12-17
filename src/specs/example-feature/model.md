# Model Specification – Example Feature

## 1. Domain Models

### {ModelName}

**설명:**
[모델에 대한 설명]

**필드 목록:**

| 필드      | 타입   | 필수 | 기본값 | 설명        |
| --------- | ------ | ---- | ------ | ----------- |
| id        | string | Y    |        | [필드 설명] |
| name      | string | Y    |        | [필드 설명] |
| createdAt | Date   | N    |        | [필드 설명] |
| updatedAt | Date   | N    |        | [필드 설명] |
| ...       | ...    | ...  | ...    | ...         |

## 2. Derived State

**파생 상태:**
e.g. isValid, totalCount 등

[파생 상태 목록과 계산 방법]

## 3. Client State Structure

Zustand/Jotai/Recoil 등 상태 관리 구조 스펙
(코드 아님 → 구조 스펙)

```typescript
store: {
  filter: {
    keyword: string
    status: string[]
  }
  list: {
    items: Item[]
    isLoading: boolean
  }
}
```

## 4. Initialization Rules

**화면 로드 시 초기값:**
[초기 상태 값]

**캐싱 규칙:**
[캐싱 정책]

## 5. Mapping Rules

**API → Model mapping**
[API 응답을 클라이언트 모델로 변환하는 규칙]

**Model → API mapping**
[클라이언트 모델을 API 요청으로 변환하는 규칙]
