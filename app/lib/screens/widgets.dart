// 여러 화면이 함께 쓰는 작은 부품들: 언어 버튼, 상태 글(불러오는 중 · 결과 없음), 오류 상자, 카드, 링크, 사진, 바닥글.
// 색 · 모서리는 theme.dart 의 값만 씁니다.

import 'package:flutter/material.dart';

import '../brand.dart';
import '../lang.dart';
import '../theme.dart';

/// 링크를 여는 함수. 열지 못하면 false. 화면은 url_launcher 를 직접 모르고, 테스트에서는 가짜를 넣습니다.
typedef LinkOpener = Future<bool> Function(String url);

/// 위쪽 막대의 언어 버튼. 누르면 네 언어 목록이 뜨고, 고르면 그 언어로 다시 불러옵니다.
class LangMenu extends StatelessWidget {
  final AppLang current;
  final String label;
  final ValueChanged<AppLang> onSelected;

  const LangMenu({super.key, required this.current, required this.label, required this.onSelected});

  @override
  Widget build(BuildContext context) {
    return PopupMenuButton<AppLang>(
      tooltip: label,
      initialValue: current,
      onSelected: onSelected,
      itemBuilder: (context) => [
        for (final lang in AppLang.values) PopupMenuItem(value: lang, child: Text(lang.label)),
      ],
      child: Padding(
        padding: const EdgeInsets.symmetric(horizontal: 16),
        child: Row(
          mainAxisSize: MainAxisSize.min,
          children: [
            const Icon(Icons.language, size: 20),
            const SizedBox(width: 4),
            Text(current.label, style: const TextStyle(fontWeight: FontWeight.w700)),
          ],
        ),
      ),
    );
  }
}

/// 화면 맨 위의 제목과 한 줄 안내.
class PageHeader extends StatelessWidget {
  final String title;
  final String lead;

  const PageHeader({super.key, required this.title, required this.lead});

  @override
  Widget build(BuildContext context) {
    return Column(
      crossAxisAlignment: CrossAxisAlignment.start,
      children: [
        Text(title, style: const TextStyle(fontSize: 26, fontWeight: FontWeight.w700)),
        const SizedBox(height: 8),
        Text(lead, style: const TextStyle(color: AppColors.muted, height: 1.5)),
      ],
    );
  }
}

class StateText extends StatelessWidget {
  final String text;
  final bool showSpinner;

  const StateText(this.text, {super.key, this.showSpinner = false});

  @override
  Widget build(BuildContext context) {
    return Padding(
      padding: const EdgeInsets.symmetric(vertical: 32),
      child: Column(
        children: [
          if (showSpinner) ...[const CircularProgressIndicator(), const SizedBox(height: 12)],
          Text(text, textAlign: TextAlign.center, style: const TextStyle(color: AppColors.muted)),
        ],
      ),
    );
  }
}

class ErrorBox extends StatelessWidget {
  final String title;
  final String message; // 비어 있으면 자세한 글 없이 안내와 버튼만
  final String retry;
  final VoidCallback onRetry;

  const ErrorBox({super.key, required this.title, required this.message, required this.retry, required this.onRetry});

  @override
  Widget build(BuildContext context) {
    return AppCard(
      child: Column(
        crossAxisAlignment: CrossAxisAlignment.start,
        children: [
          Text(title, style: const TextStyle(fontWeight: FontWeight.w700)),
          if (message.isNotEmpty) ...[
            const SizedBox(height: 4),
            Text(message, style: const TextStyle(color: AppColors.muted)),
          ],
          const SizedBox(height: 12),
          FilledButton(
            onPressed: onRetry,
            style: FilledButton.styleFrom(shape: const StadiumBorder()),
            child: Text(retry),
          ),
        ],
      ),
    );
  }
}

/// 서버 · 연결 오류의 자세한 글(api_client.dart)은 한국어로만 있어서, 외국어 화면에서는 짧은 안내만 보여 줍니다.
String errorDetail(AppLang lang, String error) => lang == AppLang.ko ? error : '';

class AppCard extends StatelessWidget {
  final Widget child;
  final EdgeInsetsGeometry padding;

  const AppCard({super.key, required this.child, this.padding = const EdgeInsets.all(20)});

  @override
  Widget build(BuildContext context) {
    return Container(
      width: double.infinity,
      padding: padding,
      clipBehavior: Clip.antiAlias,
      decoration: BoxDecoration(
        color: AppColors.surface,
        borderRadius: BorderRadius.circular(AppRadius.card),
        border: Border.all(color: AppColors.line),
      ),
      child: child,
    );
  }
}

/// 브라우저로 여는 작은 글 링크(근거 글, 지도, 인스타그램). 열지 못하면 알림을 띄웁니다.
class LinkButton extends StatelessWidget {
  final String label;
  final String url;
  final LinkOpener openLink;
  final String failText;

  const LinkButton({super.key, required this.label, required this.url, required this.openLink, required this.failText});

  Future<void> _open(BuildContext context) async {
    final messenger = ScaffoldMessenger.of(context);
    if (!await openLink(url)) messenger.showSnackBar(SnackBar(content: Text(failText)));
  }

  @override
  Widget build(BuildContext context) {
    return TextButton(
      onPressed: () => _open(context),
      style: TextButton.styleFrom(
        foregroundColor: AppColors.secondary,
        padding: const EdgeInsets.symmetric(horizontal: 6),
        // 글 줄 사이에 큰 빈칸이 생기지 않게 버튼 높이를 글 높이에 맞춥니다.
        minimumSize: const Size(0, 28),
        tapTargetSize: MaterialTapTargetSize.shrinkWrap,
        visualDensity: VisualDensity.compact,
        textStyle: const TextStyle(fontSize: 12, decoration: TextDecoration.underline),
      ),
      child: Text(label),
    );
  }
}

/// 책방 사진. 주소가 없거나 불러오지 못하면 "사진 없음" 칸을 그려 화면이 깨지지 않게 합니다.
class BookstorePhoto extends StatelessWidget {
  final String? url;
  final String noPhoto;
  final double aspectRatio;

  const BookstorePhoto({super.key, required this.url, required this.noPhoto, this.aspectRatio = 4 / 3});

  @override
  Widget build(BuildContext context) {
    final empty = Container(
      color: AppColors.line,
      alignment: Alignment.center,
      child: Text(noPhoto, style: const TextStyle(fontSize: 12, color: AppColors.muted)),
    );
    return AspectRatio(
      aspectRatio: aspectRatio,
      child: url == null ? empty : Image.network(url!, fit: BoxFit.cover, errorBuilder: (_, _, _) => empty),
    );
  }
}

/// 수업에서 만든 결과물이라 실제 서비스로 오해하지 않게, 불러오는 중 · 오류일 때도 화면 맨 아래에 둡니다.
class FooterNote extends StatelessWidget {
  final AppText text;

  const FooterNote({super.key, required this.text});

  @override
  Widget build(BuildContext context) {
    return Padding(
      padding: const EdgeInsets.only(top: 16),
      child: Text(text.footerNote, textAlign: TextAlign.center, style: const TextStyle(fontSize: 12, color: AppColors.muted)),
    );
  }
}

/// 테마 태그 알약. 고른 것은 주황 바탕.
class TagChip extends StatelessWidget {
  final String label;
  final bool selected;
  final VoidCallback? onTap;

  const TagChip({super.key, required this.label, this.selected = false, this.onTap});

  @override
  Widget build(BuildContext context) {
    // 누를 수 없는 알약(상세 화면)은 ChoiceChip 이 흐린 "꺼진 버튼"으로 그려서, 보통 Chip 으로 그립니다.
    if (onTap == null) {
      return Chip(
        label: Text('#$label'),
        backgroundColor: AppColors.surface,
        labelStyle: const TextStyle(color: AppColors.ink, fontWeight: FontWeight.w700),
        shape: const StadiumBorder(side: BorderSide(color: AppColors.line)),
      );
    }
    return ChoiceChip(
      label: Text('#$label'),
      selected: selected,
      onSelected: onTap == null ? null : (_) => onTap!(),
      showCheckmark: false,
      selectedColor: AppColors.primary,
      backgroundColor: AppColors.surface,
      labelStyle: TextStyle(color: selected ? AppColors.surface : AppColors.ink, fontWeight: FontWeight.w700),
      shape: StadiumBorder(side: BorderSide(color: selected ? AppColors.primary : AppColors.line)),
    );
  }
}
