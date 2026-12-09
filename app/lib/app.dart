import 'package:flutter/material.dart';
import 'package:url_launcher/url_launcher.dart';

import 'api/api_client.dart';
import 'brand.dart';
import 'lang.dart';
import 'controllers/course_controller.dart';
import 'screens/course_screen.dart';
import 'theme.dart';

/// 근거 글은 앱 밖(브라우저)에서 엽니다.
Future<bool> openInBrowser(String url) => launchUrl(Uri.parse(url), mode: LaunchMode.externalApplication);

class ChaekolleApp extends StatefulWidget {
  final ApiClient? api; // 테스트에서 가짜 서버를 넣을 수 있게
  final LinkOpener openLink;
  final AppLang? lang; // 처음 언어. 비우면 휴대폰의 언어 설정을 따릅니다(테스트에서는 정해 줌).

  const ChaekolleApp({super.key, this.api, this.openLink = openInBrowser, this.lang});

  @override
  State<ChaekolleApp> createState() => _ChaekolleAppState();
}

class _ChaekolleAppState extends State<ChaekolleApp> {
  // 처음 언어는 휴대폰 설정을 따릅니다. 고른 언어를 저장하지는 않아서(저장용 라이브러리를 더하지 않으려고),
  // 앱을 다시 열면 휴대폰 설정 언어로 돌아갑니다.
  late final CourseController _courses = CourseController(
    widget.api ?? ApiClient(),
    widget.lang ?? AppLang.fromCode(WidgetsBinding.instance.platformDispatcher.locale.languageCode),
  );

  @override
  void initState() {
    super.initState();
    // 첫 화면을 그린 다음에 불러옵니다(그리기 전에 상태를 바꾸지 않게).
    WidgetsBinding.instance.addPostFrameCallback((_) {
      if (mounted) _courses.load();
    });
  }

  @override
  void dispose() {
    _courses.dispose();
    super.dispose();
  }

  @override
  Widget build(BuildContext context) {
    return MaterialApp(
      title: AppText.of(AppLang.ko).appName,
      debugShowCheckedModeBanner: false,
      theme: buildTheme(),
      home: CourseScreen(controller: _courses, openLink: widget.openLink),
    );
  }
}
