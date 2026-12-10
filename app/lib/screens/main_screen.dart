import 'package:flutter/material.dart';

import '../brand.dart';
import '../controllers/bookstore_controller.dart';
import '../controllers/course_controller.dart';
import '../lang.dart';
import 'course_screen.dart';
import 'home_tab.dart';
import 'region_tab.dart';
import 'story_tab.dart';
import 'theme_tab.dart';
import 'widgets.dart';

/// 앱의 틀: 위쪽 막대(이름 · 언어 버튼) + 아래쪽 탭 다섯 칸(홈 · 지역 · 테마 · 코스 · 이야기).
/// 웹의 아래쪽 탭과 같은 차례이고, 웹에서 로고를 누르면 가던 홈을 맨 앞 칸으로 두었습니다.
/// 탭을 옮겨도 스크롤 · 검색어가 남도록 IndexedStack 으로 다섯 화면을 모두 살려 둡니다.
class MainScreen extends StatefulWidget {
  final BookstoreController bookstores;
  final CourseController courses;
  final ValueChanged<AppLang> onLang;
  final LinkOpener openLink;

  const MainScreen({
    super.key,
    required this.bookstores,
    required this.courses,
    required this.onLang,
    required this.openLink,
  });

  @override
  State<MainScreen> createState() => _MainScreenState();
}

class _MainScreenState extends State<MainScreen> {
  int _tab = 0;

  void _showTheme(String theme) {
    widget.bookstores.showTheme(theme);
    setState(() => _tab = 0);
  }

  @override
  Widget build(BuildContext context) {
    // 언어는 두 컨트롤러가 함께 바꾸므로(app.dart), 책방 컨트롤러의 언어로 위쪽 막대 · 탭 이름을 그립니다.
    return ListenableBuilder(
      listenable: widget.bookstores,
      builder: (context, _) {
        final lang = widget.bookstores.lang;
        final text = AppText.of(lang);
        return Scaffold(
          appBar: AppBar(
            title: Text(text.appName),
            actions: [LangMenu(current: lang, label: text.langLabel, onSelected: widget.onLang)],
          ),
          body: IndexedStack(
            index: _tab,
            children: [
              HomeTab(controller: widget.bookstores, openLink: widget.openLink),
              RegionTab(controller: widget.bookstores, openLink: widget.openLink),
              ThemeTab(controller: widget.bookstores, openLink: widget.openLink, onShowTheme: _showTheme),
              CourseView(controller: widget.courses, openLink: widget.openLink),
              StoryTab(controller: widget.bookstores, openLink: widget.openLink),
            ],
          ),
          bottomNavigationBar: NavigationBar(
            selectedIndex: _tab,
            onDestinationSelected: (i) => setState(() => _tab = i),
            destinations: [
              NavigationDestination(icon: const Icon(Icons.home_outlined), selectedIcon: const Icon(Icons.home), label: text.tabHome),
              NavigationDestination(icon: const Icon(Icons.map_outlined), selectedIcon: const Icon(Icons.map), label: text.tabRegion),
              NavigationDestination(icon: const Icon(Icons.local_offer_outlined), selectedIcon: const Icon(Icons.local_offer), label: text.tabTheme),
              NavigationDestination(icon: const Icon(Icons.route_outlined), selectedIcon: const Icon(Icons.route), label: text.title),
              NavigationDestination(icon: const Icon(Icons.menu_book_outlined), selectedIcon: const Icon(Icons.menu_book), label: text.tabStory),
            ],
          ),
        );
      },
    );
  }
}
