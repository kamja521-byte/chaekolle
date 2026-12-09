// 화면 언어. 웹(web/src/lib/i18n.ts)과 같은 네 가지이고, 서버 /courses?lang= 의 값과 같습니다.
// 처음에는 휴대폰의 언어 설정을 따르고(한 · 영 · 일 · 중이 아니면 한국어), 화면 위의 언어 버튼으로 바꿉니다.

enum AppLang {
  ko('ko', '한국어'),
  en('en', 'English'),
  ja('ja', '日本語'),
  zh('zh', '中文');

  final String code; // 서버에 보내는 값
  final String label; // 고르기 목록에 보이는 이름. 그 언어를 읽는 사람이 알아보게 각자의 말로 적습니다.

  const AppLang(this.code, this.label);

  /// 휴대폰 언어 코드(예: "ja", "zh")로 고릅니다. 모르는 언어면 한국어.
  static AppLang fromCode(String? code) =>
      AppLang.values.firstWhere((lang) => lang.code == code, orElse: () => AppLang.ko);
}
