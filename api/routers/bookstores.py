"""책올레 책방 주소: 선택지, 목록(검색 · 필터 · 커서 페이징), 상세. 누구나 볼 수 있습니다.
숨긴 책방은 나오지 않습니다. 추가 · 수정 · 숨김 · 삭제는 routers/admin_bookstores.py (관리자만).
"""

from typing import Literal

from fastapi import APIRouter, Depends, HTTPException, Query, Request

from constants import BOOKSTORE_AREAS, BOOKSTORE_CATEGORIES, BOOKSTORE_THEMES
from repo import get_repo
from schemas import Bookstore, BookstoreList, BookstoreMeta
from services.i18n import translate_bookstore
from services.paging import cut_page
from services.photos import with_photo_address, with_photo_addresses

router = APIRouter(prefix="/bookstores", tags=["책방"])

# 화면 언어. 정해 둔 네 언어 밖이면 FastAPI 가 422 로 막습니다(services/i18n.py 의 LANGS 와 같게).
Lang = Literal["ko", "en", "ja", "zh"]


@router.get("/meta", response_model=BookstoreMeta)
def meta():
    return {"categories": BOOKSTORE_CATEGORIES, "areas": BOOKSTORE_AREAS, "themes": BOOKSTORE_THEMES}


@router.get("", response_model=BookstoreList)
def list_bookstores(
    request: Request,
    q: str | None = Query(default=None, max_length=50, description="이름 · 한 줄 소개 · 주소의 일부"),
    area: str | None = None,
    category: str | None = None,
    theme: str | None = None,
    cursor: int | None = Query(default=None, ge=0),
    size: int = Query(default=20, ge=1, le=50),
    lang: Lang = "ko",
    repo=Depends(get_repo),
):
    rows, total = repo.list_bookstores(q=q, area=area, category=category, theme=theme, after_id=cursor, size=size + 1)
    items, next_cursor = cut_page(rows, size, lambda row: row["id"])
    # 검색 · 거르기는 한국어 자료로 하고, 돌려줄 때만 lang 으로 바꿉니다.
    items = [translate_bookstore(item, lang) for item in with_photo_addresses(items, request)]
    return {"items": items, "next_cursor": next_cursor, "total": total}


@router.get("/{bookstore_id}", response_model=Bookstore)
def get_bookstore(bookstore_id: int, request: Request, lang: Lang = "ko", repo=Depends(get_repo)):
    row = repo.get_bookstore(bookstore_id)
    if row is None:
        raise HTTPException(status_code=404, detail="책방을 찾을 수 없습니다.")
    return translate_bookstore(with_photo_address(row, request), lang)
