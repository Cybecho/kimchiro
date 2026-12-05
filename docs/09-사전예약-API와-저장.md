# 09. 사전예약 API와 저장 규격

**구현 제안.** 현재 운영 폼은 FormSubmit으로 전송한다. 아래는 Worker와 D1을 도입할 때 프론트·백엔드 담당자가 함께 구현할 계약이다. 예제의 주소와 요청 키는 테스트용이다.

## 폼 제출

브라우저는 유효한 폼을 처음 제출할 때 임의 UUID를 발급하고 요청 본문과 함께 메모리에 둔다. 중복 클릭을 막고, 시간 초과 뒤 같은 제출을 재시도하면 그 본문과 키를 재사용한다. 사용자가 연락처·연락 방법·동의 내용을 바꾸면 새 요청으로 시작한다.

```http
POST /v1/reservations HTTP/1.1
Content-Type: application/json
Idempotency-Key: 6ff7cf7c-2644-40f1-aa85-6fe9bc60de71
```

```json
{
  "method": "email",
  "contact": "kimchiro-test@example.invalid",
  "consent": true,
  "consent_version": "reservation-v1",
  "utm_source": "hackathon",
  "utm_medium": "qr",
  "utm_campaign": "launch",
  "page_version": "landing-v1"
}
```

| 필드 | 서버에서 확인할 값 |
| --- | --- |
| `method`, `contact` | 이메일 또는 전화 한 가지. 이메일은 앞뒤 공백 제거·도메인 소문자화 후 형식을 확인한다. 로컬 부분의 점이나 `+` 별칭을 없애 다른 주소와 합치지 않는다. 전화는 표시용 괄호·공백·하이픈을 제거하고 대한민국 국내 번호와 국제 번호를 E.164 형태로 통일한다. |
| `consent`, `consent_version` | 명시적 동의와 현재 게시한 문구 버전을 함께 확인하고 서버 시각을 기록한다. 알 수 없는 버전은 재동의를 요청한다. |
| `utm_source`, `utm_medium`, `utm_campaign`, `page_version` | 선택 값. 위 세 UTM은 제출 시점 기준이다. 첫 유입도 관측했으면 `first_utm_source`, `first_utm_medium`, `first_utm_campaign`에 따로 전달한다. 등록한 짧은 코드만 저장하고 미상·범위 밖 값은 비워 둔다. |
| `anonymous_id`, `experiment_key`, `variant` | 선택 값. 분석이 허용되고 측정된 방문 ID와 실제 화면에 표시한 실험 값만 전달한다. 서버는 허용한 실험과 변형을 확인한다. 이 정보가 없어도 예약은 접수한다. |

현재 클라이언트는 FormSubmit용 문자열 동의 값과 숨김 필드를 전송한다. Worker로 바꿀 때 위 필드만 명시적으로 구성한다. 공개 API가 받는 값에서 운영 권한, QA 여부, 수신 메일 주소를 결정하지 않는다.

| 결과 | HTTP와 코드 | 화면 동작 |
| --- | --- | --- |
| 신규 예약 또는 이미 접수한 예약 | 200 `{"status":"accepted"}` | 접수 완료 표시. 공개 응답에는 연락처·기존 예약 여부를 싣지 않는다. |
| 형식·동의·요청 키 오류 | 422 `invalid_input` | 고칠 필드 또는 갱신된 동의 문구 안내. 입력값을 응답에 복사하지 않는다. |
| 같은 키로 다른 유효 내용을 전송 | 409 `idempotency_conflict` | 수정 사항을 확인하고 새 제출로 시도한다. |
| 허용량 초과 | 429 `rate_limited` 및 `Retry-After` | 안내된 시간 뒤 같은 제출 재시도. |
| 저장 오류·네트워크 단절 | 503 `unavailable` 또는 응답 없음 | 입력 유지. 저장 여부를 단정하지 않고 같은 키로 재시도. |

오류 본문 예시는 `{"error":"invalid_input","field":"contact"}`이다. 응답에는 `Cache-Control: no-store`를 사용한다. Worker는 운영·스테이징별 허용 Origin을 확인하고 `OPTIONS`에서 `POST`, `Content-Type`, `Idempotency-Key`를 허용한다. GitHub Pages에서 요청하는 Origin은 `https://cybecho.github.io`이다. 경로 `/kimchiro/`는 Origin에 포함되지 않으므로 입력 검증과 요청 속도 제한은 서버에서도 수행한다.

**JS를 끈 브라우저.** 정적 페이지의 `noscript`에는 Worker가 제공할 간단한 예약 폼 링크를 둔다. Worker가 폼을 열 때 요청 키와 동의 버전을 숨김 필드로 넣는다. 제출 시 동일한 `POST /v1/reservations`가 URL 인코딩 본문을 받아 같은 저장 절차를 실행하고 성공 또는 오류를 HTML로 보여준다. 운영 전환 후 옛 HTML의 FormSubmit `action`과 새 JS가 각각 다른 저장소에 전송하지 않는지 점검한다.

## D1 테이블과 저장 순서

| 테이블 | 주요 열과 제약 | 목적 |
| --- | --- | --- |
| `reservations` | 임의 `id` PK, `method`, `contact_ciphertext`(암호 키 버전과 nonce 포함), `contact_hmac` UNIQUE, `created_at`, `consent_version`, `consented_at`, 유입·실험 필드, `source`, `is_test` | 운영 명단과 최초 유효 예약의 유입 근거. 신규 운영 예약의 `source`는 `worker`. |
| `reservation_requests` | `request_key` PK, `request_hmac`, `reservation_id` FK, `created_at` | 하나의 요청을 재실행해도 결과 유지. 지문은 정규화한 요청 내용에 비밀키를 적용해 생성한다. |
| `outbox` | `event_id` PK, `reservation_id` FK, `kind`, `state`, `attempts`, `next_attempt_at`, `lease_until`, `last_error_code`; UNIQUE(`reservation_id`, `kind`) | 운영 메일과 PostHog 전환을 개별 재시도. 같은 논리 이벤트에는 동일한 ID 사용. |
| `legacy_imports` (기존 메일 이관 시) | `gmail_message_id` PK, `reservation_id` FK, `imported_at` | 원문 메일을 다시 읽어도 중복 이관을 방지한다. 삭제 시 해당 매핑도 정리한다. |

1. Worker가 요청을 검증하고 연락 방법과 정규화한 연락처로 검색용 HMAC을 만든다. 암호화와 중복 확인에 쓰는 키는 분리한다. 요청 본문이나 평문 연락처를 Worker 로그·예외 메시지에 기록하지 않는다.
2. 요청 키의 일치 여부, 연락처 중복, 신규 예약 삽입, 요청 키 연결, 해당 예약의 발송 작업 생성을 하나의 트랜잭션에서 처리한다. **같은 키·같은 본문**은 이전 성공을 반환한다. **다른 키·같은 연락처**는 기존 예약에 요청 키만 연결하고 원래 유입·실험 값을 유지한다. 유일 제약으로 동시 제출에도 같은 규칙을 적용한다.
3. 새 예약에만 메일 작업을 생성한다. 추적 가능한 신규 예약에는 `waitlist_submitted` 작업도 만든다. QA 데이터는 운영 집계에서 제외한다. 트랜잭션 전체가 커밋된 뒤 성공을 반환한다. 저장 실패 시 예약과 작업이 부분적으로 남지 않아야 한다.
4. 발송 담당 Worker는 만기가 된 작업 하나를 일정 시간 선점하고 처리한 뒤 완료 표시한다. 실패하면 지연 시간을 늘려 재시도하고, 정한 횟수를 소진하면 운영자 점검 대상으로 둔다. 메일에 예약 번호·시각만 담고 운영자 조회에는 인증을 요구한다. 발송 직후 중단된 경우 같은 번호의 메일이 중복될 수 있다. 분석 재전송에는 같은 이벤트 ID를 써서 이중 전환을 방지한다.
5. 취소는 운영자가 요청자의 연락처 소유를 확인한 뒤 처리한다. 안내 종료 또는 취소 시 연락처·HMAC·방문 ID·연결된 요청 키와 작업을 함께 지우고 미발송 작업을 중단한다. 발송 작업은 재시도 직전에도 삭제 여부를 확인한다. 기존 메일 사본 정리, 복원 시 삭제 건 재반영, 이관 절차는 [10 검증과 전환](10-사전예약-검증과-전환.md)을 따른다.

## 설정 소유자

운영자는 일별 예약 수와 알림 상태를 연락처 없이 조회한다. 출시 안내나 취소 처리에 평문 연락처가 필요할 때만 팀 인증을 거친 도구로 해당 예약을 복호화한다. 공개 랜딩의 예약 API에는 명단 조회·내보내기 경로를 두지 않는다.

프론트 담당자는 공개 API 주소와 PostHog 프로젝트 토큰만 설정한다. 백엔드 담당자는 환경마다 D1 바인딩, API 출처, 동의 버전·UTM 허용 목록, 암호화/HMAC 키와 발송 자격 증명을 관리한다. 운영 담당자는 예약 취소, 알림 실패 재처리와 연락처 조회 권한을 맡는다. DB 복구에 필요한 키와 해당 버전을 보호해 보관하고, 키 교체 때 기존 중복 인덱스 조회와 암호문 복호화를 먼저 검증한다.

작업 순서는 [08 백엔드 실행계획](08-백엔드-실행계획.md), 전환 기준은 [10 사전예약 검증과 전환](10-사전예약-검증과-전환.md)에서 확인한다.
