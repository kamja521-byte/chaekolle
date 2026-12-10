import 'package:flutter/material.dart';

import '../bookstores.dart';
import '../controllers/bookstore_controller.dart';
import '../labels.dart';
import '../theme.dart';
import 'bookstore_list.dart';
import 'widgets.dart';

/// 테마 탭: 테마마다 카드 한 장 — 책방 수, 있는 지역, 책방 이름, "모두 보기"(홈에서 그 테마로 거르기).
/// 테마 목록은 데이터에서 뽑습니다(손으로 적으면 "눌러도 결과 없는 테마"가 생길 수 있어서).
class ThemeTab extends StatelessWidget {
  final BookstoreController controller;
  final LinkOpener openLink;
  final ValueChanged<String> onShowTheme; // 홈 탭으로 옮겨 그 테마만 보여 줍니다(main_screen.dart)

  const ThemeTab({super.key, required this.controller, required this.openLink, required this.onShowTheme});

  @override
  Widget build(BuildContext context) {
    return BookstoreTabFrame(
      controller: controller,
      header: (text) => [PageHeader(title: text.tabTheme, lead: text.themeLead)],
      content: (text) => [
        for (final item in summarizeThemes(controller.bookstores)) ...[
          AppCard(
            child: Column(
              crossAxisAlignment: CrossAxisAlignment.start,
              children: [
                Row(
                  children: [
                    Expanded(
                      child: Text('#${tagLabel(item.theme, controller.lang)}',
                          style: const TextStyle(fontSize: 18, fontWeight: FontWeight.w700)),
                    ),
                    Text(text.themeCount(item.bookstores.length), style: const TextStyle(fontSize: 13, color: AppColors.muted)),
                  ],
                ),
                const SizedBox(height: 4),
                Text(item.areas.join(' · '), style: const TextStyle(fontSize: 13, color: AppColors.muted)),
                const SizedBox(height: 8),
                for (final b in item.bookstores)
                  InkWell(
                    onTap: () => openBookstore(context, controller, b.id, openLink),
                    child: Padding(
                      padding: const EdgeInsets.symmetric(vertical: 4),
                      child: Text(b.title, style: const TextStyle(fontWeight: FontWeight.w700)),
                    ),
                  ),
                const SizedBox(height: 8),
                FilledButton(
                  onPressed: () => onShowTheme(item.theme),
                  style: FilledButton.styleFrom(shape: const StadiumBorder()),
                  child: Text(text.themeMore),
                ),
              ],
            ),
          ),
          const SizedBox(height: 12),
        ],
      ],
    );
  }
}
