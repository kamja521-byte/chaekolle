import 'package:flutter/material.dart';

import '../brand.dart';
import '../controllers/bookstore_controller.dart';
import '../format.dart';
import '../labels.dart';
import '../lang.dart';
import '../models/bookstore.dart';
import '../theme.dart';
import 'widgets.dart';

/// 책방 상세: 사진 · 이름(외국어면 한국어 이름도) · 지역과 분류 · 테마 · 한 줄 소개 · 소개 글 · 주소 · 지도 · 인스타그램.
/// 책방은 [BookstoreController] 에서 번호로 찾습니다. 언어를 바꿔 다시 받는 동안에는 불러오는 중을 보여 줍니다.
class BookstoreDetailScreen extends StatelessWidget {
  final BookstoreController controller;
  final int id;
  final LinkOpener openLink;

  const BookstoreDetailScreen({super.key, required this.controller, required this.id, required this.openLink});

  @override
  Widget build(BuildContext context) {
    return ListenableBuilder(
      listenable: controller,
      builder: (context, _) {
        final text = AppText.of(controller.lang);
        final bookstore = controller.byId(id);
        return Scaffold(
          appBar: AppBar(title: Text(bookstore?.title ?? text.appName)),
          body: ListView(
            padding: const EdgeInsets.fromLTRB(16, 16, 16, 32),
            children: [
              if (bookstore != null)
                ..._detail(bookstore, text)
              else if (controller.loading)
                StateText(text.bookstoresLoading, showSpinner: true)
              else
                StateText(text.notFound),
              FooterNote(text: text),
            ],
          ),
        );
      },
    );
  }

  List<Widget> _detail(Bookstore b, AppText text) {
    final foreign = controller.lang != AppLang.ko;
    const label = TextStyle(fontSize: 13, fontWeight: FontWeight.w700, color: AppColors.secondary);
    return [
      ClipRRect(
        borderRadius: BorderRadius.circular(AppRadius.card),
        child: BookstorePhoto(url: b.imageUrl, noPhoto: text.noPhoto),
      ),
      if (b.imageCredit != null)
        Padding(
          padding: const EdgeInsets.only(top: 4),
          child: Text('${text.photoCredit} ${b.imageCredit}', style: const TextStyle(fontSize: 11, color: AppColors.muted)),
        ),
      const SizedBox(height: 16),
      Text(b.title, style: const TextStyle(fontSize: 26, fontWeight: FontWeight.w700)),
      if (b.titleKo != b.title) Text('${text.koreanName}: ${b.titleKo}', style: const TextStyle(color: AppColors.muted)),
      const SizedBox(height: 4),
      Text('${b.area} · ${b.category}', style: label),
      if (b.themeTags.isNotEmpty) ...[
        const SizedBox(height: 12),
        Wrap(spacing: 8, runSpacing: 8, children: [
          for (final tag in b.themeTags) TagChip(label: tagLabel(tag, controller.lang)),
        ]),
      ],
      if (b.oneLiner.isNotEmpty) ...[
        const SizedBox(height: 16),
        Text(b.oneLiner, style: const TextStyle(fontSize: 17, fontWeight: FontWeight.w700)),
      ],
      if (b.overview.isNotEmpty) ...[
        const SizedBox(height: 20),
        Text(text.aboutTitle, style: label),
        const SizedBox(height: 4),
        Text(b.overview, style: const TextStyle(height: 1.6)),
      ],
      const SizedBox(height: 20),
      Text(text.addressTitle, style: label),
      const SizedBox(height: 4),
      // 주소는 지도 앱 · 택시에서 쓰도록 언어와 상관없이 한국어 그대로입니다.
      Text(b.address.isEmpty ? text.addressEmpty : b.address),
      if (foreign && b.address.isNotEmpty && text.addressNote.isNotEmpty)
        Text(text.addressNote, style: const TextStyle(fontSize: 12, color: AppColors.muted)),
      const SizedBox(height: 8),
      Wrap(children: [
        LinkButton(
          label: text.mapLink,
          // 한국 지도 서비스에서 찾으므로 한국어 이름 · 지역을 씁니다.
          url: mapUrl(title: b.titleKo, area: b.areaKo, lat: b.lat, lng: b.lng),
          openLink: openLink,
          failText: text.linkFailed,
        ),
        if (b.instagramUrl != null)
          LinkButton(label: text.instagramLink, url: b.instagramUrl!, openLink: openLink, failText: text.linkFailed),
      ]),
    ];
  }
}
