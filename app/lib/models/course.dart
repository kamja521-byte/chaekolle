// 서버 GET /courses 의 응답 모양(docs/api.md "하루 한 책방 코스").

/// 책방과 함께 들르는 곳. kind 가 "구경"이면 오전, "식사"면 점심.
class CoursePlace {
  final String kind;
  final String name; // 고른 언어의 이름
  final String nameKo; // 언어와 상관없이 늘 한국어 이름(간판 · 지도 검색용)
  final String note;
  final String? sourceUrl; // 고를 때 근거로 삼은 글. 누구나 아는 바닷가 · 오름은 null

  const CoursePlace({required this.kind, required this.name, this.nameKo = '', this.note = '', this.sourceUrl});

  factory CoursePlace.fromJson(Map<String, dynamic> json) => CoursePlace(
        kind: json['kind'] as String,
        name: json['name'] as String,
        // 옛 서버는 name_ko 를 보내지 않았으므로, 없으면 이름을 그대로 씁니다.
        nameKo: (json['name_ko'] as String?) ?? json['name'] as String,
        note: (json['note'] as String?) ?? '',
        sourceUrl: json['source_url'] as String?,
      );
}

/// 코스에 붙는 책방 요약.
class CourseBookstore {
  final int id;
  final String title; // 고른 언어의 이름
  final String titleKo; // 언어와 상관없이 늘 한국어 이름(간판 · 지도 검색용)
  final String area;
  final String oneLiner;
  final double? lat; // 책방 위치. 아직 모르면 null
  final double? lng;

  const CourseBookstore({required this.id, required this.title, this.titleKo = '', this.area = '', this.oneLiner = '', this.lat, this.lng});

  factory CourseBookstore.fromJson(Map<String, dynamic> json) => CourseBookstore(
        id: json['id'] as int,
        title: json['title'] as String,
        titleKo: (json['title_ko'] as String?) ?? json['title'] as String,
        area: (json['area'] as String?) ?? '',
        oneLiner: (json['one_liner'] as String?) ?? '',
        lat: (json['lat'] as num?)?.toDouble(),
        lng: (json['lng'] as num?)?.toDouble(),
      );
}

/// 책방 하나를 중심으로 한 하루 코스: 오전 근처 구경 → 점심 근처 식당 → 오후 책방.
class BookstoreCourse {
  final CourseBookstore bookstore;
  final List<CoursePlace> sights;
  final List<CoursePlace> meals;

  const BookstoreCourse({required this.bookstore, this.sights = const [], this.meals = const []});

  factory BookstoreCourse.fromJson(Map<String, dynamic> json) => BookstoreCourse(
        bookstore: CourseBookstore.fromJson(json['bookstore'] as Map<String, dynamic>),
        sights: _places(json['sights']),
        meals: _places(json['meals']),
      );

  static List<CoursePlace> _places(Object? raw) =>
      ((raw as List?) ?? const []).map((e) => CoursePlace.fromJson(e as Map<String, dynamic>)).toList();
}
