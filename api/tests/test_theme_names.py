"""테마 이름이 constants.THEMES 한 곳과 어긋나지 않는지 확인합니다.

THEMES 를 바꾸고 다른 파일의 옛 이름을 그대로 두면, 오류 없이 "아무것도 못 찾는" 조용한 버그가 됩니다.
"""

import re
from pathlib import Path

from constants import THEMES
from services.plan_rule import COMPANION_THEMES


def test_companion_themes_use_only_existing_themes():
    for companion, themes in COMPANION_THEMES.items():
        for theme in themes:
            assert theme in THEMES, f"{companion}: '{theme}' 는 THEMES 에 없는 테마예요"


def test_search_spots_theme_examples_use_only_existing_themes():
    # 도구 설명 글은 함수 안쪽에 있어 꺼내기 어려우므로 소스 글을 읽습니다.
    source = (Path(__file__).parent.parent / "services" / "plan_ai.py").read_text(encoding="utf-8")
    line = re.search(r"theme: 테마 하나\. 예: (.+)", source)
    assert line, "search_spots 설명 글에서 테마 예시 줄을 찾지 못했어요"
    examples = [name.strip() for name in line.group(1).split(",")]
    assert examples
    for name in examples:
        assert name in THEMES, f"'{name}' 는 THEMES 에 없는 테마예요"
