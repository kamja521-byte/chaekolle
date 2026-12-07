"""AI 의 역할 글(SYSTEM_PROMPT). 역할 문구는 서비스마다 바꾸지만, 아래 약속은 바꾸면 일정 검사가 깨집니다."""

from constants import THEMES
from services.plan_ai import SYSTEM_PROMPT


def test_role_is_the_bookstore_agent():
    assert "책길" in SYSTEM_PROMPT
    assert "책방" in SYSTEM_PROMPT


def test_only_places_found_by_the_tool():
    # build_plan_from_ai 가 찾아 준 곳이 아니면 버리지만, AI 에게도 처음부터 지어내지 말라고 일러 둡니다.
    assert "반드시 search_spots 도구로 찾은" in SYSTEM_PROMPT
    assert "지어내지 않는다" in SYSTEM_PROMPT
    assert "get_weather" in SYSTEM_PROMPT


def test_final_json_shape_is_kept():
    # build_plan_from_ai 가 읽는 칸 이름들
    for key in ('"answer"', '"itinerary"', '"day"', '"items"', '"time"', '"spot_id"', '"reason"'):
        assert key in SYSTEM_PROMPT, key


def test_themes_come_from_constants():
    assert all(theme in SYSTEM_PROMPT for theme in THEMES)
