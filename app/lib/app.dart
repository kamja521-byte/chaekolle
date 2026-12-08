import 'package:flutter/material.dart';
import 'package:url_launcher/url_launcher.dart';

import 'api/api_client.dart';
import 'brand.dart';
import 'controllers/course_controller.dart';
import 'screens/course_screen.dart';
import 'theme.dart';

/// 근거 글은 앱 밖(브라우저)에서 엽니다.
Future<bool> openInBrowser(String url) => launchUrl(Uri.parse(url), mode: LaunchMode.externalApplication);

class ChaekolleApp extends StatefulWidget {
  final ApiClient? api; // 테스트에서 가짜 서버를 넣을 수 있게
  final LinkOpener openLink;

  const ChaekolleApp({super.key, this.api, this.openLink = openInBrowser});

  @override
  State<ChaekolleApp> createState() => _ChaekolleAppState();
}

class _ChaekolleAppState extends State<ChaekolleApp> {
  late final CourseController _courses = CourseController(widget.api ?? ApiClient());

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
      title: Brand.name,
      debugShowCheckedModeBanner: false,
      theme: buildTheme(),
      home: CourseScreen(controller: _courses, openLink: widget.openLink),
    );
  }
}
