"""하루 한 책방 코스: 책방마다 근처 구경할 곳 · 점심 식당.

근처 곳은 블로그 · 맛집 사이트 글을 보고 고른 자료라(2026-12-08) DB 표 대신 data/course_places.json 에 둡니다.
곳마다 근거 글 주소(source_url)를 같이 둬서, 화면이 "어디서 보고 골랐는지"를 보여 줄 수 있게 합니다.
DB 를 부르지 않으므로 비밀 키 없이도 이 주소는 동작합니다.

코스마다 책방 이름 · 지역 · 한 줄 소개(bookstore)도 붙여 줍니다. 앱처럼 책방 목록을 따로 갖지 않은 화면도
이 주소 하나로 코스를 그릴 수 있게 하려는 것입니다. 책방 요약은 DB 에 처음 넣은 자료(data/bookstores.json,
번호는 줄 차례 1~10)에서 읽습니다. 책올레 서버에는 아직 DB 비밀 키가 없어서입니다.
"""

import json
from functools import lru_cache
from pathlib import Path

COURSE_FILE = Path(__file__).parent.parent / "data" / "course_places.json"
BOOKSTORE_FILE = Path(__file__).parent.parent / "data" / "bookstores.json"
SUMMARY_FIELDS = ("title", "area", "one_liner")
POSITION_FIELDS = ("lat", "lng")  # 위치가 없으면 null
KINDS = ("구경", "식사")


def split_places(places: list[dict]) -> dict:
    """한 책방의 근처 곳들을 오전 구경(sights)과 점심 식당(meals)으로 나눕니다. 순서는 자료 순서를 지킵니다."""
    return {
        "sights": [p for p in places if p["kind"] == "구경"],
        "meals": [p for p in places if p["kind"] == "식사"],
    }


def bookstore_summaries(rows: list[dict]) -> dict[int, dict]:
    """책방 자료 줄 차례(1부터)를 번호로 삼아 {번호: {id, title, area, one_liner, lat, lng}} 를 만듭니다."""
    return {index: {"id": index, **{key: row.get(key, "") for key in SUMMARY_FIELDS},
                    **{key: row.get(key) for key in POSITION_FIELDS}}
            for index, row in enumerate(rows, start=1)}


@lru_cache
def _summaries() -> dict[int, dict]:
    return bookstore_summaries(json.loads(BOOKSTORE_FILE.read_text(encoding="utf-8")))


@lru_cache
def _load() -> list[dict]:
    # 파일은 배포 뒤 바뀌지 않으므로 처음 한 번만 읽습니다.
    return json.loads(COURSE_FILE.read_text(encoding="utf-8"))


def list_courses(rows: list[dict] | None = None, summaries: dict[int, dict] | None = None) -> list[dict]:
    """책방 id 차례로 코스 목록. rows · summaries 를 주면 파일 대신 그것을 씁니다(테스트용).

    책방 요약을 찾지 못한 코스는 뺍니다(이름 없는 코스를 화면에 내보내지 않으려고).
    """
    rows = _load() if rows is None else rows
    summaries = _summaries() if summaries is None else summaries
    courses = [
        {"bookstore_id": row["bookstore_id"], "bookstore": summaries[row["bookstore_id"]], **split_places(row["places"])}
        for row in rows
        if row["bookstore_id"] in summaries
    ]
    return sorted(courses, key=lambda course: course["bookstore_id"])
