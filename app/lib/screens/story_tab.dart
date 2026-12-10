import 'package:flutter/material.dart';

import '../bookstores.dart';
import '../controllers/bookstore_controller.dart';
import '../theme.dart';
import 'bookstore_list.dart';
import 'widgets.dart';

/// 이야기 탭: 책방마다 소개 글을 읽기 좋게 늘어놓습니다. 한 줄 소개를 제목처럼, 소개 글을 본문으로.
/// 새 글을 지어내지 않고 서버가 준 소개 글만 씁니다.
class StoryTab extends StatelessWidget {
  final BookstoreController controller;
  final LinkOpener openLink;

  const StoryTab({super.key, required this.controller, required this.openLink});

  @override
  Widget build(BuildContext context) {
    return BookstoreTabFrame(
      controller: controller,
      header: (text) => [PageHeader(title: text.tabStory, lead: text.storyLead)],
      content: (text) {
        final stories = withStories(controller.bookstores);
        if (stories.isEmpty) return [StateText(text.bookstoresEmpty)];
        return [
          for (final b in stories) ...[
            AppCard(
              padding: EdgeInsets.zero,
              child: Column(
                crossAxisAlignment: CrossAxisAlignment.start,
                children: [
                  BookstorePhoto(url: b.imageUrl, noPhoto: text.noPhoto, aspectRatio: 16 / 9),
                  Padding(
                    padding: const EdgeInsets.fromLTRB(20, 16, 20, 12),
                    child: Column(
                      crossAxisAlignment: CrossAxisAlignment.start,
                      children: [
                        Text('${b.title} · ${b.area}', style: const TextStyle(fontSize: 12, color: AppColors.muted)),
                        const SizedBox(height: 4),
                        Text(b.oneLiner, style: const TextStyle(fontSize: 18, fontWeight: FontWeight.w700)),
                        const SizedBox(height: 8),
                        Text(b.overview, style: const TextStyle(height: 1.6)),
                        TextButton(
                          onPressed: () => openBookstore(context, controller, b.id, openLink),
                          style: TextButton.styleFrom(foregroundColor: AppColors.secondary, padding: EdgeInsets.zero),
                          child: Text(text.storyMore),
                        ),
                      ],
                    ),
                  ),
                ],
              ),
            ),
            const SizedBox(height: 16),
          ],
        ];
      },
    );
  }
}
