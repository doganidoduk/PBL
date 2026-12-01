# 이웃집 히어로 — 프론트엔드 / 백엔드

## 폴더 구성

- `frontend/`: React + Vite 웹앱과 Capacitor Android 프로젝트
- `backend/`: 별도 Node.js API 서버
- 백엔드는 인증, API 라우트, 요청/채팅 서비스, JSON 저장소 등 역할별 파일로 나뉘어 있습니다. 전체 파일 구성은 `backend/README.md`에서 확인하세요.

## 실행 방법

Node.js 18 이상이 필요합니다. 백엔드와 프론트엔드를 각각 별도 터미널에서 실행합니다.

터미널 1 — 백엔드:

```bash
cd backend
npm start
```

서버는 `http://localhost:3001`에서 실행됩니다. 사용하는 동안 이 터미널을 켜 둡니다.

터미널 2 — 웹 프론트엔드:

```bash
cd frontend
npm ci
npm run dev
```

브라우저에서 Vite가 표시하는 주소를 엽니다. 체험 로그인은 `admin` / `1`입니다. 요청과 메시지는 `backend/data.json`에 저장됩니다.

## Android 에뮬레이터

1. 위 안내대로 backend 터미널을 먼저 켜 둡니다.
2. 다른 터미널에서 아래 명령을 실행해 Android 프로젝트를 동기화하고 Android Studio를 엽니다.

```bash
cd frontend
npm ci
npm run android:sync
npm run android:open
```

3. 첫 실행이면 SDK 설치와 Gradle Sync가 끝날 때까지 기다립니다.
4. `Settings > Build, Execution, Deployment > Build Tools > Gradle`에서 `Gradle JDK`를 **JDK 17**로 설정합니다. Gradle 8.2.1은 JDK 25와 호환되지 않습니다.
5. 상단에서 Device Manager의 에뮬레이터를 선택하고 ▶ `Run`을 누릅니다.

에뮬레이터는 PC API 서버를 `http://10.0.2.2:3001`로 호출하므로 테스트하는 동안 backend 터미널을 계속 켜 둡니다. APK가 필요하면 Android Studio에서 `Build > Build Bundle(s) / APK(s) > Build APK(s)`를 선택합니다.

## Supabase

Supabase를 연결할 경우 스키마는 `backend/supabase/schema.sql`에 있습니다. 설정 방법과 Android APK 안내는 `frontend/README.md` 및 `frontend/ANDROID-APK-GUIDE.md`를 확인하세요.

> 기본 admin 계정과 JSON 저장소는 로컬 체험용입니다. 실제 공개 서비스의 보안 인증/운영 데이터베이스로 사용하면 안 됩니다.
