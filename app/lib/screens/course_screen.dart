import 'package:flutter/material.dart';

import '../brand.dart';
import '../controllers/course_controller.dart';
import '../format.dart';
import '../lang.dart';
import '../models/course.dart';
import '../theme.dart';
import 'widgets.dart';

/// 코스 탭: 책방 하나를 중심으로 한 하루 코스들(오전 근처 구경 → 점심 근처 식당 → 오후 책방).
/// 상태는 [CourseController] 가 갖고, 이 화면은 그 값으로 그리기만 합니다.
/// 위쪽 막대와 언어 버튼은 탭을 담는 main_screen.dart 에 있습니다.
class CourseView extends StatelessWidget {
  final CourseController controller;
  final LinkOpener openLink;

  const CourseView({super.key, required this.controller, required this.openLink});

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
            children: [
              _Header(text: text),
              const SizedBox(height: 20),
              ..._body(text),
              FooterNote(text: text),
            ],
          ),
        );
      },
    );
  }

  // 불러오는 중 · 오류 · 결과 없음 · 결과, 네 가지 상태를 모두 그립니다.
  List<Widget> _body(AppText text) {
    if (controller.loading && controller.courses.isEmpty) {
      return [StateText(text.loading, showSpinner: true)];
    }
    if (controller.error != null) {
      return [
        ErrorBox(
          title: text.loadFailed,
          message: errorDetail(controller.lang, controller.error!),
          retry: text.retry,
          onRetry: controller.load,
        ),
      ];
    }
    if (controller.courses.isEmpty) return [StateText(text.empty)];
    return [
      for (final course in controller.courses) ...[
        _CourseCard(course: course, text: text, lang: controller.lang, openLink: openLink),
        const SizedBox(height: 16),
      ],
    ];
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

class _CourseCard extends StatelessWidget {
  final BookstoreCourse course;
  final AppText text;
  final AppLang lang;
  final LinkOpener openLink;

  const _CourseCard({required this.course, required this.text, required this.lang, required this.openLink});

  @override
  Widget build(BuildContext context) {
    return AppCard(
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
                LinkButton(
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
          if (url != null) LinkButton(label: text.source, url: url, openLink: openLink, failText: text.linkFailed),
        ],
      ),
    );
  }
}
