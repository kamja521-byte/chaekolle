"""책방 글을 영어 · 일본어 · 중국어로 바꿔 줍니다(책방 목록 · 상세 · 코스의 책방 요약이 함께 씀).

번역은 미리 적어 둔 data/bookstore_i18n.json 을 씁니다(실행할 때 AI 로 번역하지 않음 — 키가 없어도 되고, 부를 때마다 같은 글).
바꾸지 않는 것:
  - 주소: 지도 앱 · 택시에서 쓰려고 한국어 그대로
  - theme_tags: 주소의 ?theme= 로 거르는 열쇠라서 한국어 그대로(보이는 글은 화면이 바꿈)
한국어 이름 · 지역은 title_ko · area_ko 로 늘 함께 돌려줘서 간판 · 지도 검색에 쓰게 합니다.
번역이 빠진 칸은 한국어 그대로 둡니다(빈칸보다 낫기 때문).
"""

import json
from functools import lru_cache
from pathlib import Path

I18N_FILE = Path(__file__).parent.parent / "data" / "bookstore_i18n.json"
LANGS = ("ko", "en", "ja", "zh")


@lru_cache
def load_table() -> dict:
    return json.loads(I18N_FILE.read_text(encoding="utf-8"))


def _label(table: dict, kind: str, value: str, lang: str) -> str:
    return table.get("labels", {}).get(kind, {}).get(value, {}).get(lang) or value


def translate_bookstore(row: dict, lang: str, table: dict | None = None) -> dict:
    """책방 한 줄(또는 코스의 책방 요약)을 lang 으로 바꾼 새 사전. ko 면 한국어 이름만 더해 그대로 돌려줍니다.

    row 에 있는 칸만 바꿉니다(코스 요약처럼 overview 가 없는 줄도 받기 위해).
    """
    base = {**row, "title_ko": row["title"], "area_ko": row.get("area", "")}
    if lang == "ko":
        return base
    table = load_table() if table is None else table
    words = table.get("bookstores", {}).get(str(row["id"]), {}).get(lang, {})
    for key in ("title", "one_liner", "overview"):
        if key in row and words.get(key):
            base[key] = words[key]
    for key in ("area", "category"):
        if key in row:
            base[key] = _label(table, key, row[key], lang)
    # "○○ 제공" 사진 출처는 그 언어의 말투로. 다른 모양의 출처(직접 촬영 등)는 그대로 둡니다.
    credit = row.get("image_credit") or ""
    if credit.endswith(" 제공"):
        owner = credit[: -len(" 제공")]
        owner = base["title"] if owner == row["title"] else owner
        template = table.get("labels", {}).get("credit", {}).get(lang)
        if template:
            base["image_credit"] = template.format(owner=owner)
    return base
