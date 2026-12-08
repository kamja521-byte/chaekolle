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


def test_list_courses_sorted_by_bookstore_id():
    rows = [{"bookstore_id": 2, "places": []}, {"bookstore_id": 1, "places": []}]
    assert [c["bookstore_id"] for c in courses.list_courses(rows)] == [1, 2]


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
    assert [p["name"] for p in first["sights"]] == ["종달리해변", "성산일출봉"]
    assert first["meals"][0] == {"kind": "식사", "name": "종달수다뜰", "note": "한정식 · 갈치조림",
                                 "source_url": "https://www.diningcode.com/profile.php?rid=eFFYEUWTBXlw"}
