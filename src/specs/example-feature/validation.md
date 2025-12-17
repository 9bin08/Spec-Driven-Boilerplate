# Validation Rules – Example Feature

## 1. Field Validation

| Field | Rule | Message |
|-------|------|---------|
| name | required | 이름을 입력하세요 |
| email | email format | 이메일 형식이 올바르지 않습니다 |
| ... | ... | ... |

## 2. Cross-Field Validation

- startDate ≤ endDate
- 국가 선택 필드가 "KR"이면 사업자번호 입력 필수
- [추가 규칙]

## 3. Server-side Validation vs Client-side Validation

**클라이언트에서 체크 가능한 규칙:**
- [클라이언트 검증 규칙 목록]

**서버에서 체크해야 하는 규칙:**
- [서버 검증 규칙 목록]

## 4. Disabled / Enabled Rules

**버튼 활성화 규칙:**
[버튼이 활성화되는 조건]

**제출 가능 조건:**
[폼 제출이 가능한 조건]
