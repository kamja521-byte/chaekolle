# 책올레 앱 (Flutter)

책방 하나를 중심으로 한 **하루 코스**(오전 근처 구경 → 점심 근처 식당 → 오후 책방)를 보여 주는 앱입니다.
자료는 책올레 서버의 `GET /courses` 에서 받습니다(`docs/api.md`).

## 켜기

1. `env.example.json` 을 `env.json` 으로 복사합니다. (`env.json` 은 git 에 올리지 않습니다)
   - 배포된 서버를 쓰려면 그대로 두고, 내 PC 서버를 쓰려면 `API_URL` 을 비웁니다.
2. 크롬: `flutter run -d chrome --web-port 3000 --dart-define-from-file=env.json`
   - 서버가 `localhost:3000` 에서 오는 요청만 받아 주므로 포트를 3000 으로 맞춥니다.
3. 안드로이드 에뮬레이터: `flutter run --dart-define-from-file=env.json`

## 구조

| 층 | 파일 |
| --- | --- |
| 화면 | `lib/screens/course_screen.dart` |
| 상태 | `lib/controllers/course_controller.dart` |
| 서버 | `lib/api/api_client.dart` (http 는 여기서만 부름) |
| 자료 모양 | `lib/models/course.dart` |
| 문구 · 색 | `lib/brand.dart`, `lib/theme.dart` (값은 웹 `globals.css` 와 같음) |

## 확인

`flutter analyze`, `flutter test`
