"""하루 한 책방 코스: 책방마다 근처 구경할 곳 · 점심 식당.

근처 곳은 블로그 · 맛집 사이트 글을 보고 고른 자료라(2026-12-08) DB 표 대신 data/course_places.json 에 둡니다.
곳마다 근거 글 주소(source_url)를 같이 둬서, 화면이 "어디서 보고 골랐는지"를 보여 줄 수 있게 합니다.
DB 를 부르지 않으므로 비밀 키 없이도 이 주소는 동작합니다.
"""

import json
from functools import lru_cache
from pathlib import Path

COURSE_FILE = Path(__file__).parent.parent / "data" / "course_places.json"
KINDS = ("구경", "식사")


def split_places(places: list[dict]) -> dict:
    """한 책방의 근처 곳들을 오전 구경(sights)과 점심 식당(meals)으로 나눕니다. 순서는 자료 순서를 지킵니다."""
    return {
        "sights": [p for p in places if p["kind"] == "구경"],
        "meals": [p for p in places if p["kind"] == "식사"],
    }


@lru_cache
def _load() -> list[dict]:
    # 파일은 배포 뒤 바뀌지 않으므로 처음 한 번만 읽습니다.
    return json.loads(COURSE_FILE.read_text(encoding="utf-8"))


def list_courses(rows: list[dict] | None = None) -> list[dict]:
    """책방 id 차례로 코스 목록. rows 를 주면 파일 대신 그것을 씁니다(테스트용)."""
    rows = _load() if rows is None else rows
    courses = [{"bookstore_id": row["bookstore_id"], **split_places(row["places"])} for row in rows]
    return sorted(courses, key=lambda course: course["bookstore_id"])
