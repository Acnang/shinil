# 우리학교 등급컷 예측 (Cloudflare Worker 1개 + D1)

화면과 API를 Worker 하나가 처리하고, 데이터는 Cloudflare D1(SQLite)에 저장합니다. 외부 서비스·캡차 없음.

## 배포 순서 (대시보드만으로 가능)
1. 이 폴더를 GitHub 저장소에 올립니다.
2. Cloudflare 대시보드 → Storage & Databases → D1 → **Create database** (이름: `gradecut`).
   생성 후 나오는 **Database ID**를 `wrangler.toml`의 `database_id`에 붙여넣고 커밋합니다.
3. 만든 D1의 **Console** 탭에서 `schema.sql` 내용을 붙여넣어 실행합니다.
4. Workers & Pages → Create → **Import a repository** 로 위 GitHub 저장소를 연결합니다.
   (빌드 명령은 비워 두고, 배포 명령은 기본값 `npx wrangler deploy`)
5. 배포된 Worker → Settings → **Variables and Secrets** 에 Secret 2개를 추가합니다.
   - `ADMIN_PASSWORD` : 관리자(`admin`) 비밀번호. **1234 같은 쉬운 값 말고 길게!**
   - `IP_SALT` : 아무 긴 무작위 문자열 (IP 해시용)
6. 사이트 주소로 접속 → 아이디 `admin`, 위 비밀번호로 로그인하면 '관리자' 탭이 보입니다.
   (관리자 계정은 첫 접속 때 자동 생성됩니다. 비밀번호는 로그인 후 '내 계정'에서 바꿀 수 있어요.)

## 구성
- `src/index.js` API(가입·로그인·점수·커뮤니티·관리자), `src/stats.js` 등급컷 계산, `src/subjects.js` 과목표
- `public/index.html` 화면 전체, `schema.sql` DB 테이블

## 등급컷 계산
입력된 N명을 점수 내림차순으로 세워 누적 10 / 34 / 66 / 90 % 지점의 점수를 1~4등급 컷(이상)으로 표시합니다. 동점은 같은 등급.
