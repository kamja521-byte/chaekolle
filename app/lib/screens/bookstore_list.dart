// 책방 탭들(홈 · 지역 · 테마 · 이야기)이 함께 쓰는 틀과 책방 카드, 상세 화면으로 가는 길.

import 'package:flutter/material.dart';

import '../brand.dart';
import '../controllers/bookstore_controller.dart';
import '../models/bookstore.dart';
import '../theme.dart';
import 'bookstore_detail_screen.dart';
import 'widgets.dart';

/// 책방 탭의 틀: 아래로 당겨 새로 고침 → 제목 → (불러오는 중 · 오류 · 결과 없음 · 내용) → 바닥글.
/// 책방 목록이 있어야 그릴 수 있는 [content] 는 받아 온 뒤에만 부릅니다.
class BookstoreTabFrame extends StatelessWidget {
  final BookstoreController controller;
  final List<Widget> Function(AppText text) header;
  final List<Widget> Function(AppText text) content;

  const BookstoreTabFrame({super.key, required this.controller, required this.header, required this.content});

  @override
  Widget build(BuildContext context) {
    return ListenableBuilder(
      listenable: controller,
      builder: (context, _) {
        final text = AppText.of(controller.lang);
        return RefreshIndicator(
          onRefresh: controller.load,
          child: ListView(
            padding: const EdgeInsets.fromLTRB(16, 20, 16, 32),
            children: [...header(text), const SizedBox(height: 20), ..._body(text), FooterNote(text: text)],
          ),
        );
      },
    );
  }

  List<Widget> _body(AppText text) {
    if (controller.loading && controller.bookstores.isEmpty) {
      return [StateText(text.bookstoresLoading, showSpinner: true)];
    }
    if (controller.error != null) {
      return [
        ErrorBox(
          title: text.bookstoresFailed,
          message: errorDetail(controller.lang, controller.error!),
          retry: text.retry,
          onRetry: controller.load,
        ),
      ];
    }
    if (controller.bookstores.isEmpty) return [StateText(text.bookstoresEmpty)];
    return content(text);
  }
}

/// 책방 상세 화면을 엽니다. 상세는 같은 컨트롤러에서 번호로 찾아서, 목록을 다시 받아도 맞는 글을 보여 줍니다.
void openBookstore(BuildContext context, BookstoreController controller, int id, LinkOpener openLink) {
  Navigator.of(context).push(MaterialPageRoute<void>(
    builder: (_) => BookstoreDetailScreen(controller: controller, id: id, openLink: openLink),
  ));
}

/// 목록의 책방 한 줄: 사진 · 이름 · 지역과 분류 · 한 줄 소개. 누르면 상세로.
class BookstoreTile extends StatelessWidget {
  final Bookstore bookstore;
  final AppText text;
  final VoidCallback onTap;

  const BookstoreTile({super.key, required this.bookstore, required this.text, required this.onTap});

  @override
  Widget build(BuildContext context) {
    return Padding(
      padding: const EdgeInsets.only(bottom: 12),
      child: Material(
        color: AppColors.surface,
        shape: RoundedRectangleBorder(
          borderRadius: BorderRadius.circular(AppRadius.card),
          side: const BorderSide(color: AppColors.line),
        ),
        clipBehavior: Clip.antiAlias,
        child: InkWell(
          onTap: onTap,
          child: Row(
            children: [
              SizedBox(width: 104, child: BookstorePhoto(url: bookstore.imageUrl, noPhoto: text.noPhoto, aspectRatio: 1)),
              const SizedBox(width: 12),
              Expanded(
                child: Padding(
                  padding: const EdgeInsets.symmetric(vertical: 10),
                  child: Column(
                    crossAxisAlignment: CrossAxisAlignment.start,
                    children: [
                      Text(bookstore.title, style: const TextStyle(fontSize: 16, fontWeight: FontWeight.w700)),
                      const SizedBox(height: 2),
                      Text('${bookstore.area} · ${bookstore.category}',
                          style: const TextStyle(fontSize: 12, color: AppColors.secondary, fontWeight: FontWeight.w700)),
                      if (bookstore.oneLiner.isNotEmpty) ...[
                        const SizedBox(height: 4),
                        Text(bookstore.oneLiner,
                            maxLines: 2,
                            overflow: TextOverflow.ellipsis,
                            style: const TextStyle(fontSize: 13, color: AppColors.muted)),
                      ],
                    ],
                  ),
                ),
              ),
              const SizedBox(width: 12),
            ],
          ),
        ),
      ),
    );
  }
}
