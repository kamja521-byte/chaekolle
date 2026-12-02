import 'package:flutter/material.dart';

import '../app_scope.dart';
import '../brand.dart';
import '../controllers/magazine_controller.dart';
import '../magazine.dart';
import '../models/spot.dart';
import '../theme.dart';
import '../widgets/spot_card.dart';
import '../widgets/spot_image.dart';
import '../widgets/state_views.dart';
import 'spot_detail_screen.dart';

/// 제주 매거진: 큰 표지 사진 한 장 → 테마마다 한 줄씩 "선반". 웹의 /magazine 을 앱으로 옮긴 화면입니다.
/// 여행 잡지처럼 사진을 먼저 보고 고르게 합니다. 불러오기는 [MagazineController] 가 하고, 여기서는 그리기만 합니다.
class MagazineScreen extends StatefulWidget {
  const MagazineScreen({super.key});

  static Future<void> open(BuildContext context) =>
      Navigator.of(context).push(MaterialPageRoute<void>(builder: (_) => const MagazineScreen()));

  @override
  State<MagazineScreen> createState() => _MagazineScreenState();
}

class _MagazineScreenState extends State<MagazineScreen> {
  late final MagazineController _controller;
  bool _started = false;

  @override
  void didChangeDependencies() {
    super.didChangeDependencies();
    // AppScope 는 initState 에서 못 꺼내므로, 처음 한 번만 여기서 불러옵니다.
    if (_started) return;
    _started = true;
    _controller = MagazineController(api: AppScope.of(context).api)..load();
  }

  @override
  void dispose() {
    _controller.dispose();
    super.dispose();
  }

  void _openSpot(Spot spot) => SpotDetailScreen.open(context, spotId: spot.id, initial: spot);

  /// "모두 보기": 매거진을 닫고 탐색 탭에서 그 테마로 검색합니다.
  void _seeAll(String theme) {
    final shell = AppScope.of(context).shell;
    Navigator.of(context).popUntil((route) => route.isFirst);
    shell.goExplore(theme: theme);
  }

  @override
  Widget build(BuildContext context) {
    return Scaffold(
      appBar: AppBar(title: const Text('제주 매거진')),
      body: ListenableBuilder(
        listenable: _controller,
        builder: (context, _) {
          final c = _controller;
          if (c.loading) return const LoadingView();
          if (c.error != null) return ErrorView(message: c.error!, onRetry: c.load);
          final cover = c.cover;
          if (cover == null) return const EmptyView(message: MagazineText.empty);
          final wide = MediaQuery.sizeOf(context).width >= 768;
          return RefreshIndicator(
            onRefresh: c.load,
            child: CenteredBody(
              child: ListView(
                padding: const EdgeInsets.fromLTRB(16, 16, 16, 32),
                children: [
                  _Cover(spot: cover, wide: wide, onOpen: () => _openSpot(cover)),
                  const SizedBox(height: 28),
                  Text(
                    MagazineText.title,
                    style: Theme.of(context).textTheme.headlineSmall?.copyWith(fontWeight: FontWeight.w800),
                  ),
                  const SizedBox(height: 4),
                  const Text(MagazineText.lead, style: TextStyle(color: AppColors.muted)),
                  if (c.shelves.isEmpty)
                    const Padding(
                      padding: EdgeInsets.symmetric(vertical: 24),
                      child: Text(MagazineText.emptyShelves, style: TextStyle(color: AppColors.muted)),
                    ),
                  for (var i = 0; i < c.shelves.length; i++)
                    _Shelf(
                      number: i + 1,
                      shelf: c.shelves[i],
                      columns: wide ? 3 : 2,
                      onOpen: _openSpot,
                      onSeeAll: () => _seeAll(c.shelves[i].theme),
                    ),
                ],
              ),
            ),
          );
        },
      ),
    );
  }
}

/// 표지: 사진 위에 어두운 그라데이션을 깔아 흰 글자가 어떤 사진에서도 읽히게 합니다.
class _Cover extends StatelessWidget {
  const _Cover({required this.spot, required this.wide, required this.onOpen});
  final Spot spot;
  final bool wide;
  final VoidCallback onOpen;

  @override
  Widget build(BuildContext context) {
    return ClipRRect(
      borderRadius: BorderRadius.circular(AppRadius.card),
      child: AspectRatio(
        // 폰은 세로로 긴 잡지 표지, 넓은 화면은 가로 사진.
        aspectRatio: wide ? 16 / 9 : 4 / 5,
        child: Stack(
          fit: StackFit.expand,
          children: [
            SpotImage(spot: spot, iconSize: 64),
            DecoratedBox(
              decoration: BoxDecoration(
                gradient: LinearGradient(
                  begin: Alignment.bottomCenter,
                  end: Alignment.topCenter,
                  colors: [
                    Colors.black.withValues(alpha: 0.75),
                    Colors.black.withValues(alpha: 0.2),
                    Colors.transparent,
                  ],
                ),
              ),
            ),
            Padding(
              padding: const EdgeInsets.all(20),
              child: Column(
                mainAxisAlignment: MainAxisAlignment.end,
                crossAxisAlignment: CrossAxisAlignment.start,
                children: [
                  const Text(
                    MagazineText.issue,
                    style: TextStyle(
                      color: Colors.white,
                      fontSize: 12,
                      fontWeight: FontWeight.w600,
                      letterSpacing: 1.5,
                    ),
                  ),
                  const SizedBox(height: 8),
                  Text(
                    spot.title,
                    style: const TextStyle(color: Colors.white, fontSize: 30, fontWeight: FontWeight.w800),
                  ),
                  const SizedBox(height: 8),
                  Text(
                    spot.oneLiner,
                    maxLines: 3,
                    overflow: TextOverflow.ellipsis,
                    style: TextStyle(color: Colors.white.withValues(alpha: 0.9)),
                  ),
                  const SizedBox(height: 16),
                  FilledButton.icon(
                    onPressed: onOpen,
                    icon: const Icon(Icons.arrow_forward, size: 18),
                    iconAlignment: IconAlignment.end,
                    label: const Text(MagazineText.coverCta),
                  ),
                ],
              ),
            ),
          ],
        ),
      ),
    );
  }
}

/// 테마 한 줄. 잡지의 꼭지 번호처럼 01, 02 … 를 붙이고, 카드는 2칸(넓으면 3칸) 그리드로 놓습니다.
class _Shelf extends StatelessWidget {
  const _Shelf({
    required this.number,
    required this.shelf,
    required this.columns,
    required this.onOpen,
    required this.onSeeAll,
  });
  final int number;
  final ThemeShelf shelf;
  final int columns;
  final ValueChanged<Spot> onOpen;
  final VoidCallback onSeeAll;

  @override
  Widget build(BuildContext context) {
    return Container(
      margin: const EdgeInsets.only(top: 24),
      padding: const EdgeInsets.only(top: 16),
      decoration: const BoxDecoration(
        border: Border(top: BorderSide(color: AppColors.line)),
      ),
      child: Column(
        crossAxisAlignment: CrossAxisAlignment.stretch,
        children: [
          Row(
            children: [
              Expanded(
                child: Text.rich(
                  TextSpan(
                    children: [
                      TextSpan(
                        text: '${number.toString().padLeft(2, '0')}  ',
                        style: const TextStyle(color: AppColors.primary),
                      ),
                      TextSpan(text: shelf.theme),
                    ],
                  ),
                  style: Theme.of(context).textTheme.titleLarge?.copyWith(fontWeight: FontWeight.w800),
                ),
              ),
              TextButton(
                onPressed: onSeeAll,
                style: TextButton.styleFrom(foregroundColor: AppColors.secondary),
                child: const Text(MagazineText.seeAll),
              ),
            ],
          ),
          const SizedBox(height: 8),
          // 바깥 ListView 가 스크롤을 맡으므로, 그리드는 제 높이만큼만 차지하고 스크롤하지 않습니다.
          GridView.builder(
            shrinkWrap: true,
            physics: const NeverScrollableScrollPhysics(),
            gridDelegate: SliverGridDelegateWithFixedCrossAxisCount(
              crossAxisCount: columns,
              mainAxisExtent: SpotCard.height,
              crossAxisSpacing: 12,
              mainAxisSpacing: 12,
            ),
            itemCount: shelf.spots.length,
            itemBuilder: (context, i) => SpotCard(spot: shelf.spots[i], onTap: () => onOpen(shelf.spots[i])),
          ),
        ],
      ),
    );
  }
}
