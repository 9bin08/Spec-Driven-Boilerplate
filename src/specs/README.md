# Specs Directory

이 디렉토리는 **Spec-Driven Architecture**의 핵심인 정형화된 스펙 문서들을 관리합니다.

## 구조

각 기능(feature)은 `/specs/{feature-name}/` 폴더에 다음 스펙 문서들을 포함합니다:

- `requirements.md` - 기능 요구사항 (비즈니스 스펙)
- `ui.md` - 화면 UI 구조 / 컴포넌트 스펙
- `model.md` - 데이터 모델, 타입, 상태 구조
- `api.md` - API 계약 (request/response, error spec)
- `interactions.md` - 유저 행동, 플로우, 화면 간 이동 규칙
- `validation.md` - 검증 규칙, 정책 기반 validation
- `meta.json` - (선택) 버전, 작성자, 마지막 수정일 등 추적 정보

## 목적

이 스펙 문서들은:
- **Single Source of Truth**: AI가 따라야 할 단일한 기준
- **일관성 보장**: 모든 코드 생성의 기준점
- **해석 비용 제거**: 문서 → 코드 사이의 해석 과정을 최소화

## 사용 방법

1. 새로운 기능 개발 전, 먼저 `/specs/{feature-name}/` 폴더를 생성하고 스펙 문서들을 작성합니다.
2. 스펙 문서를 기반으로 `/features/{feature-name}/` 폴더에 코드를 생성합니다.
3. 스펙이 변경되면, 먼저 스펙 문서를 업데이트한 후 코드를 수정합니다.

