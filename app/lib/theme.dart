import 'package:flutter/material.dart';

/// 색 · 모서리 · 글꼴은 여기 한곳에서만 정합니다. 값은 웹의 globals.css 와 같습니다(docs/design.md).
class AppColors {
  static const primary = Color(0xFFF26B1D); // 감귤 오렌지: 주요 버튼, 번호
  static const secondary = Color(0xFF0F766E); // 바다 틸: 시간대 이름, 링크
  static const ink = Color(0xFF1F2430); // 현무암 차콜: 본문 글자
  static const muted = Color(0xFF6B7280); // 보조 글자
  static const line = Color(0xFFE7E2DA); // 테두리
  static const sand = Color(0xFFFAF7F2); // 페이지 바탕
  static const surface = Color(0xFFFFFFFF); // 카드 바탕
}

class AppRadius {
  static const card = 16.0;
  static const pill = 999.0;
}

ThemeData buildTheme() {
  return ThemeData(
    useMaterial3: true,
    fontFamily: 'Pretendard',
    scaffoldBackgroundColor: AppColors.sand,
    colorScheme: ColorScheme.fromSeed(
      seedColor: AppColors.primary,
      primary: AppColors.primary,
      secondary: AppColors.secondary,
      surface: AppColors.surface,
    ),
    appBarTheme: const AppBarTheme(
      backgroundColor: AppColors.surface,
      foregroundColor: AppColors.primary,
      elevation: 0,
      scrolledUnderElevation: 0,
      titleTextStyle: TextStyle(fontFamily: 'Pretendard', fontSize: 20, fontWeight: FontWeight.w700, color: AppColors.primary),
    ),
    textTheme: const TextTheme().apply(bodyColor: AppColors.ink, displayColor: AppColors.ink),
  );
}
