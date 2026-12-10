import 'package:flutter/material.dart';

import '../bookstores.dart';
import '../brand.dart';
import '../controllers/bookstore_controller.dart';
import '../labels.dart';
import '../theme.dart';
import 'bookstore_list.dart';
import 'widgets.dart';

/// 홈 탭: 인사 → 검색창 → 테마 칩 → 책방 목록. 웹은 홈과 탐색이 나뉘어 있지만,
/// 휴대폰에서는 한 화면에서 바로 걸러 보는 편이 편해서 합쳤습니다. 거르는 계산은 bookstores.dart.
class HomeTab extends StatefulWidget {
  final BookstoreController controller;
  final LinkOpener openLink;

  const HomeTab({super.key, required this.controller, required this.openLink});

  @override
  State<HomeTab> createState() => _HomeTabState();
}

class _HomeTabState extends State<HomeTab> {
  late final _search = TextEditingController(text: widget.controller.query);

  @override
  void dispose() {
    _search.dispose();
    super.dispose();
  }

  @override
  Widget build(BuildContext context) {
    final controller = widget.controller;
    return BookstoreTabFrame(
      controller: controller,
      header: (text) {
        // 테마 화면의 "모두 보기"가 검색어를 비우면 검색창 글자도 함께 비웁니다.
        if (_search.text != controller.query) _search.text = controller.query;
        return [
          Text(text.greeting, style: const TextStyle(fontSize: 26, fontWeight: FontWeight.w700)),
          const SizedBox(height: 8),
          Text(text.intro, style: const TextStyle(color: AppColors.muted, height: 1.5)),
          const SizedBox(height: 16),
          TextField(
            controller: _search,
            onChanged: controller.search,
            textInputAction: TextInputAction.search,
            decoration: InputDecoration(
              hintText: text.searchHint,
              prefixIcon: const Icon(Icons.search),
              filled: true,
              fillColor: AppColors.surface,
              border: OutlineInputBorder(
                borderRadius: BorderRadius.circular(AppRadius.pill),
                borderSide: const BorderSide(color: AppColors.line),
              ),
              enabledBorder: OutlineInputBorder(
                borderRadius: BorderRadius.circular(AppRadius.pill),
                borderSide: const BorderSide(color: AppColors.line),
              ),
            ),
          ),
        ];
      },
      content: (text) => _content(text),
    );
  }

  List<Widget> _content(AppText text) {
    final controller = widget.controller;
    final visible = controller.visible;
    return [
      Text(text.themeTitle, style: const TextStyle(fontSize: 16, fontWeight: FontWeight.w700)),
      const SizedBox(height: 8),
      Wrap(
        spacing: 8,
        runSpacing: 8,
        children: [
          for (final theme in collectThemes(controller.bookstores))
            TagChip(
              label: tagLabel(theme, controller.lang),
              selected: theme == controller.theme,
              onTap: () => controller.toggleTheme(theme),
            ),
        ],
      ),
      const SizedBox(height: 20),
      Text(text.resultCount(visible.length), style: const TextStyle(fontSize: 13, color: AppColors.muted)),
      const SizedBox(height: 8),
      if (visible.isEmpty)
        StateText(text.searchEmpty)
      else
        for (final b in visible)
          BookstoreTile(
            bookstore: b,
            text: text,
            onTap: () => openBookstore(context, controller, b.id, widget.openLink),
          ),
    ];
  }
}
