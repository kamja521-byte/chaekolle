"""관리자만 쓰는 책방 주소: 목록(숨긴 곳 포함) · 한 곳 · 추가 · 수정(숨김 포함) · 삭제.

관리자인지는 서버가 정합니다(auth.get_admin_user — ADMIN_EMAILS 의 이메일로 로그인한 사람만).
규칙(선택지 확인, 빈 글자 → 지우기, 숨긴 책방만 삭제)은 services/bookstores.py 에 있습니다.
"""

from fastapi import APIRouter, Depends, HTTPException, Query, Request, Response

from auth import get_admin_user
from repo import get_repo
from schemas import AdminBookstore, AdminBookstorePage, BookstoreCreate, BookstorePatch
from services import bookstores
from services.paging import cut_page
from services.photos import with_photo_address, with_photo_addresses

router = APIRouter(prefix="/admin/bookstores", tags=["관리자"], dependencies=[Depends(get_admin_user)])

NOT_FOUND = "책방을 찾을 수 없습니다."


@router.get("", response_model=AdminBookstorePage)
def list_bookstores(
    request: Request,
    q: str | None = Query(default=None, max_length=50),
    area: str | None = None,
    category: str | None = None,
    hidden: bool | None = Query(default=None, description="true = 숨긴 곳만, false = 보이는 곳만"),
    cursor: int | None = Query(default=None, ge=0),
    size: int = Query(default=20, ge=1, le=50),
    repo=Depends(get_repo),
):
    rows, total = repo.list_bookstores(q=q, area=area, category=category, after_id=cursor, size=size + 1,
                                       include_hidden=True, hidden=hidden)
    items, next_cursor = cut_page(rows, size, lambda row: row["id"])
    return {"items": with_photo_addresses(items, request), "next_cursor": next_cursor, "total": total}


@router.get("/{bookstore_id}", response_model=AdminBookstore)
def get_bookstore(bookstore_id: int, request: Request, repo=Depends(get_repo)):
    row = repo.get_bookstore(bookstore_id, include_hidden=True)
    if row is None:
        raise HTTPException(status_code=404, detail=NOT_FOUND)
    return with_photo_address(row, request)


@router.post("", response_model=AdminBookstore, status_code=201)
def add_bookstore(body: BookstoreCreate, request: Request, repo=Depends(get_repo)):
    return with_photo_address(repo.add_bookstore(bookstores.new_row(body.model_dump())), request)


@router.patch("/{bookstore_id}", response_model=AdminBookstore)
def update_bookstore(bookstore_id: int, body: BookstorePatch, request: Request, repo=Depends(get_repo)):
    changes = bookstores.clean_changes(body.model_dump(exclude_unset=True))   # 보낸 칸만
    row = repo.update_bookstore(bookstore_id, changes)
    if row is None:
        raise HTTPException(status_code=404, detail=NOT_FOUND)
    return with_photo_address(row, request)


@router.delete("/{bookstore_id}", status_code=204)
def delete_bookstore(bookstore_id: int, repo=Depends(get_repo)):
    bookstores.check_can_delete(repo.get_bookstore(bookstore_id, include_hidden=True))
    repo.delete_bookstore(bookstore_id)
    return Response(status_code=204)
