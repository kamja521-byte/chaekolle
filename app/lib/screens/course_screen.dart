import 'package:flutter/material.dart';

import '../brand.dart';
import '../controllers/course_controller.dart';
import '../format.dart';
import '../lang.dart';
import '../models/course.dart';
import '../theme.dart';

/// 링크를 여는 함수. 열지 못하면 false. 화면은 url_launcher 를 직접 모르고, 테스트에서는 가짜를 넣습니다.
typedef LinkOpener = Future<bool> Function(String url);

/// 코스 화면: 책방 하나를 중심으로 한 하루 코스들(오전 근처 구경 → 점심 근처 식당 → 오후 책방).
/// 상태는 [CourseController] 가 갖고, 이 화면은 그 값으로 그리기만 합니다.
/// 문구는 지금 언어의 [AppText] 에서 가져오고, 위쪽 막대의 언어 버튼으로 언어를 바꿉니다.
class CourseScreen extends StatelessWidget {
  final CourseController controller;
  final LinkOpener openLink;

  const CourseScreen({super.key, required this.controller, required this.openLink});

  @override
  Widget build(BuildContext context) {
    // 언어가 바뀌면 위쪽 막대의 이름도 바뀌어야 해서 Scaffold 전체를 다시 그립니다.
    return ListenableBuilder(
      listenable: controller,
      builder: (context, _) {
        final text = AppText.of(controller.lang);
        return Scaffold(
        appBar: AppBar(
          title: Text(text.appName),
          actions: [_LangMenu(current: controller.lang, label: text.langLabel, onSelected: controller.setLang)],
        ),
        body: RefreshIndicator(
          onRefresh: controller.load,
          child: ListView(
            padding: const EdgeInsets.fromLTRB(16, 20, 16, 32),
            children: [
              _Header(text: text),
              const SizedBox(height: 20),
              ..._body(text),
              const SizedBox(height: 16),
              // 불러오는 중 · 오류일 때도 늘 보이도록 상태와 상관없이 맨 아래에 둡니다.
              Text(
                text.footerNote,
                textAlign: TextAlign.center,
                style: const TextStyle(fontSize: 12, color: AppColors.muted),
              ),
            ],
          ),
        ),
      );
      },
    );
  }

  // 불러오는 중 · 오류 · 결과 없음 · 결과, 네 가지 상태를 모두 그립니다.
  List<Widget> _body(AppText text) {
    if (controller.loading && controller.courses.isEmpty) {
      return [_StateText(text.loading, showSpinner: true)];
    }
    if (controller.error != null) {
      // 서버 · 연결 오류의 자세한 글(api_client.dart)은 한국어로만 있어서, 외국어 화면에서는 짧은 안내만 보여 줍니다.
      final detail = controller.lang == AppLang.ko ? controller.error! : '';
      return [_ErrorBox(text: text, message: detail, onRetry: controller.load)];
    }
    if (controller.courses.isEmpty) return [_StateText(text.empty)];
    return [
      for (final course in controller.courses) ...[
        _CourseCard(course: course, text: text, lang: controller.lang, openLink: openLink),
        const SizedBox(height: 16),
      ],
    ];
  }
}

/// 위쪽 막대의 언어 버튼. 누르면 네 언어 목록이 뜨고, 고르면 그 언어로 다시 불러옵니다.
class _LangMenu extends StatelessWidget {
  final AppLang current;
  final String label;
  final ValueChanged<AppLang> onSelected;

  const _LangMenu({required this.current, required this.label, required this.onSelected});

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

class _Header extends StatelessWidget {
  final AppText text;

  const _Header({required this.text});

  @override
  Widget build(BuildContext context) {
    return Column(
      crossAxisAlignment: CrossAxisAlignment.start,
      children: [
        Text(text.title, style: const TextStyle(fontSize: 26, fontWeight: FontWeight.w700)),
        const SizedBox(height: 8),
        Text(text.lead, style: const TextStyle(color: AppColors.muted, height: 1.5)),
        const SizedBox(height: 12),
        Container(
          padding: const EdgeInsets.symmetric(horizontal: 16, vertical: 12),
          decoration: BoxDecoration(color: AppColors.line.withValues(alpha: 0.5), borderRadius: BorderRadius.circular(AppRadius.card)),
          child: Text(text.notice, style: const TextStyle(fontSize: 13, color: AppColors.muted, height: 1.5)),
        ),
      ],
    );
  }
}

class _StateText extends StatelessWidget {
  final String text;
  final bool showSpinner;

  const _StateText(this.text, {this.showSpinner = false});

  @override
  Widget build(BuildContext context) {
    return Padding(
      padding: const EdgeInsets.symmetric(vertical: 32),
      child: Column(
        children: [
          if (showSpinner) ...[const CircularProgressIndicator(), const SizedBox(height: 12)],
          Text(text, style: const TextStyle(color: AppColors.muted)),
        ],
      ),
    );
  }
}

class _ErrorBox extends StatelessWidget {
  final AppText text;
  final String message; // 비어 있으면 자세한 글 없이 안내와 버튼만
  final VoidCallback onRetry;

  const _ErrorBox({required this.text, required this.message, required this.onRetry});

  @override
  Widget build(BuildContext context) {
    return _Card(
      child: Column(
        crossAxisAlignment: CrossAxisAlignment.start,
        children: [
          Text(text.loadFailed, style: const TextStyle(fontWeight: FontWeight.w700)),
          if (message.isNotEmpty) ...[
            const SizedBox(height: 4),
            Text(message, style: const TextStyle(color: AppColors.muted)),
          ],
          const SizedBox(height: 12),
          FilledButton(
            onPressed: onRetry,
            style: FilledButton.styleFrom(shape: const StadiumBorder()),
            child: Text(text.retry),
          ),
        ],
      ),
    );
  }
}

class _Card extends StatelessWidget {
  final Widget child;

  const _Card({required this.child});

  @override
  Widget build(BuildContext context) {
    return Container(
      width: double.infinity,
      padding: const EdgeInsets.all(20),
      decoration: BoxDecoration(
        color: AppColors.surface,
        borderRadius: BorderRadius.circular(AppRadius.card),
        border: Border.all(color: AppColors.line),
      ),
      child: child,
    );
  }
}

class _CourseCard extends StatelessWidget {
  final BookstoreCourse course;
  final AppText text;
  final AppLang lang;
  final LinkOpener openLink;

  const _CourseCard({required this.course, required this.text, required this.lang, required this.openLink});

  @override
  Widget build(BuildContext context) {
    return _Card(
      child: Column(
        crossAxisAlignment: CrossAxisAlignment.start,
        children: [
          Text(text.name(course.bookstore.title), style: const TextStyle(fontSize: 18, fontWeight: FontWeight.w700)),
          const SizedBox(height: 16),
          _Step(number: 1, label: text.sights, child: _PlaceList(places: course.sights, text: text, openLink: openLink)),
          _Step(number: 2, label: text.meals, child: _PlaceList(places: course.meals, text: text, openLink: openLink)),
          _Step(
            number: 3,
            label: text.bookstore,
            last: true,
            child: Column(
              crossAxisAlignment: CrossAxisAlignment.start,
              children: [
                Text(course.bookstore.title, style: const TextStyle(fontWeight: FontWeight.w700)),
                if (course.bookstore.titleKo.isNotEmpty && course.bookstore.titleKo != course.bookstore.title)
                  Text('${text.koreanName}: ${course.bookstore.titleKo}',
                      style: const TextStyle(fontSize: 12, color: AppColors.muted)),
                if (course.bookstore.oneLiner.isNotEmpty)
                  Text(course.bookstore.oneLiner, style: const TextStyle(fontSize: 13, color: AppColors.muted)),
                _LinkButton(
                  label: text.mapLink,
                  // 한국 지도 서비스에서 찾으므로 한국어 이름을 씁니다. 지역은 외국어로 바뀌어 오므로 한국어일 때만 붙입니다.
                  url: mapUrl(
                    title: course.bookstore.titleKo.isEmpty ? course.bookstore.title : course.bookstore.titleKo,
                    area: lang == AppLang.ko ? course.bookstore.area : '',
                    lat: course.bookstore.lat,
                    lng: course.bookstore.lng,
                  ),
                  openLink: openLink,
                  failText: text.linkFailed,
                ),
              ],
            ),
          ),
        ],
      ),
    );
  }
}

/// 번호 동그라미와 시간대 이름이 붙은 한 칸. 하루의 순서가 의미 있어서 번호를 붙입니다.
class _Step extends StatelessWidget {
  final int number;
  final String label;
  final Widget child;
  final bool last;

  const _Step({required this.number, required this.label, required this.child, this.last = false});

  @override
  Widget build(BuildContext context) {
    return Padding(
      padding: EdgeInsets.only(bottom: last ? 0 : 16),
      child: Row(
        crossAxisAlignment: CrossAxisAlignment.start,
        children: [
          Container(
            width: 28,
            height: 28,
            alignment: Alignment.center,
            decoration: const BoxDecoration(color: AppColors.primary, shape: BoxShape.circle),
            child: Text('$number', style: const TextStyle(color: AppColors.surface, fontWeight: FontWeight.w700)),
          ),
          const SizedBox(width: 12),
          Expanded(
            child: Column(
              crossAxisAlignment: CrossAxisAlignment.start,
              children: [
                Text(label, style: const TextStyle(fontSize: 12, fontWeight: FontWeight.w700, color: AppColors.secondary)),
                const SizedBox(height: 4),
                child,
              ],
            ),
          ),
        ],
      ),
    );
  }
}

class _PlaceList extends StatelessWidget {
  final List<CoursePlace> places;
  final AppText text;
  final LinkOpener openLink;

  const _PlaceList({required this.places, required this.text, required this.openLink});

  @override
  Widget build(BuildContext context) {
    if (places.isEmpty) return Text(text.noPlaces, style: const TextStyle(fontSize: 13, color: AppColors.muted));
    return Column(
      crossAxisAlignment: CrossAxisAlignment.start,
      children: [for (final place in places) _PlaceRow(place: place, text: text, openLink: openLink)],
    );
  }
}

class _PlaceRow extends StatelessWidget {
  final CoursePlace place;
  final AppText text;
  final LinkOpener openLink;

  const _PlaceRow({required this.place, required this.text, required this.openLink});

  @override
  Widget build(BuildContext context) {
    final url = place.sourceUrl;
    return Padding(
      padding: const EdgeInsets.only(bottom: 4),
      child: Wrap(
        crossAxisAlignment: WrapCrossAlignment.center,
        children: [
          Text.rich(
            TextSpan(children: [
              TextSpan(text: place.name, style: const TextStyle(fontWeight: FontWeight.w700)),
              // 외국어 화면에서는 지도 앱에서 찾을 수 있게 한국어 이름을 괄호로 붙입니다.
              if (place.nameKo.isNotEmpty && place.nameKo != place.name)
                TextSpan(text: ' (${place.nameKo})', style: const TextStyle(color: AppColors.muted)),
              if (place.note.isNotEmpty) TextSpan(text: ' — ${place.note}', style: const TextStyle(color: AppColors.muted)),
            ]),
            style: const TextStyle(fontSize: 14, height: 1.5),
          ),
          if (url != null) _LinkButton(label: text.source, url: url, openLink: openLink, failText: text.linkFailed),
        ],
      ),
    );
  }
}

/// 브라우저로 여는 작은 글 링크(근거 글, 지도). 열지 못하면 알림을 띄웁니다.
class _LinkButton extends StatelessWidget {
  final String label;
  final String url;
  final LinkOpener openLink;
  final String failText;

  const _LinkButton({required this.label, required this.url, required this.openLink, required this.failText});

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
