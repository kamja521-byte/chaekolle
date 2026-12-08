"""책올레 하루 한 책방 코스(GET /courses): 나누기 규칙과 실제 자료 검사."""

import json

from services import courses
from tests.fakes import BOOKSTORES


def test_split_places_keeps_order_and_kind():
    places = [
        {"kind": "식사", "name": "국수집", "note": "", "source_url": None},
        {"kind": "구경", "name": "바다", "note": "", "source_url": None},
        {"kind": "구경", "name": "오름", "note": "", "source_url": None},
    ]
    split = courses.split_places(places)
    assert [p["name"] for p in split["sights"]] == ["바다", "오름"]
    assert [p["name"] for p in split["meals"]] == ["국수집"]


SUMMARIES = {1: {"id": 1, "title": "가", "area": "제주시", "one_liner": ""},
             2: {"id": 2, "title": "나", "area": "서귀포시", "one_liner": ""}}


def test_list_courses_sorted_by_bookstore_id_with_summary():
    rows = [{"bookstore_id": 2, "places": []}, {"bookstore_id": 1, "places": []}]
    found = courses.list_courses(rows, SUMMARIES)
    assert [(c["bookstore_id"], c["bookstore"]["title"]) for c in found] == [(1, "가"), (2, "나")]


def test_course_without_bookstore_summary_is_dropped():
    rows = [{"bookstore_id": 99, "places": []}, {"bookstore_id": 1, "places": []}]
    assert [c["bookstore_id"] for c in courses.list_courses(rows, SUMMARIES)] == [1]


def test_translation_overrides_text_and_keeps_korean_name():
    table = {"places": {"바다": {"en": {"name": "Sea", "note": "Blue"}}},
             "bookstores": {"1": {"en": {"title": "Ga", "area": "Jeju City", "one_liner": "One"}}}}
    rows = [{"bookstore_id": 1, "places": [
        {"kind": "구경", "name": "바다", "note": "파랑", "source_url": None},
        {"kind": "식사", "name": "국수집", "note": "고기국수", "source_url": None},  # 번역이 없는 곳
    ]}]
    course = courses.list_courses(rows, SUMMARIES, lang="en", table=table)[0]
    assert course["bookstore"]["title"] == "Ga" and course["bookstore"]["title_ko"] == "가"
    assert course["bookstore"]["area"] == "Jeju City"
    assert course["sights"][0] == {"kind": "구경", "name": "Sea", "name_ko": "바다", "note": "Blue", "source_url": None}
    # 번역이 빠지면 한국어 그대로 — 빈 칸으로 나가지 않게
    assert course["meals"][0]["name"] == "국수집" and course["meals"][0]["note"] == "고기국수"


def test_real_translations_cover_every_place_and_bookstore():
    """번역 자료가 빠지거나 이름이 어긋나면(코스 자료의 이름을 고쳤는데 번역 쪽을 안 고친 경우) 잡습니다."""
    table = json.loads(courses.I18N_FILE.read_text(encoding="utf-8"))
    names = {p["name"] for row in courses._load() for p in row["places"]}
    assert set(table["places"]) == names
    assert set(table["bookstores"]) == {str(i) for i in courses._summaries()}
    for entry in [*table["places"].values(), *table["bookstores"].values()]:
        for lang in courses.LANGS[1:]:
            assert all(value.strip() for value in entry[lang].values()), entry


def test_courses_in_english_japanese_chinese(client):
    for lang, title in [("en", "Sosimhan Bookstore"), ("ja", "ソシムハン書店"), ("zh", "小心书店")]:
        first = client.get(f"/courses?lang={lang}").json()[0]
        assert first["bookstore"]["title"] == title and first["bookstore"]["title_ko"] == "소심한책방"
        assert first["sights"][0]["name_ko"] == "종달리해변" and first["sights"][0]["name"] != "종달리해변"
        assert first["sights"][0]["kind"] == "구경"  # 칸을 나누는 열쇠는 언어와 상관없이 그대로


def test_courses_unknown_language_is_422(client):
    assert client.get("/courses?lang=fr").status_code == 422


def test_bookstore_summaries_number_rows_from_one():
    summaries = courses.bookstore_summaries([
        {"title": "가", "area": "제주시", "one_liner": "하나", "overview": "긴 글", "lat": 33.5, "lng": 126.9},
        {"title": "나", "area": "서귀포시", "one_liner": "둘"},
    ])
    assert summaries[1] == {"id": 1, "title": "가", "area": "제주시", "one_liner": "하나", "lat": 33.5, "lng": 126.9}
    assert summaries[2]["lat"] is None and summaries[2]["lng"] is None  # 위치를 모르면 null


def test_real_data_every_bookstore_has_a_meal_and_valid_fields():
    """자료 파일의 오타를 잡습니다: 있는 책방 id 에만, 정해진 kind 로, 근거 글은 https 주소로."""
    bookstore_ids = set(range(1, len(json.loads(BOOKSTORES.read_text(encoding="utf-8"))) + 1))
    found = courses.list_courses()
    assert {c["bookstore_id"] for c in found} == bookstore_ids  # 열 곳 모두 코스가 있음
    for course in found:
        assert course["meals"], course["bookstore_id"]
        for place in course["sights"] + course["meals"]:
            assert place["kind"] in courses.KINDS and place["name"]
            assert place["source_url"] is None or place["source_url"].startswith("https://")


def test_courses_address_needs_no_login_or_db(client):
    body = client.get("/courses").json()
    assert len(body) == 10
    first = body[0]
    assert first["bookstore_id"] == 1
    assert first["bookstore"] == {"id": 1, "title": "소심한책방", "title_ko": "소심한책방", "area": "제주시",
                                  "one_liner": "구좌읍 종달리의 동네 책방", "lat": 33.49149, "lng": 126.90311}
    assert [p["name"] for p in first["sights"]] == ["종달리해변", "성산일출봉"]
    assert first["meals"][0] == {"kind": "식사", "name": "종달수다뜰", "name_ko": "종달수다뜰", "note": "한정식 · 갈치조림",
                                 "source_url": "https://www.diningcode.com/profile.php?rid=eFFYEUWTBXlw"}


def test_bookstore_positions_are_inside_jeju():
    """좌표를 손으로 옮겨 적다 위도 · 경도를 바꿔 쓰거나 자리를 틀리면 잡아냅니다. 둘 다 있거나 둘 다 없어야 합니다."""
    rows = json.loads(BOOKSTORES.read_text(encoding="utf-8"))
    for row in rows:
        lat, lng = row.get("lat"), row.get("lng")
        assert (lat is None) == (lng is None), row["title"]
        if lat is not None:
            assert 33.1 <= lat <= 33.6 and 126.1 <= lng <= 127.0, row["title"]
