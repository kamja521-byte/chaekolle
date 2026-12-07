"""책올레 책방 주소: 선택지, 목록(검색 · 필터 · 커서 페이징), 상세. 누구나 볼 수 있습니다.
숨긴 책방은 나오지 않습니다. 추가 · 수정 · 숨김 · 삭제는 routers/admin_bookstores.py (관리자만).
"""

from fastapi import APIRouter, Depends, HTTPException, Query, Request

from constants import BOOKSTORE_AREAS, BOOKSTORE_CATEGORIES, BOOKSTORE_THEMES
from repo import get_repo
from schemas import Bookstore, BookstoreList, BookstoreMeta
from services.paging import cut_page
from services.photos import with_photo_address, with_photo_addresses

router = APIRouter(prefix="/bookstores", tags=["책방"])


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
    repo=Depends(get_repo),
):
    rows, total = repo.list_bookstores(q=q, area=area, category=category, theme=theme, after_id=cursor, size=size + 1)
    items, next_cursor = cut_page(rows, size, lambda row: row["id"])
    return {"items": with_photo_addresses(items, request), "next_cursor": next_cursor, "total": total}


@router.get("/{bookstore_id}", response_model=Bookstore)
def get_bookstore(bookstore_id: int, request: Request, repo=Depends(get_repo)):
    row = repo.get_bookstore(bookstore_id)
    if row is None:
        raise HTTPException(status_code=404, detail="책방을 찾을 수 없습니다.")
    return with_photo_address(row, request)
