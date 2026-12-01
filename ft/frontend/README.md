# 이웃집 히어로 (Neighbor Hero)

동네의 소소한 도움을 요청하고 이웃과 매칭하는 반응형 웹앱입니다.

## 현재 구현
- 반응형 홈/요청 피드, 검색 및 카테고리 필터
- 도움 요청 등록(제목, 카테고리, 상세 설명, 보상, 예상 시간, 긴급도, 동네)
- 요청 상세, 수락, 완료 처리
- 이메일/비밀번호 회원가입 및 로그인 (Supabase 연결 시 실제 인증)
- 대화 UI 및 메시지 저장용 Supabase 테이블
- 브라우저 위치 권한을 이용한 현재 좌표 입력
- 마이페이지 및 내 활동 내역
- 로컬 백엔드 API가 로그인, 요청, 채팅을 처리하고 backend/data.json에 저장

## 실행
Node.js 18 이상 필요.

### 1) 백엔드 서버 실행

첫 번째 터미널에서 프로젝트 폴더로 이동한 다음:

```bash
cd backend
npm start
```

기본 주소는 `http://localhost:3001`입니다. 서버가 켜진 터미널은 프론트엔드나 앱을 사용하는 동안 열어 두세요.

### 2) 프론트엔드 실행

프로젝트 폴더에서 두 번째 터미널을 열고:

```bash
npm install
npm run dev
```

브라우저에서 Vite가 안내하는 주소를 엽니다. 프론트엔드는 브라우저에서 `localhost:3001`, Android 에뮬레이터에서 `10.0.2.2:3001`로 백엔드에 연결합니다.

### Android Studio 에뮬레이터 실행

먼저 위의 백엔드 서버를 켜 둡니다. 다른 터미널에서 프로젝트 루트(`package.json`이 있는 폴더)에서 실행합니다:

```bash
npm run android:sync
npm run android:open
```

Android Studio에서 다음 순서로 실행합니다:

1. Gradle 동기화가 끝날 때까지 기다립니다. 처음 여는 경우 Android SDK 구성 요소 설치 안내가 나오면 설치합니다.
2. `Settings > Build, Execution, Deployment > Build Tools > Gradle`에서 `Gradle JDK`를 **JDK 17**로 선택합니다. 프로젝트의 Gradle 8.2.1은 JDK 25와 호환되지 않습니다.
3. 상단 기기 선택 메뉴에서 Device Manager의 에뮬레이터(예: Medium Phone)를 선택하고 ▶ `Run`을 누릅니다.

앱은 에뮬레이터에서 PC 백엔드로 `http://10.0.2.2:3001`에 접속합니다. 따라서 에뮬레이터에서 테스트하는 동안 백엔드 터미널을 계속 켜 둡니다. APK 파일이 필요하면 Android Studio에서 `Build > Build Bundle(s) / APK(s) > Build APK(s)`를 선택합니다.

## 임시 체험 로그인

- 아이디: admin
- 비밀번호: 1

이 계정은 Supabase를 연결하지 않은 로컬 백엔드 체험 모드에서 사용합니다. 로그인과 데이터 처리는 별도 backend API가 맡으며, 실제 서비스용 인증이 아닙니다.

## 실제 여러 사용자 서비스로 연결하기 (Supabase)
1. Supabase에서 새 프로젝트 생성
2. SQL Editor에서 `supabase/schema.sql` 전체 실행
3. Project Settings > API에서 Project URL과 anon public key 복사
4. 프로젝트 루트의 `.env.example`을 `.env`로 복사하고 값 입력

```env
VITE_SUPABASE_URL=https://YOUR_PROJECT.supabase.co
VITE_SUPABASE_ANON_KEY=YOUR_SUPABASE_ANON_KEY
```

5. Supabase Authentication > Providers에서 Email을 활성화
6. Database > Publications에서 `tasks`, `messages` 테이블 Realtime 활성화
7. 다시 `npm run dev` 실행

## 주의 및 현재 한계
- 환경변수가 없으면 로컬 백엔드 체험 모드로 동작합니다. 로그인은 `admin` / `1`이며, 요청과 메시지는 `backend/data.json`에 저장됩니다. 로컬 서버를 실행한 기기에서만 접근할 수 있습니다.
- Supabase를 연결하면 계정/요청 데이터가 서버에 저장됩니다. 메시지 전송·읽기용 DB 정책과 테이블은 포함되어 있으나, 현재 화면의 채팅 메시지 목록은 세션 내 표시 중심이며 과거 메시지 조회/실시간 구독은 추가 연결이 필요합니다.
- 현재 위치 기능은 GPS 좌표를 입력란에 넣는 기능이며, 주소 변환/지도 표시/거리순 정렬은 포함하지 않습니다.
- 사진 업로드, 푸시 알림, 결제, 본인인증, 실제 안심번호, 후기 작성 UI는 미구현입니다.
- 공개 게시글에는 상세 집 주소, 공동현관 비밀번호, 전화번호 등 민감한 정보를 입력하지 않도록 안내합니다.
- 실제 출시 전에는 중복 수락 방지용 DB 함수/RPC, 신고·차단, 관리자 도구, 안전 정책, 보안 점검이 필요합니다.
