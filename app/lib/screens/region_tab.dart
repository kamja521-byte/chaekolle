import 'package:flutter/material.dart';

import '../bookstores.dart';
import '../controllers/bookstore_controller.dart';
import '../labels.dart';
import '../theme.dart';
import 'bookstore_list.dart';
import 'widgets.dart';

/// 지역 탭: 지역(제주시 · 서귀포시)마다 동네(읍 · 면 · 동)별로 책방을 늘어놓습니다. 묶는 계산은 bookstores.dart.
class RegionTab extends StatelessWidget {
  final BookstoreController controller;
  final LinkOpener openLink;

  const RegionTab({super.key, required this.controller, required this.openLink});

  @override
  Widget build(BuildContext context) {
    return BookstoreTabFrame(
      controller: controller,
      header: (text) => [PageHeader(title: text.tabRegion, lead: text.regionLead)],
      content: (text) => [
        for (final region in groupByRegion(controller.bookstores)) ...[
          Row(
            crossAxisAlignment: CrossAxisAlignment.baseline,
            textBaseline: TextBaseline.alphabetic,
            children: [
              Text(region.area, style: const TextStyle(fontSize: 20, fontWeight: FontWeight.w700)),
              const SizedBox(width: 8),
              Text(text.regionCount(region.count), style: const TextStyle(fontSize: 13, color: AppColors.muted)),
            ],
          ),
          const SizedBox(height: 8),
          for (final town in region.towns) ...[
            Padding(
              padding: const EdgeInsets.only(bottom: 6),
              child: Text(
                town.town.isEmpty ? text.townUnknown : townLabel(town.town, controller.lang),
                style: const TextStyle(fontSize: 13, fontWeight: FontWeight.w700, color: AppColors.muted),
              ),
            ),
            for (final b in town.bookstores)
              BookstoreTile(bookstore: b, text: text, onTap: () => openBookstore(context, controller, b.id, openLink)),
          ],
          const SizedBox(height: 12),
        ],
      ],
    );
  }
}
