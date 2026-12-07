"""책올레 책방: 공개 목록 · 검색 · 상세, 관리자 추가 · 수정 · 숨김 · 삭제, 권한."""

import json

import pytest

from services import bookstores
from tests.conftest import ADMIN, ALICE
from tests.fakes import BOOKSTORES

NEW = {"title": "새 책방", "category": "북카페", "area": "서귀포시", "address": "제주특별자치도 서귀포시 어딘가 1",
       "theme_tags": ["북카페", "북카페"], "instagram_url": "https://www.instagram.com/new.books/"}


# ---------------------------------------------------------------- 공개 주소

def test_seed_data_passes_server_rules():
    """넣을 책방 10곳이 서버의 선택지 · 주소 모양 검사를 모두 통과해야 seed 도구가 멈추지 않습니다."""
    from schemas import BookstoreCreate
    rows = json.loads(BOOKSTORES.read_text(encoding="utf-8"))
    assert len(rows) == 10
    for row in rows:
        bookstores.new_row(BookstoreCreate(**row).model_dump())


def test_public_list_and_detail(client):
    body = client.get("/bookstores").json()
    assert body["total"] == 10 and len(body["items"]) == 10 and body["next_cursor"] is None
    one = client.get("/bookstores/5").json()
    assert one["title"] == "만춘서점"
    assert one["image_url"].endswith("/photos/bookstores/manchun.webp") and one["image_url"].startswith("http")
    assert one["instagram_url"] == "https://www.instagram.com/manchunbooks/"
    assert client.get("/bookstores/999").status_code == 404


def test_public_meta(client):
    assert client.get("/bookstores/meta").json()["areas"] == ["제주시", "서귀포시"]


@pytest.mark.parametrize("params, titles", [
    ({"q": "만춘"}, ["만춘서점"]),
    ({"q": "종달"}, ["소심한책방"]),                       # 주소(동네)로도 찾음
    ({"category": "그림책방"}, ["어떤바람"]),
    ({"q": "없는책방"}, []),
])
def test_public_search(client, params, titles):
    assert [b["title"] for b in client.get("/bookstores", params=params).json()["items"]] == titles


def test_public_cursor(client):
    first = client.get("/bookstores", params={"size": 4}).json()
    second = client.get("/bookstores", params={"size": 4, "cursor": first["next_cursor"]}).json()
    assert [b["id"] for b in first["items"]] == [1, 2, 3, 4] and first["next_cursor"] == 4
    assert [b["id"] for b in second["items"]] == [5, 6, 7, 8] and second["total"] is None


# ---------------------------------------------------------------- 권한

def test_admin_needs_login_and_admin(client, login):
    assert client.get("/admin/bookstores").status_code == 401
    login(ALICE)
    assert client.get("/admin/bookstores").status_code == 403
    assert client.post("/admin/bookstores", json=NEW).status_code == 403
    assert client.delete("/admin/bookstores/1").status_code == 403


# ---------------------------------------------------------------- 관리자 CRUD

def test_admin_create_read_update(client, login):
    login(ADMIN)
    made = client.post("/admin/bookstores", json=NEW)
    assert made.status_code == 201
    new_id = made.json()["id"]
    assert made.json()["theme_tags"] == ["북카페"]                         # 같은 테마는 한 번만
    assert client.get(f"/bookstores/{new_id}").json()["title"] == "새 책방"  # 공개 목록에 바로 보임

    changed = client.patch(f"/admin/bookstores/{new_id}", json={"one_liner": "바다 앞 북카페", "instagram_url": ""})
    assert changed.status_code == 200
    assert changed.json()["one_liner"] == "바다 앞 북카페"
    assert changed.json()["instagram_url"] is None                          # "" 는 지우기
    assert client.get(f"/admin/bookstores/{new_id}").json()["title"] == "새 책방"


def test_admin_hide_then_delete(client, login):
    login(ADMIN)
    assert client.delete("/admin/bookstores/3").status_code == 409            # 보이는 책방은 바로 못 지움
    assert client.patch("/admin/bookstores/3", json={"hidden": True}).json()["hidden"] is True
    assert client.get("/bookstores/3").status_code == 404                     # 숨기면 공개 주소에서 사라짐
    assert client.get("/bookstores").json()["total"] == 9
    assert client.get("/admin/bookstores", params={"hidden": True}).json()["total"] == 1
    assert client.delete("/admin/bookstores/3").status_code == 204
    assert client.get("/admin/bookstores/3").status_code == 404
    assert client.delete("/admin/bookstores/3").status_code == 404


def test_admin_search_includes_hidden(client, login):
    login(ADMIN)
    client.patch("/admin/bookstores/5", json={"hidden": True})
    assert [b["id"] for b in client.get("/admin/bookstores", params={"q": "만춘"}).json()["items"]] == [5]
    assert client.get("/admin/bookstores", params={"area": "서귀포시"}).json()["total"] == 6


@pytest.mark.parametrize("body", [
    {**NEW, "category": "편의점"},                                 # 선택지 밖
    {**NEW, "area": "동부"},
    {**NEW, "theme_tags": ["바다"]},
    {**NEW, "title": ""},
    {**NEW, "instagram_url": "https://evil.example.com/a"},       # 인스타그램이 아닌 주소
    {**NEW, "instagram_url": "javascript:alert(1)"},
    {**NEW, "image_url": "/photos/../secret.jpg"},                # 사진 폴더 밖
    {**NEW, "image_source_url": "http://not-https.example.com"},
])
def test_admin_create_rejects_bad_values(client, login, body):
    login(ADMIN)
    assert client.post("/admin/bookstores", json=body).status_code == 422


@pytest.mark.parametrize("body, status", [
    ({}, 400),                          # 고칠 것이 없음
    ({"title": None}, 422),             # 꼭 있어야 하는 칸을 비움
    ({"category": "카페"}, 422),
    ({"instagram_url": "https://www.instagram.com/p/abc/"}, 422),
])
def test_admin_update_rejects_bad_values(client, login, body, status):
    login(ADMIN)
    assert client.patch("/admin/bookstores/1", json=body).status_code == status


def test_admin_update_missing(client, login):
    login(ADMIN)
    assert client.patch("/admin/bookstores/999", json={"title": "없음"}).status_code == 404
