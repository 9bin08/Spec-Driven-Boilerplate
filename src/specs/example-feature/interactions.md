# Interactions – Example Feature

## 1. User Actions

### Action 1: {ActionName}

**Trigger:**
[액션이 트리거되는 조건]

**Preconditions:**
[사전 조건]

**Steps:**

1. [단계 1]
2. [단계 2]
3. [단계 3]

**Result:**
[결과]

**Affected models:**
[영향을 받는 모델]

**Affected APIs:**
[호출되는 API]

### Action 2: {ActionName}

**Trigger:**
**Preconditions:**
**Steps:**
**Result:**
**Affected models:**
**Affected APIs:**

## 2. Page Load Flow

**초기 요청 수행**
[페이지 로드 시 수행되는 초기 API 호출]

**상태 세팅**
[초기 상태 설정 규칙]

**렌더링 전략**
[렌더링 전략 (SSR, CSR, etc.)]

**에러 처리 규칙**
[에러 발생 시 처리 방법]

## 3. API Integration Flow

**어떤 API를 어떤 시점에 호출하는가?**
[API 호출 타이밍과 조건]

**optimistic update 여부:**
[Optimistic update 사용 여부]

**retry 조건:**
[재시도 조건과 정책]

## 4. Interaction Rules

- 버튼 클릭 → modal 오픈
- 검색 인풋 변경 → debounce 후 API 호출
- 테이블 필터 변경 → list refetch
- [추가 규칙]
