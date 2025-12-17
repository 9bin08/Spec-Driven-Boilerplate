# UI Specification – Example Feature

## 1. Screen Overview

**화면 목적:**
[이 화면의 목적과 역할]

**관련 Figma 링크:**
[Figma 디자인 링크]

## 2. Screen Structure

### Layout

```
┌─────────────────────────────────┐
│ Header                          │
├─────────────────────────────────┤
│                                 │
│  Main Content Area              │
│                                 │
│                                 │
├─────────────────────────────────┤
│ Footer                          │
└─────────────────────────────────┘
```

### Primary Sections

**Header:**
[헤더 영역 설명]

**Content:**
[메인 콘텐츠 영역 설명]

**Footer:**
[푸터 영역 설명]

## 3. Component List

| Component   | 역할             | Props         | 상태     | Notes            |
| ----------- | ---------------- | ------------- | -------- | ---------------- |
| Button      | 기본 액션 트리거 | variant, size | disabled | shared/ui/button |
| [Component] | [역할]           | [Props]       | [상태]   | [Notes]          |
| ...         | ...              | ...           | ...      | ...              |

## 4. States

### Loading

**화면에서 어떻게 표현되는가?**
[로딩 상태 UI 표현 방법]

### Empty

**조건:**
[빈 상태가 되는 조건]

**UI 표현:**
[빈 상태 UI 표현 방법]

### Error

**유형:**
[에러 유형 목록]

**대응 방식:**
[각 에러 유형별 대응 방법]

## 5. Navigation Rules

**이 화면에서 이동 가능한 화면 목록:**

- [화면 1]: [이동 조건]
- [화면 2]: [이동 조건]

**이동 조건:**
[각 화면으로 이동하는 조건]

## 6. Accessibility (선택)

**포커스 규칙:**
[키보드 포커스 규칙]

**aria-label 규칙:**
[접근성을 위한 aria-label 규칙]
