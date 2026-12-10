// 서버 GET /bookstores · /bookstores/{id} 의 응답 모양(docs/api.md "책올레 책방").

/// 책방 한 곳. ?lang= 으로 받으면 이름 · 소개 · 지역 · 분류가 그 언어로 옵니다.
/// 주소와 테마 태그는 언어와 상관없이 한국어 그대로입니다(지도 앱 · 택시용, 테마는 거르는 열쇠).
class Bookstore {
  final int id;
  final String title; // 고른 언어의 이름
  final String titleKo; // 늘 한국어 이름(간판 · 지도 검색용)
  final String category;
  final String area;
  final String areaKo; // 늘 한국어 지역(지도 검색용)
  final String address;
  final double? lat; // 아직 모르면 null
  final double? lng;
  final String? imageUrl;
  final String? imageCredit;
  final String oneLiner;
  final String overview;
  final List<String> themeTags;
  final String? instagramUrl;

  const Bookstore({
    required this.id,
    required this.title,
    this.titleKo = '',
    this.category = '',
    this.area = '',
    this.areaKo = '',
    this.address = '',
    this.lat,
    this.lng,
    this.imageUrl,
    this.imageCredit,
    this.oneLiner = '',
    this.overview = '',
    this.themeTags = const [],
    this.instagramUrl,
  });

  factory Bookstore.fromJson(Map<String, dynamic> json) {
    final title = json['title'] as String;
    final area = (json['area'] as String?) ?? '';
    return Bookstore(
      id: json['id'] as int,
      title: title,
      // 옛 서버는 title_ko · area_ko 를 보내지 않았으므로(한국어뿐이던 때), 없으면 그 값을 그대로 씁니다.
      titleKo: _text(json['title_ko']) ?? title,
      category: (json['category'] as String?) ?? '',
      area: area,
      areaKo: _text(json['area_ko']) ?? area,
      address: (json['address'] as String?) ?? '',
      lat: (json['lat'] as num?)?.toDouble(),
      lng: (json['lng'] as num?)?.toDouble(),
      imageUrl: _text(json['image_url']),
      imageCredit: _text(json['image_credit']),
      oneLiner: (json['one_liner'] as String?) ?? '',
      overview: (json['overview'] as String?) ?? '',
      themeTags: ((json['theme_tags'] as List?) ?? const []).cast<String>(),
      instagramUrl: _text(json['instagram_url']),
    );
  }

  // 빈 글자는 없는 것으로 봅니다(빈 사진 주소로 그림을 부르지 않게).
  static String? _text(Object? value) => value is String && value.trim().isNotEmpty ? value : null;
}
