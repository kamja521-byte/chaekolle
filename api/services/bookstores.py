"""책방 관리의 규칙. 주소 파일(routers/bookstores.py · admin_bookstores.py)은 받아 넘기기만 하고,
"무엇을 받아 줄지 · 언제 막을지"는 여기서 정합니다. 화면 없이 테스트하기 쉽게 하려는 것입니다.
"""

from fastapi import HTTPException

from constants import BOOKSTORE_AREAS, BOOKSTORE_CATEGORIES, BOOKSTORE_THEMES

# 빈 글자("")로 보내면 "지우기"(null)로 바꾸는 칸. 사진을 바꾸거나 빼면 옛 출처가 남으면 안 되기 때문입니다.
CLEARABLE = ("image_url", "image_credit", "image_source_url", "instagram_url")

# 비워 둘 수 있는(null 이 되어도 되는) 칸. 나머지 칸에 null 을 보내면 422.
NULLABLE = CLEARABLE + ("lat", "lng")


def check_choices(category: str | None, area: str | None, theme_tags: list[str] | None) -> None:
    """정해 둔 선택지(constants.py) 밖의 값이면 422. 화면의 고르기 칸과 어긋나지 않게 합니다."""
    if category is not None and category not in BOOKSTORE_CATEGORIES:
        raise HTTPException(status_code=422, detail="분류는 정해 둔 목록에서만 고를 수 있습니다.")
    if area is not None and area not in BOOKSTORE_AREAS:
        raise HTTPException(status_code=422, detail="지역은 정해 둔 목록에서만 고를 수 있습니다.")
    if theme_tags is not None and any(tag not in BOOKSTORE_THEMES for tag in theme_tags):
        raise HTTPException(status_code=422, detail="테마는 정해 둔 목록에서만 고를 수 있습니다.")


def new_row(body: dict) -> dict:
    """추가할 한 줄. 선택지를 확인하고, 같은 테마를 두 번 적었으면 한 번만 남깁니다."""
    check_choices(body["category"], body["area"], body["theme_tags"])
    return {**body, "theme_tags": list(dict.fromkeys(body["theme_tags"]))}


def clean_changes(changes: dict) -> dict:
    """고칠 칸만 담긴 사전을 DB 에 넣을 모양으로 다듬습니다.

    - 보낸 칸이 없으면 400
    - 이름 · 분류처럼 꼭 있어야 하는 칸에 null 을 보내면 422 (실수로 비우지 않게)
    - 사진 · 출처 · 인스타그램은 "" 를 null 로 바꿈(= 지우기)
    """
    if not changes:
        raise HTTPException(status_code=400, detail="고칠 내용이 없습니다.")
    if any(value is None and key not in NULLABLE for key, value in changes.items()):
        raise HTTPException(status_code=422, detail="이 칸은 빈 값(null)으로 고칠 수 없습니다.")
    check_choices(changes.get("category"), changes.get("area"), changes.get("theme_tags"))
    cleaned = {key: (None if key in CLEARABLE and value == "" else value) for key, value in changes.items()}
    if "theme_tags" in cleaned:
        cleaned["theme_tags"] = list(dict.fromkeys(cleaned["theme_tags"]))
    return cleaned


def check_can_delete(row: dict | None) -> None:
    """완전히 지우는 것은 "숨긴 책방"만 됩니다.

    보이는 책방을 바로 지우면 실수 한 번에 사라집니다. 먼저 숨기고(되돌릴 수 있음),
    정말 필요 없을 때만 지우게 해서 두 번 확인하게 합니다.
    """
    if row is None:
        raise HTTPException(status_code=404, detail="책방을 찾을 수 없습니다.")
    if not row.get("hidden"):
        raise HTTPException(status_code=409, detail="먼저 숨긴 책방만 삭제할 수 있습니다.")
