# API Specification – Example Feature

## 1. API Summary

이 기능에서 사용되는 API 목록

| Name       | Method | Endpoint | Description |
| ---------- | ------ | -------- | ----------- |
| fetchList  | GET    | /v1/...  | 목록 조회   |
| updateItem | POST   | /v1/...  | 아이템 수정 |
| ...        | ...    | ...      | ...         |

## 2. Request / Response Spec

### API 1: {Name}

**Method:** GET

**Endpoint:** /v1/...

**Request Params**

| param | type   | required | description |
| ----- | ------ | -------- | ----------- |
| page  | number | N        | [설명]      |
| limit | number | N        | [설명]      |
| ...   | ...    | ...      | ...         |

**Response Schema**

```json
{
  "items": Item[],
  "total": number
}
```

**Error Codes**

| code | message               | 설명   |
| ---- | --------------------- | ------ |
| 4001 | INVALID_PARAM         | [설명] |
| 5000 | INTERNAL_SERVER_ERROR | [설명] |
| ...  | ...                   | ...    |

### API 2: {Name}

**Method:** POST

**Endpoint:** /v1/...

**Request Body**

| param | type   | required | description |
| ----- | ------ | -------- | ----------- |
| name  | string | Y        | [설명]      |
| ...   | ...    | ...      | ...         |

**Response Schema**

```json
{
  "data": EntityResponse
}
```

**Error Codes**

| code | message               | 설명                      |
| ---- | --------------------- | ------------------------- |
| 400  | Bad Request           | 유효하지 않은 요청 데이터 |
| 500  | Internal Server Error | 서버 오류                 |
| ...  | ...                   | ...                       |

## 3. API Constraints

**Pagination 규칙:**
[페이지네이션 규칙]

**Rate limit 관련:**
[Rate limit 정책]

**캐싱 정책:**
[캐싱 규칙]
