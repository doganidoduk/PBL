# Android APK 빌드 안내

이 프로젝트는 Capacitor 기반 Android 앱 패키징 구성을 포함합니다. 현재 전달물은 **APK 빌드용 전체 소스 프로젝트**입니다. 이 실행 환경에는 Android SDK와 Gradle이 설치되어 있지 않아 서명된 APK 바이너리를 직접 컴파일하지 못했습니다.

## 준비물
- Windows / macOS 컴퓨터
- Node.js 20 이상 권장
- Android Studio (Android SDK 포함)

## APK 생성 (Android Studio)
프로젝트 폴더에서 터미널을 열고 아래 순서대로 실행합니다.

```bash
npm install
npm run android:sync
npm run android:open
```

Android Studio가 열리면 SDK 설치와 Gradle 동기화를 완료합니다. Gradle JDK는 **JDK 17**로 설정하세요. 프로젝트의 Gradle 8.2.1은 JDK 25와 호환되지 않습니다.

## Android Studio에서 에뮬레이터로 실행

체험 모드의 백엔드 API가 필요하므로, Android Studio와 별도로 터미널 하나에서 먼저 서버를 켜 둡니다:

```bash
cd backend
npm start
```

서버를 켜 둔 채 Android Studio 상단에서 Device Manager의 에뮬레이터를 고르고 ▶ `Run`을 누릅니다. 앱은 에뮬레이터에서 PC의 백엔드 `http://10.0.2.2:3001`에 연결합니다. 앱 테스트 중에는 백엔드 터미널을 종료하지 마세요.

1. 메뉴 `Build > Build Bundle(s) / APK(s) > Build APK(s)` 선택
2. 빌드 완료 후 `Locate` 클릭
3. APK 파일은 보통 `android/app/build/outputs/apk/debug/app-debug.apk`에 생성됩니다.

테스트용 APK는 기기에 설치할 수 있습니다. 외부 배포용은 Android Studio의 `Build > Generate Signed Bundle / APK`에서 별도 서명 키를 만들어 release APK를 생성해야 합니다.

## GPS 권한
앱에서 현재 위치 기능을 사용하려면 Android에서 위치 권한을 허용해야 합니다. 권한을 거부한 경우 요청 등록 화면에서 동네를 직접 입력할 수 있습니다.

## 서버 연결
체험 모드에서는 `backend` 폴더의 API 서버가 로그인, 도움 요청, 채팅을 처리하며 데이터는 `backend/data.json`에 저장됩니다. Supabase를 사용하려면 `.env.example`을 `.env`로 복사하고 프로젝트 URL 및 anon key를 입력한 뒤 다음을 실행합니다.

```bash
npm run android:sync
```

Supabase 설정이 없으면 앱은 로컬 백엔드 체험 모드로 실행됩니다. 이때 백엔드 서버가 실행 중이어야 하며, 서버의 데이터 파일은 `backend/data.json`입니다.

## 기능 상태 안내
- 앱 패키징: Capacitor Android 프로젝트 생성/동기화 구성
- 현재 화면: 홈, 검색/카테고리, 요청 등록, 상세/수락, 완료 처리, 마이페이지, 채팅 화면
- GPS: 기기 위치 권한을 사용하는 좌표 입력
- 서버: 체험 모드용 별도 Node.js API와 Supabase 연결용 스키마 제공
- 추가 개발 필요: 채팅 과거 메시지 조회 및 실시간 구독, 사진 업로드, 지도 타일/주소 변환, 후기 작성 UI, 푸시 알림, 결제, 신고/차단 및 운영자 도구

실제 배포 전에는 인증·권한·개인정보 처리 및 매칭 동시성에 대한 보안 검토가 필요합니다.
