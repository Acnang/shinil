# 신일고등학교 등급컷 (그레이드컷) - Cloudflare Worker + D1

## 적용 및 배포 방법 (기존 사이트에 안 바뀌던 이유 해결)
1. Cloudflare D1 콘솔(또는 `wrangler d1 execute gradecut --file=schema.sql --remote`)에서 새 `schema.sql`을 실행해 테이블을 생성/갱신하세요.
2. `index.js`, `html.js`, `schema.sql`을 모두 덮어쓴 뒤 `wrangler deploy`를 실행하세요.
3. `index.js`에 `Cache-Control: no-store` 헤더가 적용되어 브라우저에서 새로고침만 하면 즉시 반영됩니다.
