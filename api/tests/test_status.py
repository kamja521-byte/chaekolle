"""운영 확인용 주소 /status. 배포한 뒤 "무엇이 연결됐고 무엇이 빠졌는지"를 한눈에 봅니다."""

from config import settings


def test_status_reports_what_is_connected(client, monkeypatch):
    monkeypatch.setattr(settings, "gemini_api_key", "test-key")
    body = client.get("/status").json()
    assert body["database"] == "ok"
    assert body["spots"] == 68
    assert body["ai"] == "ai"
    assert body["login"] == "off"  # 테스트에서는 Supabase 주소가 비어 있음
    assert body["photos"] == 56  # 흑돼지거리 사진(CC0)을 더해 55 → 56


def test_status_without_ai_key_says_rule(client):
    assert client.get("/status").json()["ai"] == "rule"


def test_status_never_shows_secret_values(client, monkeypatch):
    monkeypatch.setattr(settings, "gemini_api_key", "super-secret-key")
    monkeypatch.setattr(settings, "supabase_service_role_key", "another-secret")
    text = client.get("/status").text
    assert "super-secret-key" not in text and "another-secret" not in text


def test_status_survives_a_broken_database(client):
    import main
    from repo import get_repo

    class BrokenRepo:
        def list_spots(self, **kwargs):
            raise RuntimeError("connection refused")

    main.app.dependency_overrides[get_repo] = lambda: BrokenRepo()
    response = client.get("/status")
    assert response.status_code == 200  # 고장 났을 때 보려고 만든 주소라, 스스로는 죽지 않아야 합니다
    assert response.json()["database"] == "error"
    assert response.json()["spots"] is None
    assert response.json()["topics"] is None


def test_status_tells_which_topics_are_in_db(client, repo):
    assert client.get("/status").json()["topics"] == []          # 아직 넣지 않음 → 파일로 대신 답하는 중
    repo.upsert_topic_data("local", {"notice": "..."})
    assert client.get("/status").json()["topics"] == ["local"]
